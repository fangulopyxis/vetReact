import { useReducer } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Input } from '../../../components/ui'
import { validateOwner, createOwner } from '../model'
import { validatePet, createPet } from '../../pets/model'
import OwnersApi from '../api'
import PetsApi from '../../pets/api'
import { wizardReducer } from './wizardReducer'
import styles from './OwnerPetWizard.module.css'

const SPECIES_OPTIONS = ['dog', 'cat', 'bird', 'rabbit', 'other']
const GENDER_OPTIONS = ['male', 'female', 'unknown']

const buildErrorMap = (errorStrings) => {
  const map = {}
  errorStrings.forEach((msg) => {
    const [field] = msg.split(' ')
    map[field] = msg
  })
  return map
}

export const OwnerPetWizard = () => {
  const navigate = useNavigate()
  const [state, dispatch] = useReducer(wizardReducer, {
    step: 'owner',
    owner: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: { street: '', city: '', state: '', zip: '' },
    },
    pet: {
      name: '',
      species: 'dog',
      breed: '',
      gender: 'unknown',
      dateOfBirth: '',
      color: '',
      weight: 0,
    },
    errors: {},
    isSubmitting: false,
    submitError: '',
  })

  const handleNext = () => {
    const { valid, errors } = validateOwner(state.owner)
    if (!valid) {
      dispatch({ type: 'SET_ERRORS', errors: buildErrorMap(errors) })
      return
    }
    dispatch({ type: 'NEXT_STEP' })
  }

  const handleBack = () => dispatch({ type: 'PREVIOUS_STEP' })

  const handleCancel = () => navigate('/owners', { replace: true })

  const handleSubmit = async (e) => {
    e.preventDefault()
    dispatch({ type: 'SET_SUBMIT_ERROR', error: '' })

    const { valid, errors } = validatePet({ ...state.pet, ownerId: 'pending' })
    if (!valid) {
      dispatch({ type: 'SET_ERRORS', errors: buildErrorMap(errors) })
      return
    }

    dispatch({ type: 'SET_SUBMITTING', isSubmitting: true })
    try {
      const ownerRes = await OwnersApi.create(createOwner(state.owner))
      if (!ownerRes.ok) {
        throw new Error(ownerRes.error?.message || 'Failed to create owner.')
      }

      const petRes = await PetsApi.create(
        createPet({ ...state.pet, ownerId: ownerRes.data.data.id }),
      )
      if (!petRes.ok) {
        throw new Error(petRes.error?.message || 'Failed to create pet.')
      }

      navigate('/owners', { replace: true })
    } catch (err) {
      dispatch({
        type: 'SET_SUBMIT_ERROR',
        error: err?.message || 'Submission failed.',
      })
    } finally {
      dispatch({ type: 'SET_SUBMITTING', isSubmitting: false })
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {state.step === 'owner' && (
        <>
          <fieldset className={styles.fieldset}>
            <legend className={styles.legend}>Personal Information</legend>
            <div className={styles.row}>
              <Input
                label="First Name"
                name="firstName"
                value={state.owner.firstName}
                error={state.errors.firstName}
                onChange={(e) =>
                  dispatch({
                    type: 'UPDATE_OWNER_FIELD',
                    field: 'firstName',
                    value: e.target.value,
                  })
                }
                required
              />
              <Input
                label="Last Name"
                name="lastName"
                value={state.owner.lastName}
                error={state.errors.lastName}
                onChange={(e) =>
                  dispatch({
                    type: 'UPDATE_OWNER_FIELD',
                    field: 'lastName',
                    value: e.target.value,
                  })
                }
                required
              />
            </div>
            <div className={styles.row}>
              <Input
                label="Email"
                name="email"
                type="email"
                value={state.owner.email}
                error={state.errors.email}
                onChange={(e) =>
                  dispatch({
                    type: 'UPDATE_OWNER_FIELD',
                    field: 'email',
                    value: e.target.value,
                  })
                }
                required
              />
              <Input
                label="Phone"
                name="phone"
                value={state.owner.phone}
                error={state.errors.phone}
                onChange={(e) =>
                  dispatch({
                    type: 'UPDATE_OWNER_FIELD',
                    field: 'phone',
                    value: e.target.value,
                  })
                }
                required
              />
            </div>
          </fieldset>

          <fieldset className={styles.fieldset}>
            <legend className={styles.legend}>Address</legend>
            <Input
              label="Street"
              name="street"
              value={state.owner.address.street}
              onChange={(e) =>
                dispatch({
                  type: 'UPDATE_OWNER_FIELD',
                  field: 'street',
                  value: e.target.value,
                })
              }
            />
            <div className={styles.row}>
              <Input
                label="City"
                name="city"
                value={state.owner.address.city}
                onChange={(e) =>
                  dispatch({
                    type: 'UPDATE_OWNER_FIELD',
                    field: 'city',
                    value: e.target.value,
                  })
                }
              />
              <Input
                label="State"
                name="state"
                value={state.owner.address.state}
                onChange={(e) =>
                  dispatch({
                    type: 'UPDATE_OWNER_FIELD',
                    field: 'state',
                    value: e.target.value,
                  })
                }
              />
              <Input
                label="ZIP"
                name="zip"
                value={state.owner.address.zip}
                onChange={(e) =>
                  dispatch({
                    type: 'UPDATE_OWNER_FIELD',
                    field: 'zip',
                    value: e.target.value,
                  })
                }
              />
            </div>
          </fieldset>

          <div className={styles.actions}>
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              disabled={state.isSubmitting}
            >
              Cancel
            </Button>
            <Button type="button" variant="primary" onClick={handleNext}>
              Next
            </Button>
          </div>
        </>
      )}

      {state.step === 'pet' && (
        <>
          <fieldset className={styles.fieldset}>
            <legend className={styles.legend}>Pet Information</legend>
            <div className={styles.row}>
              <Input
                label="Pet Name"
                name="name"
                value={state.pet.name}
                error={state.errors.name}
                onChange={(e) =>
                  dispatch({
                    type: 'UPDATE_PET_FIELD',
                    field: 'name',
                    value: e.target.value,
                  })
                }
                required
              />
              <div className={styles.field}>
                <label className={styles.label} htmlFor="species">
                  Species
                </label>
                <select
                  id="species"
                  name="species"
                  className={styles.select}
                  value={state.pet.species}
                  onChange={(e) =>
                    dispatch({
                      type: 'UPDATE_PET_FIELD',
                      field: 'species',
                      value: e.target.value,
                    })
                  }
                >
                  {SPECIES_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className={styles.row}>
              <Input
                label="Breed"
                name="breed"
                value={state.pet.breed}
                onChange={(e) =>
                  dispatch({
                    type: 'UPDATE_PET_FIELD',
                    field: 'breed',
                    value: e.target.value,
                  })
                }
              />
              <div className={styles.field}>
                <label className={styles.label} htmlFor="gender">
                  Gender
                </label>
                <select
                  id="gender"
                  name="gender"
                  className={styles.select}
                  value={state.pet.gender}
                  onChange={(e) =>
                    dispatch({
                      type: 'UPDATE_PET_FIELD',
                      field: 'gender',
                      value: e.target.value,
                    })
                  }
                >
                  {GENDER_OPTIONS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className={styles.row}>
              <Input
                label="Color"
                name="color"
                value={state.pet.color}
                onChange={(e) =>
                  dispatch({
                    type: 'UPDATE_PET_FIELD',
                    field: 'color',
                    value: e.target.value,
                  })
                }
              />
              <Input
                label="Weight (kg)"
                name="weight"
                type="number"
                value={state.pet.weight}
                onChange={(e) =>
                  dispatch({
                    type: 'UPDATE_PET_FIELD',
                    field: 'weight',
                    value: Number(e.target.value),
                  })
                }
              />
              <Input
                label="Date of Birth"
                name="dateOfBirth"
                type="date"
                value={state.pet.dateOfBirth}
                onChange={(e) =>
                  dispatch({
                    type: 'UPDATE_PET_FIELD',
                    field: 'dateOfBirth',
                    value: e.target.value,
                  })
                }
              />
            </div>
          </fieldset>

          {state.submitError && (
            <p className={styles.submitError} role="alert">
              {state.submitError}
            </p>
          )}

          <div className={styles.actions}>
            <Button
              type="button"
              variant="outline"
              onClick={handleBack}
              disabled={state.isSubmitting}
            >
              Back
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              disabled={state.isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={state.isSubmitting}
            >
              {state.isSubmitting ? 'Registering...' : 'Register Owner & Pet'}
            </Button>
          </div>
        </>
      )}
    </form>
  )
}

export default OwnerPetWizard

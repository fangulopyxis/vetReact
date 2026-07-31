import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Input } from '../../../components/ui'
import { validateOwner, createOwner } from '../model'
import OwnersApi from '../api'
import styles from './OwnerForm.module.css'

const initialErrors = {}

export const OwnerForm = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: { street: '', city: '', state: '', zip: '' },
  })
  const [errors, setErrors] = useState(initialErrors)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const handleAddressChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      address: { ...prev.address, [field]: value },
    }))
  }

  const validate = () => {
    const input = { ...formData, address: { ...formData.address } }
    const { valid, errors: fieldErrors } = validateOwner(input)
    if (!valid) {
      const errorMap = {}
      fieldErrors.forEach((msg) => {
        const [field] = msg.split(' ')
        errorMap[field] = msg
      })
      setErrors(errorMap)
    }
    return valid
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitError('')
    if (!validate()) return

    const owner = createOwner(formData)
    setIsSubmitting(true)
    try {
      const res = await OwnersApi.create(owner)
      if (res.ok) {
        navigate('/owners', { replace: true })
      } else {
        setSubmitError(res.error?.message || 'Failed to create owner.')
      }
    } catch (err) {
      setSubmitError(err?.message || 'Failed to create owner.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleCancel = () => navigate('/owners', { replace: true })

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>Personal Information</legend>
        <div className={styles.row}>
          <Input
            label="First Name"
            name="firstName"
            value={formData.firstName}
            error={errors.firstName}
            onChange={(e) => handleChange('firstName', e.target.value)}
            required
          />
          <Input
            label="Last Name"
            name="lastName"
            value={formData.lastName}
            error={errors.lastName}
            onChange={(e) => handleChange('lastName', e.target.value)}
            required
          />
        </div>
        <div className={styles.row}>
          <Input
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            error={errors.email}
            onChange={(e) => handleChange('email', e.target.value)}
            required
          />
          <Input
            label="Phone"
            name="phone"
            value={formData.phone}
            error={errors.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            required
          />
        </div>
      </fieldset>

      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>Address</legend>
        <Input
          label="Street"
          name="street"
          value={formData.address.street}
          onChange={(e) => handleAddressChange('street', e.target.value)}
        />
        <div className={styles.row}>
          <Input
            label="City"
            name="city"
            value={formData.address.city}
            onChange={(e) => handleAddressChange('city', e.target.value)}
          />
          <Input
            label="State"
            name="state"
            value={formData.address.state}
            onChange={(e) => handleAddressChange('state', e.target.value)}
          />
          <Input
            label="ZIP"
            name="zip"
            value={formData.address.zip}
            onChange={(e) => handleAddressChange('zip', e.target.value)}
          />
        </div>
      </fieldset>

      {submitError && <p className={styles.submitError}>{submitError}</p>}

      <div className={styles.actions}>
        <Button
          type="button"
          variant="outline"
          onClick={handleCancel}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
        <Button type="submit" variant="primary" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : 'Create Owner'}
        </Button>
      </div>
    </form>
  )
}

export default OwnerForm

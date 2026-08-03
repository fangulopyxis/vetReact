const initialState = {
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
}

/** @param {{ type: string, [key: string]: unknown }} action */
export const wizardReducer = (state, action) => {
  switch (action.type) {
    case 'UPDATE_OWNER_FIELD': {
      const nextOwner =
        action.field === 'street' ||
        action.field === 'city' ||
        action.field === 'state' ||
        action.field === 'zip'
          ? {
              ...state.owner,
              address: { ...state.owner.address, [action.field]: action.value },
            }
          : { ...state.owner, [action.field]: action.value }

      const nextErrors = { ...state.errors }
      delete nextErrors[action.field]

      return { ...state, owner: nextOwner, errors: nextErrors }
    }

    case 'UPDATE_PET_FIELD':
      return {
        ...state,
        pet: { ...state.pet, [action.field]: action.value },
        errors: (() => {
          const next = { ...state.errors }
          delete next[action.field]
          return next
        })(),
      }

    case 'NEXT_STEP':
      return state.step === 'owner'
        ? { ...state, step: 'pet', errors: {} }
        : state

    case 'PREVIOUS_STEP':
      return state.step === 'pet'
        ? { ...state, step: 'owner', errors: {} }
        : state

    case 'SET_ERRORS':
      return { ...state, errors: action.errors }

    case 'SET_SUBMITTING':
      return { ...state, isSubmitting: action.isSubmitting }

    case 'SET_SUBMIT_ERROR':
      return { ...state, submitError: action.error }

    case 'RESET':
      return { ...initialState }

    default:
      return state
  }
}

export default wizardReducer

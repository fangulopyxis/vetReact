import { wizardReducer } from '../../../src/features/owners/components/wizardReducer'

const makeState = (overrides = {}) => ({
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
  ...overrides,
})

describe('wizardReducer', () => {
  describe('UPDATE_OWNER_FIELD', () => {
    it('sets a top-level owner field', () => {
      const state = makeState()
      const next = wizardReducer(state, {
        type: 'UPDATE_OWNER_FIELD',
        field: 'firstName',
        value: 'Jane',
      })
      expect(next.owner.firstName).toBe('Jane')
    })

    it('sets a nested address field', () => {
      const state = makeState()
      const next = wizardReducer(state, {
        type: 'UPDATE_OWNER_FIELD',
        field: 'city',
        value: 'Austin',
      })
      expect(next.owner.address.city).toBe('Austin')
    })

    it('clears the error for the updated field', () => {
      const state = makeState({ errors: { firstName: 'required' } })
      const next = wizardReducer(state, {
        type: 'UPDATE_OWNER_FIELD',
        field: 'firstName',
        value: 'Jane',
      })
      expect(next.errors.firstName).toBeUndefined()
    })

    it("does not clear other fields' errors", () => {
      const state = makeState({ errors: { email: 'invalid' } })
      const next = wizardReducer(state, {
        type: 'UPDATE_OWNER_FIELD',
        field: 'firstName',
        value: 'Jane',
      })
      expect(next.errors.email).toBe('invalid')
    })
  })

  describe('UPDATE_PET_FIELD', () => {
    it('sets a pet field', () => {
      const state = makeState()
      const next = wizardReducer(state, {
        type: 'UPDATE_PET_FIELD',
        field: 'name',
        value: 'Rex',
      })
      expect(next.pet.name).toBe('Rex')
    })

    it('clears the error for the updated field', () => {
      const state = makeState({ errors: { name: 'required' } })
      const next = wizardReducer(state, {
        type: 'UPDATE_PET_FIELD',
        field: 'name',
        value: 'Rex',
      })
      expect(next.errors.name).toBeUndefined()
    })
  })

  describe('NEXT_STEP', () => {
    it('advances from owner to pet', () => {
      const state = makeState({ step: 'owner' })
      const next = wizardReducer(state, { type: 'NEXT_STEP' })
      expect(next.step).toBe('pet')
    })

    it('clears errors when advancing', () => {
      const state = makeState({ step: 'owner', errors: { firstName: 'err' } })
      const next = wizardReducer(state, { type: 'NEXT_STEP' })
      expect(next.errors).toEqual({})
    })

    it('is a no-op when already on pet step', () => {
      const state = makeState({ step: 'pet' })
      const next = wizardReducer(state, { type: 'NEXT_STEP' })
      expect(next.step).toBe('pet')
    })
  })

  describe('PREVIOUS_STEP', () => {
    it('goes back from pet to owner', () => {
      const state = makeState({ step: 'pet' })
      const next = wizardReducer(state, { type: 'PREVIOUS_STEP' })
      expect(next.step).toBe('owner')
    })

    it('clears errors when going back', () => {
      const state = makeState({ step: 'pet', errors: { name: 'err' } })
      const next = wizardReducer(state, { type: 'PREVIOUS_STEP' })
      expect(next.errors).toEqual({})
    })

    it('is a no-op when already on owner step', () => {
      const state = makeState({ step: 'owner' })
      const next = wizardReducer(state, { type: 'PREVIOUS_STEP' })
      expect(next.step).toBe('owner')
    })
  })

  describe('SET_ERRORS', () => {
    it('replaces the errors object', () => {
      const state = makeState({ errors: { a: '1' } })
      const next = wizardReducer(state, {
        type: 'SET_ERRORS',
        errors: { b: '2' },
      })
      expect(next.errors).toEqual({ b: '2' })
    })
  })

  describe('SET_SUBMITTING', () => {
    it('sets isSubmitting to true', () => {
      const state = makeState()
      const next = wizardReducer(state, {
        type: 'SET_SUBMITTING',
        isSubmitting: true,
      })
      expect(next.isSubmitting).toBe(true)
    })

    it('sets isSubmitting to false', () => {
      const state = makeState({ isSubmitting: true })
      const next = wizardReducer(state, {
        type: 'SET_SUBMITTING',
        isSubmitting: false,
      })
      expect(next.isSubmitting).toBe(false)
    })
  })

  describe('SET_SUBMIT_ERROR', () => {
    it('sets the error message', () => {
      const state = makeState()
      const next = wizardReducer(state, {
        type: 'SET_SUBMIT_ERROR',
        error: 'Server error',
      })
      expect(next.submitError).toBe('Server error')
    })

    it('clears the error message', () => {
      const state = makeState({ submitError: 'old' })
      const next = wizardReducer(state, {
        type: 'SET_SUBMIT_ERROR',
        error: '',
      })
      expect(next.submitError).toBe('')
    })
  })

  describe('RESET', () => {
    it('returns to initial state', () => {
      const state = makeState({
        step: 'pet',
        owner: {
          firstName: 'Jane',
          lastName: '',
          email: '',
          phone: '',
          address: {},
        },
        pet: {
          name: 'Rex',
          species: 'dog',
          breed: '',
          gender: 'unknown',
          dateOfBirth: '',
          color: '',
          weight: 0,
        },
        errors: { name: 'err' },
        isSubmitting: true,
        submitError: 'fail',
      })
      const next = wizardReducer(state, { type: 'RESET' })
      expect(next.step).toBe('owner')
      expect(next.owner.firstName).toBe('')
      expect(next.pet.name).toBe('')
      expect(next.errors).toEqual({})
      expect(next.isSubmitting).toBe(false)
      expect(next.submitError).toBe('')
    })
  })

  describe('unknown action', () => {
    it('returns state unchanged', () => {
      const state = makeState()
      const next = wizardReducer(state, { type: 'UNKNOWN_ACTION' })
      expect(next).toBe(state)
    })
  })
})

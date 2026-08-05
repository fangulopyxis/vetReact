import { useState } from 'react'
import { usePets } from '../../pets/hooks'
import { useServices } from '../../services/hooks'
import {
  createAppointment,
  validateAppointment,
} from '../../appointments/model'
import AppointmentsApi from '../../appointments/api'
import styles from './BookingForm.module.css'

export const BookingForm = ({
  vetId,
  vetName,
  slot,
  date,
  onSuccess,
  onCancel,
}) => {
  const { data: pets, loading: petsLoading } = usePets()
  const { data: services, loading: servicesLoading } = useServices()

  const [petId, setPetId] = useState('')
  const [serviceId, setServiceId] = useState('')
  const [reason, setReason] = useState('')
  const [durationMinutes, setDurationMinutes] = useState(30)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(null)

  const dateTime = `${date}T${slot.startTime}:00.000Z`

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrors({})
    setSubmitError(null)

    const appointmentData = createAppointment({
      petId,
      vetId,
      serviceId,
      dateTime,
      reason,
      durationMinutes: Number(durationMinutes),
      status: 'scheduled',
    })

    const validation = validateAppointment(appointmentData)
    if (!validation.valid) {
      const fieldErrors = {}
      validation.errors.forEach((err) => {
        if (err.includes('petId')) fieldErrors.petId = err
        else if (err.includes('serviceId')) fieldErrors.serviceId = err
        else if (err.includes('dateTime')) fieldErrors.dateTime = err
        else fieldErrors.general = err
      })
      setErrors(fieldErrors)
      return
    }

    setSubmitting(true)
    try {
      const res = await AppointmentsApi.create(appointmentData)
      if (res.ok) {
        onSuccess?.()
      } else {
        setSubmitError(res.error?.message || 'Failed to create appointment.')
      }
    } catch {
      setSubmitError('An unexpected error occurred.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleServiceChange = (e) => {
    const selectedId = e.target.value
    setServiceId(selectedId)
    const selected = services.find((s) => s.id === selectedId)
    if (selected?.durationMinutes) {
      setDurationMinutes(selected.durationMinutes)
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.slotInfo}>
        <span className={styles.slotTime}>
          {slot.startTime} – {slot.endTime}
        </span>
        <span className={styles.slotVet}>Dr. {vetName}</span>
      </div>

      {submitError && (
        <p className={styles.submitError} role="alert">
          {submitError}
        </p>
      )}

      <div className={styles.field}>
        <label htmlFor="booking-pet" className={styles.label}>
          Pet *
        </label>
        <select
          id="booking-pet"
          value={petId}
          onChange={(e) => setPetId(e.target.value)}
          className={styles.select}
          disabled={petsLoading}
        >
          <option value="">
            {petsLoading ? 'Loading pets...' : 'Select a pet'}
          </option>
          {pets.map((pet) => (
            <option key={pet.id} value={pet.id}>
              {pet.name} ({pet.species})
            </option>
          ))}
        </select>
        {errors.petId && (
          <span className={styles.fieldError}>{errors.petId}</span>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="booking-service" className={styles.label}>
          Service *
        </label>
        <select
          id="booking-service"
          value={serviceId}
          onChange={handleServiceChange}
          className={styles.select}
          disabled={servicesLoading}
        >
          <option value="">
            {servicesLoading ? 'Loading services...' : 'Select a service'}
          </option>
          {services.map((service) => (
            <option key={service.id} value={service.id}>
              {service.name} ({service.durationMinutes}min)
            </option>
          ))}
        </select>
        {errors.serviceId && (
          <span className={styles.fieldError}>{errors.serviceId}</span>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="booking-reason" className={styles.label}>
          Reason
        </label>
        <input
          id="booking-reason"
          type="text"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          className={styles.input}
          placeholder="e.g. Annual checkup"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="booking-duration" className={styles.label}>
          Duration (minutes)
        </label>
        <input
          id="booking-duration"
          type="number"
          value={durationMinutes}
          onChange={(e) => setDurationMinutes(e.target.value)}
          className={styles.input}
          min="5"
          step="5"
        />
      </div>

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.cancelButton}
          onClick={onCancel}
          disabled={submitting}
        >
          Cancel
        </button>
        <button
          type="submit"
          className={styles.submitButton}
          disabled={submitting || petsLoading || servicesLoading}
        >
          {submitting ? 'Booking...' : 'Book Appointment'}
        </button>
      </div>
    </form>
  )
}

export default BookingForm

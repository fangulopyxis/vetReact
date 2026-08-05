export const GRID_STATUS = {
  AVAILABLE: 'available',
  BOOKED: 'booked',
  EMPTY: 'empty',
}

export const TIME_SLOT_INTERVAL = 30

const pad = (n) => String(n).padStart(2, '0')

export const generateTimeSlots = (startHour = 8, endHour = 18) => {
  const slots = []
  for (let hour = startHour; hour < endHour; hour++) {
    for (let min = 0; min < 60; min += TIME_SLOT_INTERVAL) {
      const startTime = `${pad(hour)}:${pad(min)}`
      const endMin = min + TIME_SLOT_INTERVAL
      const endTime =
        endMin >= 60 ? `${pad(hour + 1)}:00` : `${pad(hour)}:${pad(endMin)}`
      slots.push({
        id: `slot-${startTime}`,
        startTime,
        endTime,
        label: startTime,
      })
    }
  }
  return slots
}

export const buildGridData = (timeSlots, appointments, vets) => {
  return vets.map((vet) => {
    return timeSlots.map((slot) => {
      const appointment = appointments.find(
        (appt) => appt.vetId === vet.id && isSlotInRange(slot, appt),
      )
      if (appointment) {
        return { status: GRID_STATUS.BOOKED, appointment, slot }
      }
      return { status: GRID_STATUS.AVAILABLE, appointment: null, slot }
    })
  })
}

export const isSlotInRange = (slot, appointment) => {
  if (!appointment?.dateTime) return false
  const timeMatch = appointment.dateTime.match(/T(\d{2}):(\d{2})/)
  if (!timeMatch) return false
  const apptHour = parseInt(timeMatch[1], 10)
  const apptMin = parseInt(timeMatch[2], 10)
  const apptStart = `${pad(apptHour)}:${pad(apptMin)}`
  const duration = appointment.durationMinutes || 30
  const endMinutes = apptHour * 60 + apptMin + duration
  const apptEnd = `${pad(Math.floor(endMinutes / 60))}:${pad(endMinutes % 60)}`
  return slot.startTime >= apptStart && slot.startTime < apptEnd
}

export const computeGridMetrics = (column = []) => {
  const total = column.length
  const occupied = column.filter(
    (cell) => cell.status === GRID_STATUS.BOOKED,
  ).length
  const available = total - occupied
  const percentage = total === 0 ? 0 : Math.round((available / total) * 100)
  return { total, occupied, available, percentage }
}

export const getSlotId = (vetId, slotId) => `${vetId}::${slotId}`

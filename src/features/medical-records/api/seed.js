import { createMedicalRecord } from '../model'

export const seedMedicalRecords = [
  createMedicalRecord({
    id: 'record-1',
    petId: 'pet-1',
    vetId: 'vet-1',
    appointmentId: 'appt-3',
    date: '2026-08-04',
    description: 'Rabies vaccination administered successfully.',
    diagnosis: 'Healthy - due for vaccination',
    treatment: 'Subcutaneous injection of rabies vaccine (1.0 mL).',
    medications: ['Rabies vaccine'],
    notes: 'Pet tolerated the procedure well. Next dose due 2027-08-04.',
  }),
  createMedicalRecord({
    id: 'record-2',
    petId: 'pet-3',
    vetId: 'vet-2',
    appointmentId: 'appt-2',
    date: '2026-08-06',
    description: 'Spay surgery performed without complications.',
    diagnosis: 'Pre-spay exam normal',
    treatment: 'OVARIOHYSTECTOMY performed under general anesthesia.',
    medications: ['Carprofen 100mg (post-op pain relief)'],
    notes:
      'Recovery uneventful. Incision site clean. Suture removal in 14 days.',
  }),
]

export default seedMedicalRecords

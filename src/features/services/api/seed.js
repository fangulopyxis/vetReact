import { createService } from '../model'

export const seedServices = [
  createService({
    id: 'service-1',
    name: 'General Consultation',
    description: 'Routine examination and assessment for your pet.',
    durationMinutes: 30,
    price: 55.0,
  }),
  createService({
    id: 'service-2',
    name: 'Vaccination',
    description: 'Standard vaccinations for dogs and cats.',
    durationMinutes: 15,
    price: 25.0,
  }),
  createService({
    id: 'service-3',
    name: 'Spay/Neuter Surgery',
    description: 'Surgical sterilization procedure for pets.',
    durationMinutes: 120,
    price: 250.0,
  }),
  createService({
    id: 'service-4',
    name: 'Dental Cleaning',
    description: 'Professional dental cleaning under anesthesia.',
    durationMinutes: 90,
    price: 180.0,
  }),
  createService({
    id: 'service-5',
    name: 'Emergency Exam',
    description: 'Urgent care evaluation for after-hours visits.',
    durationMinutes: 45,
    price: 95.0,
  }),
]

export default seedServices

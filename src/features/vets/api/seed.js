import { createVet } from '../model'

export const seedVets = [
  createVet({
    id: 'vet-1',
    firstName: 'Dr. Jennifer',
    lastName: 'Anderson',
    email: 'jennifer.anderson@vetlab.com',
    phone: '+1 (555) 111-2222',
    licenseNumber: 'VET-LIC-001',
    specialization: 'general',
  }),
  createVet({
    id: 'vet-2',
    firstName: 'Dr. Robert',
    lastName: 'Chen',
    email: 'robert.chen@vetlab.com',
    phone: '+1 (555) 333-4444',
    licenseNumber: 'VET-LIC-002',
    specialization: 'surgery',
  }),
  createVet({
    id: 'vet-3',
    firstName: 'Dr. Maria',
    lastName: 'Gonzalez',
    email: 'maria.gonzalez@vetlab.com',
    phone: '+1 (555) 555-6666',
    licenseNumber: 'VET-LIC-003',
    specialization: 'dentistry',
  }),
]

export default seedVets

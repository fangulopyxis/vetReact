import { createOwner } from '../model'

export const seedOwners = [
  createOwner({
    id: 'owner-1',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@example.com',
    phone: '+1 (555) 123-4567',
    address: {
      street: '123 Maple Street',
      city: 'Springfield',
      state: 'IL',
      zip: '62704',
    },
  }),
  createOwner({
    id: 'owner-2',
    firstName: 'Michael',
    lastName: 'Rodriguez',
    email: 'michael.r@example.com',
    phone: '+1 (555) 987-6543',
    address: {
      street: '456 Oak Avenue',
      city: 'Riverside',
      state: 'CA',
      zip: '92501',
    },
  }),
  createOwner({
    id: 'owner-3',
    firstName: 'Emma',
    lastName: 'Williams',
    email: 'emma.w@example.com',
    phone: '+1 (555) 456-7890',
    address: {
      street: '789 Pine Road',
      city: 'Austin',
      state: 'TX',
      zip: '73301',
    },
  }),
]

export default seedOwners

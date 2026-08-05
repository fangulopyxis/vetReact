import { seedOwners } from '../../features/owners/api/seed'
import { createOwner } from '../../features/owners/model'

const FIRST_NAMES = [
  'James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael',
  'Linda', 'William', 'Elizabeth', 'David', 'Barbara', 'Richard', 'Susan',
  'Joseph', 'Jessica', 'Thomas', 'Sarah', 'Christopher', 'Karen', 'Charles',
  'Lisa', 'Daniel', 'Nancy', 'Matthew', 'Betty', 'Anthony', 'Margaret',
  'Mark', 'Sandra', 'Donald', 'Ashley', 'Steven', 'Kimberly', 'Paul',
  'Emily', 'Andrew', 'Donna', 'Joshua', 'Michelle', 'Kenneth', 'Dorothy',
  'Kevin', 'Carol', 'Brian', 'Amanda', 'George', 'Melissa', 'Timothy',
  'Deborah',
]

const LAST_NAMES = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller',
  'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez',
  'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin',
  'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark',
  'Ramirez', 'Lewis', 'Robinson', 'Walker', 'Young', 'Allen', 'King',
  'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores', 'Green',
  'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell',
  'Carter', 'Roberts',
]

const CITIES = [
  'Springfield', 'Riverside', 'Austin', 'Portland', 'Denver', 'Seattle',
  'Chicago', 'Nashville', 'Phoenix', 'Boston', 'Atlanta', 'Miami',
  'Dallas', 'Houston', 'San Francisco', 'Detroit', 'Minneapolis', 'Tampa',
  'Orlando', 'Charlotte', 'San Diego', 'Las Vegas', 'Philadelphia',
  'Pittsburgh', 'Cincinnati', 'Columbus', 'Indianapolis', 'Milwaukee',
  'Kansas City', 'Salt Lake City',
]

const STATES = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
  'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
  'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
  'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
  'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY',
]

const pick = (arr, index) => arr[index % arr.length]

export const generateLargeOwners = (count = 10000) => {
  const base = Math.min(seedOwners.length, count)
  const owners = [...seedOwners.slice(0, base)]

  for (let i = base; i < count; i++) {
    const firstName = pick(FIRST_NAMES, i)
    const lastName = pick(LAST_NAMES, i)
    const city = pick(CITIES, i)
    const state = pick(STATES, i)

    owners.push(
      createOwner({
        id: `owner-${i + 1}`,
        firstName,
        lastName,
        email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@example.com`,
        phone: `+1 (${String(550 + (i % 50)).padStart(3, '0')}) ${String(100 + (i % 900)).padStart(3, '0')}-${String(1000 + (i % 9000)).padStart(4, '0')}`,
        address: {
          street: `${100 + i} ${city} St`,
          city,
          state,
          zip: String(10000 + (i % 89999)),
        },
        createdAt: new Date(Date.now() - (i * 86400000) / 10).toISOString(),
      }),
    )
  }

  return owners
}

export default generateLargeOwners

import { createPet } from '../model'

export const seedPets = [
  createPet({
    id: 'pet-1',
    name: 'Buddy',
    species: 'dog',
    breed: 'Golden Retriever',
    gender: 'male',
    dateOfBirth: '2020-03-15',
    color: 'Golden',
    weight: 32.5,
    ownerId: 'owner-1',
  }),
  createPet({
    id: 'pet-2',
    name: 'Luna',
    species: 'cat',
    breed: 'Siamese',
    gender: 'female',
    dateOfBirth: '2021-07-22',
    color: 'Seal Point',
    weight: 8.2,
    ownerId: 'owner-1',
  }),
  createPet({
    id: 'pet-3',
    name: 'Max',
    species: 'dog',
    breed: 'German Shepherd',
    gender: 'male',
    dateOfBirth: '2019-11-05',
    color: 'Black and Tan',
    weight: 35.0,
    ownerId: 'owner-2',
  }),
  createPet({
    id: 'pet-4',
    name: 'Daisy',
    species: 'rabbit',
    breed: 'Holland Lop',
    gender: 'female',
    dateOfBirth: '2022-01-10',
    color: 'White',
    weight: 2.1,
    ownerId: 'owner-3',
  }),
]

export default seedPets

import OwnerApi from '../../features/owners/api'
import PetsApi from '../../features/pets/api'
import AppointmentsApi from '../../features/appointments/api'

const createPromiseCache = (fetcher) => {
  const cache = new Map()
  const get = (key = 'default') => {
    if (!cache.has(key)) cache.set(key, fetcher(key))
    return cache.get(key)
  }
  get.clear = () => cache.clear()
  return get
}

export const getOwnerPromise = createPromiseCache((id) => OwnerApi.get(id))
export const getPetsPromise = createPromiseCache(() => PetsApi.list())
export const getAppointmentsPromise = createPromiseCache(() =>
  AppointmentsApi.list(),
)

export const resetPromiseCache = () => {
  getOwnerPromise.clear()
  getPetsPromise.clear()
  getAppointmentsPromise.clear()
}

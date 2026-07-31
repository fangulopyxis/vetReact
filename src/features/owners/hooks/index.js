export const useApi = (apiCall, options = {}) => {
  const { onSuccess, onError } = options
  void apiCall
  void onSuccess
  void onError
  return { data: null, loading: false, error: null }
}

export const useOwners = () => {
  return useApi(null)
}

export const usePets = () => {
  return useApi(null)
}

export const useVets = () => {
  return useApi(null)
}

export const useServices = () => {
  return useApi(null)
}

export const useAppointments = () => {
  return useApi(null)
}

export const useMedicalRecords = () => {
  return useApi(null)
}

export default {
  useApi,
  useOwners,
  usePets,
  useVets,
  useServices,
  useAppointments,
  useMedicalRecords,
}

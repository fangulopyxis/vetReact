import useAppointmentsByDate from './useAppointmentsByDate'

export { useAppointmentsByDate }

export const useApi = (apiCall, options = {}) => {
  const { onSuccess, onError } = options
  void apiCall
  void onSuccess
  void onError
  return { data: null, loading: false, error: null }
}

export const useAppointments = () => useApi(null)

export default { useApi, useAppointments, useAppointmentsByDate }

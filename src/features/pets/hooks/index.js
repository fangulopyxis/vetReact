export const useApi = (apiCall, options = {}) => {
  const { onSuccess, onError } = options
  void apiCall
  void onSuccess
  void onError
  return { data: null, loading: false, error: null }
}

export const usePets = () => useApi(null)

export default { useApi, usePets }

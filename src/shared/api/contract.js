import { HTTP_METHODS, HTTP_STATUS } from '../config'

export const ApiResponseStatus = {
  SUCCESS: 'success',
  ERROR: 'error',
}

export const ApiErrorCodes = {
  NOT_FOUND: 'NOT_FOUND',
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  CONFLICT: 'CONFLICT',
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  INTERNAL_ERROR: 'INTERNAL_ERROR',
}

export const ApiValidationError = {
  field: '',
  message: '',
}

export const ApiError = {
  message: '',
  code: '',
  status: HTTP_STATUS.INTERNAL_SERVER_ERROR,
  details: [],
}

export const ApiSuccess = {
  data: null,
  meta: {},
}

export const PaginatedResult = {
  data: [],
  page: 1,
  pageSize: 10,
  total: 0,
  totalPages: 1,
}

export const ApiEndpoints = {
  owners: {
    list: { method: HTTP_METHODS.GET, path: '/api/owners' },
    get: { method: HTTP_METHODS.GET, path: '/api/owners/:id' },
    create: { method: HTTP_METHODS.POST, path: '/api/owners' },
    update: { method: HTTP_METHODS.PUT, path: '/api/owners/:id' },
    remove: { method: HTTP_METHODS.DELETE, path: '/api/owners/:id' },
  },
  pets: {
    list: { method: HTTP_METHODS.GET, path: '/api/pets' },
    get: { method: HTTP_METHODS.GET, path: '/api/pets/:id' },
    create: { method: HTTP_METHODS.POST, path: '/api/pets' },
    update: { method: HTTP_METHODS.PUT, path: '/api/pets/:id' },
    remove: { method: HTTP_METHODS.DELETE, path: '/api/pets/:id' },
  },
  vets: {
    list: { method: HTTP_METHODS.GET, path: '/api/vets' },
    get: { method: HTTP_METHODS.GET, path: '/api/vets/:id' },
    create: { method: HTTP_METHODS.POST, path: '/api/vets' },
    update: { method: HTTP_METHODS.PUT, path: '/api/vets/:id' },
    remove: { method: HTTP_METHODS.DELETE, path: '/api/vets/:id' },
  },
  services: {
    list: { method: HTTP_METHODS.GET, path: '/api/services' },
    get: { method: HTTP_METHODS.GET, path: '/api/services/:id' },
    create: { method: HTTP_METHODS.POST, path: '/api/services' },
    update: { method: HTTP_METHODS.PUT, path: '/api/services/:id' },
    remove: { method: HTTP_METHODS.DELETE, path: '/api/services/:id' },
  },
  appointments: {
    list: { method: HTTP_METHODS.GET, path: '/api/appointments' },
    get: { method: HTTP_METHODS.GET, path: '/api/appointments/:id' },
    create: { method: HTTP_METHODS.POST, path: '/api/appointments' },
    update: { method: HTTP_METHODS.PUT, path: '/api/appointments/:id' },
    remove: { method: HTTP_METHODS.DELETE, path: '/api/appointments/:id' },
    byDate: { method: HTTP_METHODS.GET, path: '/api/appointments' },
    byPet: {
      method: HTTP_METHODS.GET,
      path: '/api/appointments?petcId=:petId',
    },
    byVet: { method: HTTP_METHODS.GET, path: '/api/appointments?vetId=:vetId' },
  },
  medicalRecords: {
    list: { method: HTTP_METHODS.GET, path: '/api/medical-records' },
    get: { method: HTTP_METHODS.GET, path: '/api/medical-records/:id' },
    create: { method: HTTP_METHODS.POST, path: '/api/medical-records' },
    update: { method: HTTP_METHODS.PUT, path: '/api/medical-records/:id' },
    remove: { method: HTTP_METHODS.DELETE, path: '/api/medical-records/:id' },
    byPet: {
      method: HTTP_METHODS.GET,
      path: '/api/medical-records?petcId=:petId',
    },
  },
  availability: {
    list: { method: HTTP_METHODS.GET, path: '/api/availability' },
    get: { method: HTTP_METHODS.GET, path: '/api/availability/:id' },
    byVet: { method: HTTP_METHODS.GET, path: '/api/availability' },
    byDate: { method: HTTP_METHODS.GET, path: '/api/availability' },
    byVetAndDate: { method: HTTP_METHODS.GET, path: '/api/availability' },
  },
  health: { check: { method: HTTP_METHODS.GET, path: '/api/health' } },
}

export const buildApiError = (message, code, status, details = []) => ({
  message,
  code,
  status,
  details,
})

export const buildSuccessResponse = (data, meta = {}) => ({
  data,
  meta,
})

export const buildPaginatedResponse = (items, page, pageSize, total) => ({
  data: items,
  page,
  pageSize,
  total,
  totalPages: total === 0 ? 0 : Math.ceil(total / pageSize),
})

export default ApiEndpoints

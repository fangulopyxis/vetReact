import {
  ApiEndpoints,
  ApiResponseStatus,
  ApiErrorCodes,
  buildApiError,
  buildSuccessResponse,
  buildPaginatedResponse,
} from '../../src/shared/api/contract'
import {
  HTTP_STATUS,
  HTTP_METHODS,
  API_BASE_URL,
} from '../../src/shared/config'

describe('API contract definitions', () => {
  describe('ApiEndpoints', () => {
    const resources = [
      'owners',
      'pets',
      'vets',
      'services',
      'appointments',
      'medicalRecords',
      'health',
    ]

    it.each(resources)('defines a list operation for %s', (resource) => {
      expect(ApiEndpoints[resource]).toBeDefined()
    })

    it.each(resources.filter((r) => r !== 'health'))(
      'defines CRUD operations for %s',
      (resource) => {
        expect(ApiEndpoints[resource].list.method).toBe(HTTP_METHODS.GET)
        expect(ApiEndpoints[resource].get.method).toBe(HTTP_METHODS.GET)
        expect(ApiEndpoints[resource].create.method).toBe(HTTP_METHODS.POST)
        expect(ApiEndpoints[resource].update.method).toBe(HTTP_METHODS.PUT)
        expect(ApiEndpoints[resource].remove.method).toBe(HTTP_METHODS.DELETE)
      },
    )

    it('uses GET for health check', () => {
      expect(ApiEndpoints.health.check.method).toBe(HTTP_METHODS.GET)
    })

    it('appointment endpoints include filtered routes', () => {
      expect(ApiEndpoints.appointments.byDate.method).toBe(HTTP_METHODS.GET)
      expect(ApiEndpoints.appointments.byPet.method).toBe(HTTP_METHODS.GET)
      expect(ApiEndpoints.appointments.byVet.method).toBe(HTTP_METHODS.GET)
    })

    it('medical-records endpoints include by-pet route', () => {
      expect(ApiEndpoints.medicalRecords.byPet.method).toBe(HTTP_METHODS.GET)
    })

    it('all paths start with /api', () => {
      const collect = (obj) => {
        const paths = []
        for (const key of Object.keys(obj)) {
          const entry = obj[key]
          if (
            entry &&
            typeof entry.method === 'string' &&
            typeof entry.path === 'string'
          ) {
            paths.push(entry.path)
          } else {
            paths.push(...collect(entry))
          }
        }
        return paths
      }
      const allPaths = collect(ApiEndpoints)
      allPaths.forEach((p) => expect(p.startsWith('/api')).toBe(true))
    })
  })

  describe('HTTP_STATUS and HTTP_METHODS', () => {
    it('defines expected status codes', () => {
      expect(HTTP_STATUS.OK).toBe(200)
      expect(HTTP_STATUS.CREATED).toBe(201)
      expect(HTTP_STATUS.NOT_FOUND).toBe(404)
      expect(HTTP_STATUS.INTERNAL_SERVER_ERROR).toBe(500)
    })

    it('defines expected HTTP methods', () => {
      expect(HTTP_METHODS.GET).toBe('GET')
      expect(HTTP_METHODS.POST).toBe('POST')
      expect(HTTP_METHODS.PUT).toBe('PUT')
      expect(HTTP_METHODS.DELETE).toBe('DELETE')
    })
  })

  describe('ApiResponse status markers', () => {
    it('defines success and error markers', () => {
      expect(ApiResponseStatus.SUCCESS).toBe('success')
      expect(ApiResponseStatus.ERROR).toBe('error')
    })

    it('defines API error codes', () => {
      expect(ApiErrorCodes.NOT_FOUND).toBe('NOT_FOUND')
      expect(ApiErrorCodes.VALIDATION_ERROR).toBe('VALIDATION_ERROR')
      expect(ApiErrorCodes.CONFLICT).toBe('CONFLICT')
    })

    it('defines API_BASE_URL', () => {
      expect(API_BASE_URL).toBe('/api')
    })
  })
})

describe('API response builder helpers', () => {
  describe('buildApiError', () => {
    it('builds an error with message, code, status and optional details', () => {
      const error = buildApiError(
        'Not found',
        ApiErrorCodes.NOT_FOUND,
        HTTP_STATUS.NOT_FOUND,
      )
      expect(error).toEqual({
        message: 'Not found',
        code: 'NOT_FOUND',
        status: 404,
        details: [],
      })
    })

    it('includes provided details array', () => {
      const detail = { field: 'email', message: 'already taken' }
      const error = buildApiError(
        'Conflict',
        ApiErrorCodes.CONFLICT,
        HTTP_STATUS.CONFLICT,
        [detail],
      )
      expect(error.details).toEqual([detail])
    })
  })

  describe('buildSuccessResponse', () => {
    it('wraps data and defaults meta to empty object', () => {
      expect(buildSuccessResponse({ id: 1 })).toEqual({
        data: { id: 1 },
        meta: {},
      })
    })

    it('includes provided meta', () => {
      expect(buildSuccessResponse([1, 2], { page: 1 })).toEqual({
        data: [1, 2],
        meta: { page: 1 },
      })
    })
  })

  describe('buildPaginatedResponse', () => {
    it('constructs a paginated envelope with calculated totalPages', () => {
      const result = buildPaginatedResponse([1, 2, 3], 1, 10, 25)
      expect(result).toEqual({
        data: [1, 2, 3],
        page: 1,
        pageSize: 10,
        total: 25,
        totalPages: 3,
      })
    })

    it('returns totalPages 0 when total is 0', () => {
      const result = buildPaginatedResponse([], 1, 10, 0)
      expect(result.totalPages).toBe(0)
    })
  })
})

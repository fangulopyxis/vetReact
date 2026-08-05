import {
  ApiEndpoints,
  ApiErrorCodes,
  buildApiError,
  buildSuccessResponse,
  buildPaginatedResponse,
} from './contract'
import { HTTP_STATUS, HTTP_METHODS, MOCK_DELAY_MS } from '../config'

let customFetch = null
let mockDelay = MOCK_DELAY_MS

const delay = (ms) =>
  ms === 0
    ? Promise.resolve()
    : new Promise((resolve) => setTimeout(resolve, ms))

const resolvePath = (path, params = {}) => {
  let result = path
  for (const key of Object.keys(params)) {
    result = result.replace(`:${key}`, encodeURIComponent(String(params[key])))
  }
  return result
}

const resolveQuery = (path, query = {}) => {
  const keys = Object.keys(query)
  if (keys.length === 0) return path
  const qs = keys
    .map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(query[k])}`)
    .join('&')
  return `${path}?${qs}`
}

const buildResponse = (payload) => {
  if (
    payload &&
    typeof payload === 'object' &&
    Array.isArray(payload) === false &&
    'data' in payload &&
    'total' in payload
  ) {
    return buildPaginatedResponse(
      payload.data,
      payload.page || 1,
      payload.pageSize || 10,
      payload.total || 0,
    )
  }
  if (Array.isArray(payload)) {
    return buildSuccessResponse(payload)
  }
  return buildSuccessResponse(payload)
}

const mockStore = {}

const pathToRegex = (endpointPath) => {
  const paramNames = []
  const regexPath = endpointPath
    .split('/')
    .map((segment) => {
      if (segment.startsWith(':')) {
        paramNames.push(segment.slice(1))
        return '([^/]+)'
      }
      return segment
    })
    .join('/')
  return { regex: new RegExp(`^${regexPath}$`), paramNames }
}

const buildRouteMatcher = () => {
  const matchers = []
  for (const resource of Object.keys(ApiEndpoints)) {
    const ops = ApiEndpoints[resource]
    for (const opName of Object.keys(ops)) {
      const op = ops[opName]
      const { regex, paramNames } = pathToRegex(op.path)
      matchers.push({ resource, opName, op, regex, paramNames })
    }
  }
  return matchers
}

const ROUTE_MATCHERS = buildRouteMatcher()

const findMatch = (route, method) => {
  for (const matcher of ROUTE_MATCHERS) {
    if (matcher.op.method !== method) continue
    const match = route.match(matcher.regex)
    if (match) {
      const params = {}
      matcher.paramNames.forEach((name, i) => {
        params[name] = match[i + 1]
      })
      return {
        resource: matcher.resource,
        opName: matcher.opName,
        op: matcher.op,
        params,
      }
    }
  }
  return null
}

const mockResponse = (data, status) => {
  const payload = data === null ? null : buildResponse(data)
  return {
    ok: status >= 200 && status < 300,
    status,
    clone: () => ({
      ok: status >= 200 && status < 300,
      status,
      json: () => Promise.resolve(payload),
    }),
    json: () => Promise.resolve(payload),
  }
}

const mockFetch = (url, config) => {
  const normalizedUrl = String(url)
  const [route, queryString = ''] = normalizedUrl.split('?')
  const method = (config.method || HTTP_METHODS.GET).toUpperCase()
  const query = Object.fromEntries(
    queryString
      .split('&')
      .filter(Boolean)
      .map((pair) => {
        const [k, v] = pair.split('=')
        return [decodeURIComponent(k), decodeURIComponent(v || '')]
      }),
  )

  const match = findMatch(route, method)
  if (!match) {
    return Promise.resolve(mockResponse(null, HTTP_STATUS.NOT_FOUND))
  }

  const { resource, params } = match
  const existing = JSON.parse(JSON.stringify(mockStore[resource] || []))

  if (method === HTTP_METHODS.GET) {
    const id = params.id
    if (id) {
      const found = existing.find((item) => String(item.id) === id)
      return Promise.resolve(
        mockResponse(
          found || null,
          found ? HTTP_STATUS.OK : HTTP_STATUS.NOT_FOUND,
        ),
      )
    }
    let result = existing
    if (query.petId)
      result = result.filter((item) => String(item.petId) === query.petId)
    if (query.vetId)
      result = result.filter((item) => String(item.vetId) === query.vetId)
    if (query.date)
      result = result.filter((item) =>
        String(item.dateTime || item.date).startsWith(query.date),
      )
    return Promise.resolve(mockResponse(result, HTTP_STATUS.OK))
  }

  if (method === HTTP_METHODS.POST) {
    const body = JSON.parse(config.body || '{}')
    const nextId = `${existing.length + 1}`
    const created = { id: nextId, ...body }
    mockStore[resource] = [...existing, created]
    return Promise.resolve(mockResponse(created, HTTP_STATUS.CREATED))
  }

  if (method === HTTP_METHODS.PUT) {
    const id = params.id
    const body = JSON.parse(config.body || '{}')
    const index = existing.findIndex((item) => String(item.id) === id)
    if (index === -1)
      return Promise.resolve(mockResponse(null, HTTP_STATUS.NOT_FOUND))
    const updated = { ...existing[index], ...body }
    mockStore[resource] = existing.map((item, i) =>
      i === index ? updated : item,
    )
    return Promise.resolve(mockResponse(updated, HTTP_STATUS.OK))
  }

  if (method === HTTP_METHODS.DELETE) {
    const id = params.id
    const filtered = existing.filter((item) => String(item.id) !== id)
    mockStore[resource] = filtered
    return Promise.resolve(mockResponse(null, HTTP_STATUS.NO_CONTENT))
  }

  return Promise.resolve(mockResponse(null, HTTP_STATUS.NOT_FOUND))
}

const handleResponse = async (response) => {
  await delay(mockDelay)

  if (response.ok) {
    const payload = await response.clone().json()
    const status = response.status
    if (status === HTTP_STATUS.NO_CONTENT)
      return { ok: true, data: null, status }
    return { ok: true, data: payload, status }
  }

  const err = await response
    .clone()
    .json()
    .catch(() => null)
  const safeErr = err && typeof err === 'object' ? err : {}
  return {
    ok: false,
    data: null,
    status: response.status,
    error: buildApiError(
      safeErr.message || 'Something went wrong',
      safeErr.code || ApiErrorCodes.INTERNAL_ERROR,
      response.status,
      safeErr.details || [],
    ),
  }
}

const request = async (method, endpoint, options = {}) => {
  const { path } = endpoint
  const url = resolveQuery(
    resolvePath(path, options.params || {}),
    options.query || {},
  )

  const config = {
    method,
    headers: { 'Content-Type': 'application/json', ...options.headers },
    body: options.body ? JSON.stringify(options.body) : undefined,
  }

  const fetchFn = customFetch || mockFetch
  const response = await fetchFn(url, config)
  return handleResponse(response)
}

const ApiClient = {
  get(endpoint, options) {
    return request(HTTP_METHODS.GET, endpoint, options)
  },
  post(endpoint, options) {
    return request(HTTP_METHODS.POST, endpoint, options)
  },
  put(endpoint, options) {
    return request(HTTP_METHODS.PUT, endpoint, options)
  },
  patch(endpoint, options) {
    return request(HTTP_METHODS.PATCH, endpoint, options)
  },
  delete(endpoint, options) {
    return request(HTTP_METHODS.DELETE, endpoint, options)
  },
  setMockStore(store) {
    Object.assign(mockStore, store)
  },
  getMockStore() {
    return mockStore
  },
  resetMockStore() {
    for (const key of Object.keys(mockStore)) delete mockStore[key]
  },
  setFetch(fn) {
    customFetch = fn
  },
  setDelay(ms) {
    mockDelay = ms
  },
}

export default ApiClient

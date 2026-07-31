export {
  formatDate,
  formatDateTime,
  formatCurrency,
  toISODateString,
} from './formatters'

let counter = 0

export const generateId = (prefix = 'id') =>
  `${prefix}-${Date.now()}-${counter++}`

export {
  ValidationRule,
  isString,
  isNonEmptyString,
  isNumber,
  isPositiveNumber,
  isBoolean,
  isDate,
  isISODateString,
  validateField,
  createValidator,
} from './validators'

export const ValidationRule = {
  required: (value) => value === null || value === undefined || value === '',
  email: (value) => {
    if (value === null || value === undefined || value === '') return false
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value))
  },
  minLength: (min) => (value) => {
    if (value === null || value === undefined || value === '') return false
    return String(value).length >= min
  },
  maxLength: (max) => (value) => {
    if (value === null || value === undefined) return false
    return String(value).length <= max
  },
  pattern: (regex) => (value) => {
    if (value === null || value === undefined || value === '') return false
    return regex.test(String(value))
  },
  range: (bounds) => (value) => {
    if (typeof value !== 'number' || isNaN(value)) return false
    const { min, max } = bounds
    return value >= min && value <= max
  },
}

export const isString = (value) => typeof value === 'string'
export const isNonEmptyString = (value) =>
  isString(value) && value.trim().length > 0
export const isNumber = (value) => typeof value === 'number' && !isNaN(value)
export const isPositiveNumber = (value) => isNumber(value) && value >= 0
export const isBoolean = (value) => typeof value === 'boolean'
export const isDate = (value) =>
  value instanceof Date && !isNaN(value.getTime())
export const isISODateString = (value) => {
  if (!isNonEmptyString(value)) return false
  const date = new Date(value)
  return !isNaN(date.getTime())
}

export const validateField = (value, rules, fieldName) => {
  const errors = []
  for (const rule of rules) {
    const validator = ValidationRule[rule.type]
    if (validator) {
      let pass
      if (rule.params === undefined) {
        pass = validator(value)
      } else {
        pass = validator(rule.params)(value)
      }
      if (!pass) {
        errors.push(`${fieldName} ${rule.message}`)
      }
    }
  }
  return errors
}

export const createValidator = (schema) => {
  return (data) => {
    const errors = []
    for (const field of Object.keys(schema)) {
      const config = schema[field] || {}
      const rules = config.rules || []
      const required = !!config.required
      const value = data ? data[field] : undefined

      if (value === null || value === undefined || value === '') {
        if (required) {
          errors.push(`${field} is required`)
        }
        continue
      }

      for (const rule of rules) {
        if (rule.type === 'required') continue
        const validator = ValidationRule[rule.type]
        if (!validator) continue
        let pass
        if (rule.params === undefined) {
          pass = validator(value)
        } else {
          pass = validator(rule.params)(value)
        }
        if (!pass) {
          errors.push(`${field} ${rule.message}`)
        }
      }
    }
    return { valid: errors.length === 0, errors }
  }
}

export default {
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
}

const { body, param, query, validationResult } = require('express-validator')
const { APIError } = require('./errorHandler')

/**
 * Handle validation results
 */
const handleValidation = (req, res, next) => {
  const errors = validationResult(req)

  if (!errors.isEmpty()) {
    const formattedErrors = errors.array().map(error => ({
      field: error.param,
      message: error.msg,
      value: error.value,
      location: error.location
    }))

    throw new APIError('Validation failed', 400, true, formattedErrors)
  }

  next()
}

/**
 * Common validation rules
 */
const validationRules = {
  // ID validation
  mongoId: param('id').isMongoId().withMessage('Invalid ID format'),

  // Email validation
  email: body('email')
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(),

  // Password validation
  password: body('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
    .withMessage(
      'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'
    ),

  // Name validation
  name: body('name')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters')
    .matches(/^[a-zA-Z\s]+$/)
    .withMessage('Name can only contain letters and spaces'),

  // Phone validation
  phone: body('phone')
    .optional()
    .isMobilePhone()
    .withMessage('Please provide a valid phone number'),

  // URL validation
  url: body('url').optional().isURL().withMessage('Please provide a valid URL'),

  // Date validation
  date: body('date')
    .optional()
    .isISO8601()
    .withMessage('Please provide a valid date in ISO 8601 format'),

  // Pagination validation
  page: query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),

  limit: query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100'),

  // Search validation
  search: query('search')
    .optional()
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Search query must be between 1 and 100 characters'),

  // Sort validation
  sort: query('sort')
    .optional()
    .isIn(['asc', 'desc'])
    .withMessage('Sort must be either "asc" or "desc"'),

  sortBy: query('sortBy')
    .optional()
    .isAlpha()
    .withMessage('Sort by field must contain only letters')
}

/**
 * Validation middleware factory
 */
const validate = rules => {
  return [...rules, handleValidation]
}

/**
 * Sanitization middleware
 */
const sanitize = {
  // Remove HTML tags
  stripTags: field => body(field).escape(),

  // Normalize email
  normalizeEmail: field => body(field).normalizeEmail(),

  // Trim whitespace
  trim: field => body(field).trim(),

  // Convert to lowercase
  toLowerCase: field => body(field).toLowerCase(),

  // Convert to uppercase
  toUpperCase: field => body(field).toUpperCase()
}

/**
 * Custom validators
 */
const customValidators = {
  // Check if value exists in array
  isInArray: array => value => {
    return array.includes(value)
  },

  // Check if date is in the future
  isFutureDate: value => {
    return new Date(value) > new Date()
  },

  // Check if date is in the past
  isPastDate: value => {
    return new Date(value) < new Date()
  },

  // Strong password validation
  isStrongPassword: value => {
    const strongPasswordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
    return strongPasswordRegex.test(value)
  }
}

module.exports = {
  validate,
  validationRules,
  handleValidation,
  sanitize,
  customValidators
}

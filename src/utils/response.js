/**
 * Standardized API response utilities
 */

/**
 * Send success response
 */
const sendSuccess = (res, data = null, message = 'Success', statusCode = 200) => {
    const response = {
      success: true,
      message,
      timestamp: new Date().toISOString()
    }
  
    if (data !== null) {
      response.data = data
    }
  
    return res.status(statusCode).json(response)
  }
  
  /**
   * Send error response
   */
  const sendError = (res, message = 'Internal Server Error', statusCode = 500, errors = null) => {
    const response = {
      success: false,
      message,
      timestamp: new Date().toISOString()
    }
  
    if (errors) {
      response.errors = errors
    }
  
    return res.status(statusCode).json(response)
  }
  
  /**
   * Send paginated response
   */
  const sendPaginatedResponse = (res, data, pagination, message = 'Success') => {
    return res.status(200).json({
      success: true,
      message,
      data,
      pagination,
      timestamp: new Date().toISOString()
    })
  }
  
  /**
   * Send created response
   */
  const sendCreated = (res, data, message = 'Resource created successfully') => {
    return sendSuccess(res, data, message, 201)
  }
  
  /**
   * Send no content response
   */
  const sendNoContent = (res, message = 'No content') => {
    return res.status(204).json({
      success: true,
      message,
      timestamp: new Date().toISOString()
    })
  }
  
  /**
   * Send unauthorized response
   */
  const sendUnauthorized = (res, message = 'Unauthorized access') => {
    return sendError(res, message, 401)
  }
  
  /**
   * Send forbidden response
   */
  const sendForbidden = (res, message = 'Access forbidden') => {
    return sendError(res, message, 403)
  }
  
  /**
   * Send not found response
   */
  const sendNotFound = (res, message = 'Resource not found') => {
    return sendError(res, message, 404)
  }
  
  /**
   * Send validation error response
   */
  const sendValidationError = (res, errors, message = 'Validation failed') => {
    return sendError(res, message, 400, errors)
  }
  
  /**
   * Send rate limit exceeded response
   */
  const sendRateLimitExceeded = (res, message = 'Rate limit exceeded') => {
    return sendError(res, message, 429)
  }
  
  /**
   * Send server error response
   */
  const sendServerError = (res, message = 'Internal server error') => {
    return sendError(res, message, 500)
  }
  
  module.exports = {
    sendSuccess,
    sendError,
    sendPaginatedResponse,
    sendCreated,
    sendNoContent,
    sendUnauthorized,
    sendForbidden,
    sendNotFound,
    sendValidationError,
    sendRateLimitExceeded,
    sendServerError
  }
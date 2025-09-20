const logger = require('../utils/logger')

/**
 * Request logging middleware
 */
const requestLogger = (req, res, next) => {
  const start = Date.now()
  
  // Log request
  logger.info('Incoming request', {
    method: req.method,
    url: req.url,
    ip: req.ip,
    userAgent: req.get('User-Agent'),
    contentType: req.get('Content-Type'),
    contentLength: req.get('Content-Length')
  })

  // Override res.end to log response
  const originalEnd = res.end
  res.end = function(chunk, encoding) {
    const duration = Date.now() - start
    
    logger.info('Request completed', {
      method: req.method,
      url: req.url,
      statusCode: res.statusCode,
      duration: `${duration}ms`,
      contentLength: res.get('Content-Length')
    })

    originalEnd.call(this, chunk, encoding)
  }

  next()
}

/**
 * API access logger
 */
const apiLogger = (req, res, next) => {
  logger.info('API Access', {
    method: req.method,
    endpoint: req.baseUrl + req.path,
    ip: req.ip,
    timestamp: new Date().toISOString(),
    params: req.params,
    query: req.query,
    body: req.method !== 'GET' ? req.body : undefined
  })

  next()
}

/**
 * Performance monitoring middleware
 */
const performanceLogger = (req, res, next) => {
  const start = process.hrtime.bigint()
  
  res.on('finish', () => {
    const end = process.hrtime.bigint()
    const duration = Number(end - start) / 1000000 // Convert to milliseconds
    
    if (duration > 1000) { // Log slow requests (> 1 second)
      logger.warn('Slow request detected', {
        method: req.method,
        url: req.url,
        duration: `${duration.toFixed(2)}ms`,
        statusCode: res.statusCode
      })
    }
  })

  next()
}

module.exports = {
  requestLogger,
  apiLogger,
  performanceLogger
}
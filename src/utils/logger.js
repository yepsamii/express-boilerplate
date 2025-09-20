const config = require('../config/config')

/**
 * Simple logger utility for production-ready logging
 * In a real application, you might want to use winston, bunyan, or pino
 */
class Logger {
  constructor() {
    this.logLevel = config.logLevel
    this.levels = {
      error: 0,
      warn: 1,
      info: 2,
      debug: 3
    }
  }

  /**
   * Check if log level should be logged
   */
  shouldLog(level) {
    return this.levels[level] <= this.levels[this.logLevel]
  }

  /**
   * Format log message
   */
  formatMessage(level, message, meta = {}) {
    const timestamp = new Date().toISOString()
    const logEntry = {
      timestamp,
      level: level.toUpperCase(),
      message,
      environment: config.nodeEnv,
      ...meta
    }

    return JSON.stringify(logEntry, null, config.nodeEnv === 'development' ? 2 : 0)
  }

  /**
   * Log error messages
   */
  error(message, meta = {}) {
    if (this.shouldLog('error')) {
      console.error(this.formatMessage('error', message, meta))
    }
  }

  /**
   * Log warning messages
   */
  warn(message, meta = {}) {
    if (this.shouldLog('warn')) {
      console.warn(this.formatMessage('warn', message, meta))
    }
  }

  /**
   * Log info messages
   */
  info(message, meta = {}) {
    if (this.shouldLog('info')) {
      console.log(this.formatMessage('info', message, meta))
    }
  }

  /**
   * Log debug messages
   */
  debug(message, meta = {}) {
    if (this.shouldLog('debug')) {
      console.log(this.formatMessage('debug', message, meta))
    }
  }

  /**
   * Log HTTP requests
   */
  http(req, res, duration) {
    const logData = {
      method: req.method,
      url: req.url,
      statusCode: res.statusCode,
      duration: `${duration}ms`,
      ip: req.ip,
      userAgent: req.get('User-Agent')
    }

    if (res.statusCode >= 400) {
      this.error('HTTP Error', logData)
    } else {
      this.info('HTTP Request', logData)
    }
  }

  /**
   * Log database operations
   */
  database(operation, collection, meta = {}) {
    this.info(`Database ${operation}`, {
      operation,
      collection,
      ...meta
    })
  }

  /**
   * Log authentication events
   */
  auth(event, userId, meta = {}) {
    this.info(`Auth ${event}`, {
      event,
      userId,
      ...meta
    })
  }

  /**
   * Log security events
   */
  security(event, details = {}) {
    this.warn(`Security Event: ${event}`, details)
  }

  /**
   * Log performance metrics
   */
  performance(metric, value, unit = 'ms') {
    this.info(`Performance: ${metric}`, {
      metric,
      value,
      unit
    })
  }
}

// Create singleton instance
const logger = new Logger()

module.exports = logger
const express = require('express')
const router = express.Router()
const os = require('os')
const config = require('../config/config')

/**
 * Basic health check endpoint
 * GET /health
 */
router.get('/', (req, res) => {
  const healthCheck = {
    uptime: process.uptime(),
    message: 'OK',
    timestamp: new Date().toISOString(),
    environment: config.nodeEnv,
    version: '1.0.0'
  }

  res.status(200).json(healthCheck)
})

/**
 * Detailed health check endpoint
 * GET /health/detailed
 */
router.get('/detailed', (req, res) => {
  const healthCheck = {
    status: 'OK',
    timestamp: new Date().toISOString(),
    environment: config.nodeEnv,
    version: '1.0.0',
    uptime: {
      process: process.uptime(),
      system: os.uptime()
    },
    memory: {
      used: process.memoryUsage(),
      free: os.freemem(),
      total: os.totalmem()
    },
    cpu: {
      usage: process.cpuUsage(),
      loadAverage: os.loadavg(),
      cores: os.cpus().length
    },
    system: {
      platform: os.platform(),
      arch: os.arch(),
      hostname: os.hostname(),
      nodeVersion: process.version
    }
  }

  res.status(200).json(healthCheck)
})

/**
 * Readiness probe endpoint
 * GET /health/ready
 */
router.get('/ready', async (req, res) => {
  try {
    // Add your readiness checks here
    // Example: check database connection, external services, etc.
    
    const checks = {
      database: 'connected', // Replace with actual database check
      redis: 'connected',    // Replace with actual Redis check
      // Add more service checks as needed
    }

    const allReady = Object.values(checks).every(status => status === 'connected')

    if (allReady) {
      res.status(200).json({
        status: 'ready',
        timestamp: new Date().toISOString(),
        checks
      })
    } else {
      res.status(503).json({
        status: 'not ready',
        timestamp: new Date().toISOString(),
        checks
      })
    }
  } catch (error) {
    res.status(503).json({
      status: 'error',
      timestamp: new Date().toISOString(),
      error: error.message
    })
  }
})

/**
 * Liveness probe endpoint
 * GET /health/live
 */
router.get('/live', (req, res) => {
  // Simple liveness check - if the server can respond, it's alive
  res.status(200).json({
    status: 'alive',
    timestamp: new Date().toISOString(),
    pid: process.pid,
    uptime: process.uptime()
  })
})

module.exports = router
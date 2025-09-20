const express = require('express')
const router = express.Router()
const { apiLogger, performanceLogger } = require('../middleware/logging')

// Apply API-specific middleware
router.use(apiLogger)
router.use(performanceLogger)

// Import route modules
const userRoutes = require('./users')
// const authRoutes = require('./auth')
// const adminRoutes = require('./admin')

/**
 * API Status endpoint
 * GET /api/status
 */
router.get('/status', (req, res) => {
  res.json({
    success: true,
    message: 'API is running',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    endpoints: {
      users: '/api/users',
      // auth: '/api/auth',
      // admin: '/api/admin'
    }
  })
})

/**
 * API Information endpoint
 * GET /api/info
 */
router.get('/info', (req, res) => {
  res.json({
    success: true,
    data: {
      name: 'Express.js Boilerplate API',
      version: '1.0.0',
      description: 'A production-ready Express.js API boilerplate',
      author: 'Your Name',
      documentation: 'https://api-docs.yourapp.com',
      support: 'support@yourapp.com',
      license: 'MIT',
      features: [
        'Authentication & Authorization',
        'Request Validation',
        'Error Handling',
        'Rate Limiting',
        'Logging',
        'Security Headers',
        'CORS Support',
        'Compression',
        'Health Checks'
      ]
    }
  })
})

// Mount route modules
router.use('/users', userRoutes)
// router.use('/auth', authRoutes)
// router.use('/admin', adminRoutes)

module.exports = router
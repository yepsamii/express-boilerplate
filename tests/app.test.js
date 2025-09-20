const request = require('supertest')
const app = require('../src/app')

describe('Express App', () => {
  describe('GET /', () => {
    it('should return welcome message', async () => {
      const response = await request(app)
        .get('/')
        .expect(200)

      expect(response.body).toHaveProperty('message')
      expect(response.body.message).toBe('Welcome to Express.js Boilerplate API')
      expect(response.body).toHaveProperty('version')
      expect(response.body).toHaveProperty('environment')
      expect(response.body).toHaveProperty('timestamp')
    })
  })

  describe('Health Endpoints', () => {
    it('should return health status', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200)

      expect(response.body).toHaveProperty('uptime')
      expect(response.body).toHaveProperty('message', 'OK')
      expect(response.body).toHaveProperty('timestamp')
    })

    it('should return detailed health status', async () => {
      const response = await request(app)
        .get('/health/detailed')
        .expect(200)

      expect(response.body).toHaveProperty('status', 'OK')
      expect(response.body).toHaveProperty('uptime')
      expect(response.body).toHaveProperty('memory')
      expect(response.body).toHaveProperty('cpu')
      expect(response.body).toHaveProperty('system')
    })

    it('should return liveness status', async () => {
      const response = await request(app)
        .get('/health/live')
        .expect(200)

      expect(response.body).toHaveProperty('status', 'alive')
      expect(response.body).toHaveProperty('pid')
    })
  })

  describe('API Endpoints', () => {
    it('should return API status', async () => {
      const response = await request(app)
        .get('/api/status')
        .expect(200)

      expect(response.body).toHaveProperty('success', true)
      expect(response.body).toHaveProperty('message', 'API is running')
      expect(response.body).toHaveProperty('version')
      expect(response.body).toHaveProperty('endpoints')
    })

    it('should return API information', async () => {
      const response = await request(app)
        .get('/api/info')
        .expect(200)

      expect(response.body).toHaveProperty('success', true)
      expect(response.body).toHaveProperty('data')
      expect(response.body.data).toHaveProperty('name')
      expect(response.body.data).toHaveProperty('features')
      expect(Array.isArray(response.body.data.features)).toBe(true)
    })
  })

  describe('Error Handling', () => {
    it('should return 404 for non-existent routes', async () => {
      const response = await request(app)
        .get('/non-existent-route')
        .expect(404)

      expect(response.body).toHaveProperty('success', false)
      expect(response.body).toHaveProperty('error')
      expect(response.body.error).toHaveProperty('message')
    })
  })

  describe('Security Headers', () => {
    it('should include security headers', async () => {
      const response = await request(app)
        .get('/')
        .expect(200)

      expect(response.headers).toHaveProperty('x-frame-options')
      expect(response.headers).toHaveProperty('x-content-type-options')
    })
  })

  describe('CORS', () => {
    it('should handle CORS preflight requests', async () => {
      const response = await request(app)
        .options('/')
        .set('Origin', 'http://localhost:3000')
        .set('Access-Control-Request-Method', 'GET')
        .expect(204)

      expect(response.headers).toHaveProperty('access-control-allow-origin')
    })
  })
})
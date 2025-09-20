const request = require('supertest')
const app = require('../src/app')

describe('User Endpoints', () => {
  describe('GET /api/users', () => {
    it('should return list of users', async () => {
      const response = await request(app)
        .get('/api/users')
        .expect(200)

      expect(response.body).toHaveProperty('success', true)
      expect(response.body).toHaveProperty('data')
      expect(response.body).toHaveProperty('pagination')
      expect(Array.isArray(response.body.data)).toBe(true)
    })

    it('should handle pagination parameters', async () => {
      const response = await request(app)
        .get('/api/users?page=1&limit=1')
        .expect(200)

      expect(response.body.pagination).toHaveProperty('currentPage', 1)
      expect(response.body.pagination).toHaveProperty('limit', 1)
      expect(response.body.data.length).toBeLessThanOrEqual(1)
    })

    it('should handle search parameters', async () => {
      const response = await request(app)
        .get('/api/users?search=john')
        .expect(200)

      expect(response.body).toHaveProperty('success', true)
      expect(response.body).toHaveProperty('meta')
      expect(response.body.meta).toHaveProperty('search', 'john')
    })

    it('should validate page parameter', async () => {
      const response = await request(app)
        .get('/api/users?page=invalid')
        .expect(400)

      expect(response.body).toHaveProperty('success', false)
      expect(response.body).toHaveProperty('error')
    })
  })

  describe('GET /api/users/:id', () => {
    it('should return user by ID', async () => {
      const response = await request(app)
        .get('/api/users/1')
        .expect(200)

      expect(response.body).toHaveProperty('success', true)
      expect(response.body).toHaveProperty('data')
      expect(response.body.data).toHaveProperty('id', '1')
      expect(response.body.data).toHaveProperty('name')
      expect(response.body.data).toHaveProperty('email')
    })

    it('should return 404 for non-existent user', async () => {
      const response = await request(app)
        .get('/api/users/999')
        .expect(404)

      expect(response.body).toHaveProperty('success', false)
      expect(response.body.error).toHaveProperty('message', 'User not found')
    })
  })

  describe('POST /api/users', () => {
    const validUser = {
      name: 'Test User',
      email: 'test@example.com',
      phone: '+1234567890'
    }

    it('should create a new user with valid data', async () => {
      const response = await request(app)
        .post('/api/users')
        .send(validUser)
        .expect(201)

      expect(response.body).toHaveProperty('success', true)
      expect(response.body).toHaveProperty('data')
      expect(response.body.data).toHaveProperty('name', validUser.name)
      expect(response.body.data).toHaveProperty('email', validUser.email)
      expect(response.body.data).toHaveProperty('id')
    })

    it('should reject user with invalid email', async () => {
      const invalidUser = {
        ...validUser,
        email: 'invalid-email'
      }

      const response = await request(app)
        .post('/api/users')
        .send(invalidUser)
        .expect(400)

      expect(response.body).toHaveProperty('success', false)
      expect(response.body.error).toHaveProperty('message', 'Validation failed')
    })

    it('should reject user with missing required fields', async () => {
      const incompleteUser = {
        name: 'Test User'
        // missing email and password
      }

      const response = await request(app)
        .post('/api/users')
        .send(incompleteUser)
        .expect(400)

      expect(response.body).toHaveProperty('success', false)
    })

    it('should reject duplicate email', async () => {
      const duplicateUser = {
        name: 'Another User',
        email: 'john@example.com', // existing email
        password: 'Password123!',
        phone: '+1111111111'
      }

      const response = await request(app)
        .post('/api/users')
        .send(duplicateUser)
        .expect(400)

      expect(response.body).toHaveProperty('success', false)
      expect(response.body.error).toHaveProperty('message', 'Email already exists')
    })
  })

  describe('PUT /api/users/:id', () => {
    it('should update existing user', async () => {
      const updatedData = {
        name: 'Updated Name',
        email: 'updated@example.com',
        phone: '+9876543210'
      }

      const response = await request(app)
        .put('/api/users/1')
        .send(updatedData)
        .expect(200)

      expect(response.body).toHaveProperty('success', true)
      expect(response.body.data).toHaveProperty('name', updatedData.name)
      expect(response.body.data).toHaveProperty('email', updatedData.email)
    })

    it('should return 404 for non-existent user', async () => {
      const response = await request(app)
        .put('/api/users/999')
        .send({ name: 'Updated Name' })
        .expect(404)

      expect(response.body).toHaveProperty('success', false)
    })
  })

  describe('DELETE /api/users/:id', () => {
    it('should delete existing user', async () => {
      const response = await request(app)
        .delete('/api/users/2')
        .expect(200)

      expect(response.body).toHaveProperty('success', true)
      expect(response.body).toHaveProperty('message', 'User deleted successfully')
    })

    it('should return 404 for non-existent user', async () => {
      const response = await request(app)
        .delete('/api/users/999')
        .expect(404)

      expect(response.body).toHaveProperty('success', false)
    })
  })

  describe('GET /api/users/:id/profile', () => {
    it('should return user profile', async () => {
      const response = await request(app)
        .get('/api/users/1/profile')
        .expect(200)

      expect(response.body).toHaveProperty('success', true)
      expect(response.body.data).toHaveProperty('memberSince')
      expect(response.body.data).not.toHaveProperty('password')
    })
  })
})
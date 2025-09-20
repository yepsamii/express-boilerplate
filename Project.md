# Complete Project Folder Structure

## Directory Structure

```
express-boilerplate/
├── src/
│   ├── config/
│   │   ├── config.js
│   │   └── database.js          # Database configuration (placeholder)
│   ├── controllers/
│   │   ├── userController.js
│   │   ├── authController.js    # Authentication controller (placeholder)
│   │   └── index.js             # Controller exports (placeholder)
│   ├── middleware/
│   │   ├── auth.js              # Authentication middleware (placeholder)
│   │   ├── errorHandler.js
│   │   ├── logging.js
│   │   ├── rateLimit.js         # Custom rate limiting (placeholder)
│   │   └── validation.js
│   ├── models/
│   │   ├── User.js              # User model (placeholder)
│   │   └── index.js             # Model exports (placeholder)
│   ├── routes/
│   │   ├── api.js
│   │   ├── auth.js              # Authentication routes (placeholder)
│   │   ├── health.js
│   │   └── users.js
│   ├── services/
│   │   ├── userService.js       # User business logic (placeholder)
│   │   ├── emailService.js      # Email service (placeholder)
│   │   └── index.js             # Service exports (placeholder)
│   ├── utils/
│   │   ├── constants.js         # Application constants (placeholder)
│   │   ├── helpers.js           # Helper functions (placeholder)
│   │   ├── logger.js
│   │   └── response.js
│   └── app.js
├── tests/
│   ├── fixtures/
│   │   └── users.json           # Test data fixtures (placeholder)
│   ├── helpers/
│   │   └── testHelpers.js       # Test helper functions (placeholder)
│   ├── integration/
│   │   └── api.test.js          # Integration tests (placeholder)
│   ├── unit/
│   │   ├── controllers/
│   │   │   └── userController.test.js  # Unit tests (placeholder)
│   │   └── utils/
│   │       └── logger.test.js   # Logger unit tests (placeholder)
│   ├── app.test.js
│   └── users.test.js
├── docs/
│   ├── api.md                   # API documentation (placeholder)
│   └── deployment.md            # Deployment guide (placeholder)
├── scripts/
│   ├── setup.js                 # Setup script (placeholder)
│   └── seed.js                  # Database seeding (placeholder)
├── public/                      # Static files (placeholder)
│   └── index.html               # Default page (placeholder)
├── uploads/                     # File uploads directory (placeholder)
├── logs/                        # Log files directory (placeholder)
├── .env.example
├── .env                         # Environment variables (not in repo)
├── .gitignore
├── .eslintrc.js
├── .prettierrc
├── .prettierignore
├── nodemon.json
├── jest.config.js               # Jest configuration (placeholder)
├── docker-compose.yml           # Docker compose (placeholder)
├── Dockerfile                   # Docker configuration (placeholder)
├── package.json
├── package-lock.json
├── LICENSE                      # License file (placeholder)
└── README.md
```

## Placeholder Files Content

### src/models/User.js
```javascript
// User model placeholder
// In a real application, this would define your User schema
// Example with Mongoose:

/*
const mongoose = require('mongoose')
const bcrypt = require('bcrypt')

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true,
    minlength: 8
  },
  phone: {
    type: String,
    required: false
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
})

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next()
  this.password = await bcrypt.hash(this.password, 12)
  next()
})

// Compare password method
userSchema.methods.comparePassword = async function(password) {
  return bcrypt.compare(password, this.password)
}

module.exports = mongoose.model('User', userSchema)
*/

module.exports = {}
```

### src/services/userService.js
```javascript
// User service placeholder
// Business logic layer for user operations

const userService = {
  // async createUser(userData) {
  //   // Business logic for creating users
  //   // Validation, data transformation, etc.
  // },

  // async getUserById(id) {
  //   // Business logic for fetching user by ID
  // },

  // async updateUser(id, userData) {
  //   // Business logic for updating users
  // },

  // async deleteUser(id) {
  //   // Business logic for deleting users
  // }
}

module.exports = userService
```

### src/utils/constants.js
```javascript
// Application constants

const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500
}

const USER_ROLES = {
  USER: 'user',
  ADMIN: 'admin',
  MODERATOR: 'moderator'
}

const VALIDATION_MESSAGES = {
  REQUIRED: 'This field is required',
  INVALID_EMAIL: 'Please provide a valid email address',
  INVALID_PASSWORD: 'Password must be at least 8 characters long',
  USER_NOT_FOUND: 'User not found',
  EMAIL_EXISTS: 'Email already exists'
}

module.exports = {
  HTTP_STATUS,
  USER_ROLES,
  VALIDATION_MESSAGES
}
```

### src/utils/helpers.js
```javascript
// Helper utility functions

const crypto = require('crypto')

const helpers = {
  /**
   * Generate random string
   */
  generateRandomString: (length = 32) => {
    return crypto.randomBytes(length).toString('hex')
  },

  /**
   * Sleep function for delays
   */
  sleep: (ms) => {
    return new Promise(resolve => setTimeout(resolve, ms))
  },

  /**
   * Capitalize first letter
   */
  capitalize: (str) => {
    if (!str) return ''
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
  },

  /**
   * Remove sensitive data from object
   */
  sanitizeUser: (user) => {
    const { password, ...sanitizedUser } = user
    return sanitizedUser
  },

  /**
   * Validate email format
   */
  isValidEmail: (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  },

  /**
   * Generate pagination metadata
   */
  getPaginationMeta: (page, limit, totalCount) => {
    const totalPages = Math.ceil(totalCount / limit)
    return {
      currentPage: parseInt(page),
      totalPages,
      totalCount,
      limit: parseInt(limit),
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1
    }
  }
}

module.exports = helpers
```

### docs/api.md
```markdown
# API Documentation

## Base URL
```
http://localhost:3000/api
```

## Authentication
Most endpoints require authentication via JWT token in the Authorization header:
```
Authorization: Bearer <jwt_token>
```

## Endpoints

### Health Checks
- `GET /health` - Basic health check
- `GET /health/detailed` - Detailed health information

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

For detailed request/response examples, see the main README.md
```

This completes the comprehensive Express.js boilerplate! The structure includes all the essential components for a production-ready application with proper organization, security, testing, and documentation.
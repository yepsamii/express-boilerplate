# Express.js Boilerplate

A production-ready Express.js boilerplate with best practices, comprehensive middleware, and a well-organized project structure.

## 🚀 Features

- **Express.js** - Fast, unopinionated web framework
- **Security** - Helmet, CORS, rate limiting
- **Validation** - Request validation with express-validator
- **Error Handling** - Centralized error handling with custom error classes
- **Logging** - Structured logging with custom logger
- **Testing** - Jest and Supertest for comprehensive testing
- **Code Quality** - ESLint and Prettier for consistent code style
- **Development** - Hot reload with nodemon
- **Environment Configuration** - Flexible config management
- **Health Checks** - Multiple health check endpoints
- **Compression** - Response compression for better performance

## 📁 Project Structure

```
express-boilerplate/
├── src/
│   ├── config/
│   │   └── config.js          # Application configuration
│   ├── controllers/
│   │   └── userController.js  # Business logic controllers
│   ├── middleware/
│   │   ├── errorHandler.js    # Error handling middleware
│   │   ├── logging.js         # Request logging middleware
│   │   └── validation.js      # Validation middleware
│   ├── routes/
│   │   ├── api.js            # API routes
│   │   ├── health.js         # Health check routes
│   │   └── users.js          # User routes
│   ├── utils/
│   │   ├── logger.js         # Custom logger utility
│   │   └── response.js       # Response formatting utilities
│   └── app.js                # Application entry point
├── tests/
│   ├── app.test.js           # Application tests
│   └── users.test.js         # User endpoint tests
├── .env.example              # Environment variables template
├── .gitignore               # Git ignore rules
├── .eslintrc.js            # ESLint configuration
├── .prettierrc             # Prettier configuration
├── nodemon.json            # Nodemon configuration
├── package.json            # Dependencies and scripts
└── README.md              # Project documentation
```

## 🛠️ Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd express-boilerplate
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` file with your configuration values.

4. **Start the development server:**
   ```bash
   npm run dev
   ```

## 📝 Available Scripts

| Script | Description |
|--------|-------------|
| `npm start` | Start production server |
| `npm run dev` | Start development server with hot reload |
| `npm test` | Run test suite |
| `npm run test:watch` | Run tests in watch mode |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Run ESLint with auto-fix |
| `npm run format` | Format code with Prettier |
| `npm run format:check` | Check code formatting |

## 🔧 Configuration

The application uses environment variables for configuration. Copy `.env.example` to `.env` and update the values:

### Required Environment Variables

- `NODE_ENV` - Environment (development/production/test)
- `PORT` - Server port (default: 3000)
- `JWT_SECRET` - JWT signing secret (required in production)
- `DATABASE_URL` - Database connection string

### Optional Environment Variables

- `CORS_ORIGINS` - Comma-separated list of allowed origins
- `RATE_LIMIT_WINDOW` - Rate limiting window in milliseconds
- `RATE_LIMIT_MAX` - Maximum requests per window
- `LOG_LEVEL` - Logging level (error/warn/info/debug)

## 🛡️ Security Features

- **Helmet** - Sets various HTTP headers for security
- **CORS** - Configurable cross-origin resource sharing
- **Rate Limiting** - Prevents abuse with configurable limits
- **Input Validation** - Request validation with express-validator
- **Security Headers** - Content Security Policy and other security headers

## 📊 API Endpoints

### Health Checks
- `GET /health` - Basic health check
- `GET /health/detailed` - Detailed system information
- `GET /health/ready` - Readiness probe
- `GET /health/live` - Liveness probe

### API Routes
- `GET /api/status` - API status
- `GET /api/info` - API information

### User Management
- `GET /api/users` - Get all users (with pagination)
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user
- `GET /api/users/:id/profile` - Get user profile

## 🧪 Testing

The project includes comprehensive test coverage:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm test -- --coverage
```

### Test Structure
- `tests/app.test.js` - Application-level tests
- `tests/users.test.js` - User endpoint tests

## 📋 API Response Format

### Success Response
```json
{
  "success": true,
  "message": "Success message",
  "data": {}, 
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "message": "Error message"
  },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Paginated Response
```json
{
  "success": true,
  "data": [],
  "pagination": {
    "currentPage": 1,
    "totalPages": 10,
    "totalUsers": 100,
    "limit": 10,
    "hasNextPage": true,
    "hasPrevPage": false
  }
}
```

## 🚀 Deployment

### Environment Setup

1. **Production Environment Variables:**
   ```bash
   NODE_ENV=production
   PORT=3000
   JWT_SECRET=your-secure-jwt-secret
   DATABASE_URL=your-production-database-url
   ```

2. **Build and Start:**
   ```bash
   npm install --only=production
   npm start
   ```

### Docker Support

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --only=production

COPY src/ ./src/

EXPOSE 3000

USER node

CMD ["npm", "start"]
```

### Process Management

For production deployment, consider using PM2:

```bash
npm install -g pm2
pm2 start src/app.js --name "express-api"
pm2 startup
pm2 save
```

## 🔍 Monitoring and Logging

### Health Checks
The application provides multiple health check endpoints for monitoring:
- `/health` - Basic health status
- `/health/detailed` - System metrics
- `/health/ready` - Readiness for traffic
- `/health/live` - Application liveness

### Logging
Structured JSON logging with different log levels:
- `error` - Error messages and stack traces
- `warn` - Warning messages
- `info` - General application flow
- `debug` - Detailed debug information

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Express.js team for the excellent framework
- Node.js community for the ecosystem
- Contributors to all the open-source packages used

---

**Happy coding! 🎉**
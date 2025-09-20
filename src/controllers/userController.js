const { APIError } = require('../middleware/errorHandler')
const logger = require('../utils/logger')

// Mock data for demonstration (replace with actual database operations)
let users = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1234567890',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    phone: '+1987654321',
    createdAt: new Date('2024-01-02'),
    updatedAt: new Date('2024-01-02')
  }
]

/**
 * Get all users with pagination and filtering
 */
const getUsers = async (req, res) => {
  const { 
    page = 1, 
    limit = 10, 
    search = '', 
    sort = 'asc', 
    sortBy = 'name' 
  } = req.query

  let filteredUsers = [...users]

  // Apply search filter
  if (search) {
    filteredUsers = filteredUsers.filter(user =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
    )
  }

  // Apply sorting
  filteredUsers.sort((a, b) => {
    const aValue = a[sortBy] || ''
    const bValue = b[sortBy] || ''
    
    if (sort === 'desc') {
      return bValue.toString().localeCompare(aValue.toString())
    }
    return aValue.toString().localeCompare(bValue.toString())
  })

  // Apply pagination
  const startIndex = (page - 1) * limit
  const endIndex = startIndex + parseInt(limit)
  const paginatedUsers = filteredUsers.slice(startIndex, endIndex)

  // Calculate pagination info
  const totalUsers = filteredUsers.length
  const totalPages = Math.ceil(totalUsers / limit)
  const hasNextPage = endIndex < totalUsers
  const hasPrevPage = startIndex > 0

  logger.info(`Retrieved ${paginatedUsers.length} users`, {
    page,
    limit,
    search,
    totalUsers
  })

  res.json({
    success: true,
    data: paginatedUsers,
    pagination: {
      currentPage: parseInt(page),
      totalPages,
      totalUsers,
      limit: parseInt(limit),
      hasNextPage,
      hasPrevPage
    },
    meta: {
      search,
      sort,
      sortBy
    }
  })
}

/**
 * Get user by ID
 */
const getUserById = async (req, res) => {
  const { id } = req.params

  const user = users.find(u => u.id === id)

  if (!user) {
    throw new APIError('User not found', 404)
  }

  logger.info(`Retrieved user ${id}`)

  res.json({
    success: true,
    data: user
  })
}

/**
 * Create a new user
 */
const createUser = async (req, res) => {
  const { name, email, phone } = req.body

  // Check if email already exists
  const existingUser = users.find(u => u.email === email)
  if (existingUser) {
    throw new APIError('Email already exists', 400)
  }

  // Create new user
  const newUser = {
    id: (users.length + 1).toString(),
    name,
    email,
    phone,
    createdAt: new Date(),
    updatedAt: new Date()
  }

  users.push(newUser)

  logger.info(`Created new user: ${email}`)

  res.status(201).json({
    success: true,
    data: newUser,
    message: 'User created successfully'
  })
}

/**
 * Update user by ID
 */
const updateUser = async (req, res) => {
  const { id } = req.params
  const { name, email, phone } = req.body

  const userIndex = users.findIndex(u => u.id === id)

  if (userIndex === -1) {
    throw new APIError('User not found', 404)
  }

  // Check if email already exists (excluding current user)
  const existingUser = users.find(u => u.email === email && u.id !== id)
  if (existingUser) {
    throw new APIError('Email already exists', 400)
  }

  // Update user
  users[userIndex] = {
    ...users[userIndex],
    name: name || users[userIndex].name,
    email: email || users[userIndex].email,
    phone: phone || users[userIndex].phone,
    updatedAt: new Date()
  }

  logger.info(`Updated user ${id}`)

  res.json({
    success: true,
    data: users[userIndex],
    message: 'User updated successfully'
  })
}

/**
 * Delete user by ID
 */
const deleteUser = async (req, res) => {
  const { id } = req.params

  const userIndex = users.findIndex(u => u.id === id)

  if (userIndex === -1) {
    throw new APIError('User not found', 404)
  }

  const deletedUser = users.splice(userIndex, 1)[0]

  logger.info(`Deleted user ${id}`)

  res.json({
    success: true,
    data: deletedUser,
    message: 'User deleted successfully'
  })
}

/**
 * Get user profile
 */
const getUserProfile = async (req, res) => {
  const { id } = req.params

  const user = users.find(u => u.id === id)

  if (!user) {
    throw new APIError('User not found', 404)
  }

  // Return profile without sensitive information
  const profile = {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    memberSince: user.createdAt,
    lastUpdated: user.updatedAt
  }

  logger.info(`Retrieved profile for user ${id}`)

  res.json({
    success: true,
    data: profile
  })
}

module.exports = {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  getUserProfile
}
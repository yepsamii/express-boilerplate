const express = require('express')
const router = express.Router()
const { validate, validationRules } = require('../middleware/validation')
const { asyncHandler } = require('../middleware/errorHandler')
const userController = require('../controllers/userController')

/**
 * @route   GET /api/users
 * @desc    Get all users with pagination
 * @access  Public (should be protected in real app)
 */
router.get('/', 
  validate([
    validationRules.page,
    validationRules.limit,
    validationRules.search,
    validationRules.sort,
    validationRules.sortBy
  ]),
  asyncHandler(userController.getUsers)
)

/**
 * @route   GET /api/users/:id
 * @desc    Get user by ID
 * @access  Public (should be protected in real app)
 */
router.get('/:id',
  validate([validationRules.mongoId]),
  asyncHandler(userController.getUserById)
)

/**
 * @route   POST /api/users
 * @desc    Create a new user
 * @access  Public (should be protected in real app)
 */
router.post('/',
  validate([
    validationRules.name,
    validationRules.email,
    validationRules.password,
    validationRules.phone
  ]),
  asyncHandler(userController.createUser)
)

/**
 * @route   PUT /api/users/:id
 * @desc    Update user by ID
 * @access  Private (user should only update their own profile)
 */
router.put('/:id',
  validate([
    validationRules.mongoId,
    validationRules.name,
    validationRules.email,
    validationRules.phone
  ]),
  asyncHandler(userController.updateUser)
)

/**
 * @route   DELETE /api/users/:id
 * @desc    Delete user by ID
 * @access  Private (admin only or user deleting their own account)
 */
router.delete('/:id',
  validate([validationRules.mongoId]),
  asyncHandler(userController.deleteUser)
)

/**
 * @route   GET /api/users/:id/profile
 * @desc    Get user profile
 * @access  Private
 */
router.get('/:id/profile',
  validate([validationRules.mongoId]),
  asyncHandler(userController.getUserProfile)
)

module.exports = router
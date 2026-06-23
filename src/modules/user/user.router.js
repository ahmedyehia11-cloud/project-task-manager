import { Router } from 'express'
import { getProfile, getAllUsers } from './controller/user.js'
import authMiddleware from '../../../middlewares/auth.middleware.js'

const router = Router()

// All routes require authentication
router.use(authMiddleware)

// GET /users/profile
router.get('/profile', getProfile)

// GET /users
router.get('/', getAllUsers)

export default router

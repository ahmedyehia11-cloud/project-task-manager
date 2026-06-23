import { Router } from 'express'
import { register, login } from './controller/auth.js'
import { validate, registerSchema, loginSchema } from '../../../middlewares/validate.middleware.js'

const router = Router()

// POST /auth/register
router.post('/register', validate(registerSchema), register)

// POST /auth/login
router.post('/login', validate(loginSchema), login)

export default router

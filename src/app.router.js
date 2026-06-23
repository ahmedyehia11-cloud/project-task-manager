import { Router } from 'express'
import authRouter from './modules/auth/auth.router.js'
import userRouter from './modules/user/user.router.js'
import productRouter from './modules/product/product.router.js'

const router = Router()

router.use('/auth', authRouter)
router.use('/users', userRouter)
router.use('/projects', productRouter)

export default router

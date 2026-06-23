import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import User from '../../DB/model/user.model.js'

// POST /auth/register
export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body

        const existing = await User.findOne({ email })
        if (existing) {
            return res.status(409).json({ message: 'Email already in use.' })
        }

        const user = await User.create({ name, email, password })

        res.status(201).json({
            message: 'User registered successfully.',
            user: { id: user._id, name: user.name, email: user.email }
        })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// POST /auth/login
export const login = async (req, res) => {
    try {
        const { email, password } = req.body

        const user = await User.findOne({ email })
        if (!user) {
            return res.status(401).json({ message: 'Invalid email or password.' })
        }

        const match = await bcrypt.compare(password, user.password)
        if (!match) {
            return res.status(401).json({ message: 'Invalid email or password.' })
        }

        const token = jwt.sign(
            { id: user._id, email: user.email, name: user.name },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
        )

        res.status(200).json({
            message: 'Login successful.',
            token,
            user: { id: user._id, name: user.name, email: user.email }
        })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

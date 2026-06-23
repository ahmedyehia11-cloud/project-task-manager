import User from '../../../DB/model/user.model.js'

// GET /users/profile
export const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password')
        if (!user) {
            return res.status(404).json({ message: 'User not found.' })
        }
        res.status(200).json({ message: 'done', data: user })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// GET /users  (admin - get all users)
export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password')
        res.status(200).json({ message: 'done', data: users })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

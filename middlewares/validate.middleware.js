import Joi from 'joi'

export const registerSchema = Joi.object({
    name: Joi.string().min(2).max(50).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required()
})

export const loginSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
})

export const projectSchema = Joi.object({
    title: Joi.string().min(2).max(100).required(),
    description: Joi.string().max(500).optional().allow(''),
    status: Joi.string().valid('active', 'completed', 'archived').optional()
})

export const taskSchema = Joi.object({
    title: Joi.string().min(2).max(100).required(),
    description: Joi.string().max(500).optional().allow(''),
    status: Joi.string().valid('pending', 'in_progress', 'done').optional(),
    priority: Joi.string().valid('low', 'medium', 'high').optional(),
    dueDate: Joi.date().optional().allow(null)
})

export const validate = (schema) => (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false })
    if (error) {
        const messages = error.details.map(d => d.message)
        return res.status(400).json({ message: 'Validation error', errors: messages })
    }
    next()
}

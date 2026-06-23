import mongoose from 'mongoose'

const projectSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Title is required'],
            trim: true,
            minlength: 2,
            maxlength: 100
        },
        description: {
            type: String,
            trim: true,
            maxlength: 500,
            default: ''
        },
        status: {
            type: String,
            enum: ['active', 'completed', 'archived'],
            default: 'active'
        },
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        }
    },
    { timestamps: true }
)

const Project = mongoose.model('Project', projectSchema)
export default Project

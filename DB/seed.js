import 'dotenv/config'
import mongoose from 'mongoose'
import User from './model/user.model.js'
import Project from './model/project.model.js'
import Task from './model/task.model.js'

const seed = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log('Connected to MongoDB...')

        // Clear existing data
        await User.deleteMany()
        await Project.deleteMany()
        await Task.deleteMany()
        console.log('Cleared existing data.')

        // Create users
        const user1 = await User.create({ name: 'Ahmed Yehia', email: 'ahmed@example.com', password: 'password123' })
        const user2 = await User.create({ name: 'Sara Ali', email: 'sara@example.com', password: 'password123' })
        console.log('Users created.')

        // Create projects
        const project1 = await Project.create({ title: 'E-Commerce App', description: 'Build a full e-commerce platform', status: 'active', userId: user1._id })
        const project2 = await Project.create({ title: 'Portfolio Website', description: 'Personal portfolio site', status: 'active', userId: user1._id })
        const project3 = await Project.create({ title: 'Mobile App', description: 'Cross-platform mobile app', status: 'active', userId: user2._id })
        console.log('Projects created.')

        // Create tasks
        await Task.insertMany([
            { title: 'Setup database', description: 'Configure MongoDB', status: 'done', priority: 'high', dueDate: '2025-01-10', projectId: project1._id },
            { title: 'Build auth API', description: 'JWT login and register', status: 'done', priority: 'high', dueDate: '2025-01-15', projectId: project1._id },
            { title: 'Build product API', description: 'CRUD for products', status: 'in_progress', priority: 'medium', dueDate: '2025-01-20', projectId: project1._id },
            { title: 'Frontend integration', description: 'Connect React frontend', status: 'pending', priority: 'low', dueDate: '2025-02-01', projectId: project1._id },
            { title: 'Design homepage', description: 'Create homepage layout', status: 'in_progress', priority: 'high', dueDate: '2025-01-18', projectId: project2._id },
            { title: 'Write about me section', description: 'Write personal bio', status: 'pending', priority: 'medium', dueDate: '2025-01-25', projectId: project2._id },
            { title: 'Setup React Native', description: 'Initialize project', status: 'done', priority: 'high', dueDate: '2025-01-12', projectId: project3._id },
        ])
        console.log('Tasks created.')

        console.log('\n✅ Seed complete!')
        console.log('Login with: ahmed@example.com / password123')
        process.exit(0)
    } catch (err) {
        console.error('Seed error:', err.message)
        process.exit(1)
    }
}

seed()

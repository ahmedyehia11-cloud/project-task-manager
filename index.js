import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import connectDB from './config/database.js'
import appRouter from './src/app.router.js'

const app = express()
const PORT = process.env.PORT || 3000

// Middlewares
app.use(cors())
app.use(express.json())

// Routes
app.use(appRouter)

// Health check
app.get('/', (req, res) => {
    res.json({ message: '🚀 Project & Task Manager API is running!' })
})

// 404 handler
app.use((req, res) => {
    res.status(404).json({ message: 'Route not found.' })
})

// Global error handler
app.use((err, req, res, next) => {
    console.error(err.stack)
    res.status(500).json({ message: 'Internal server error.' })
})

// Connect DB then start server
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`🚀 Server running on http://localhost:${PORT}`)
    })
})

import Project from '../../../DB/model/project.model.js'
import Task from '../../../DB/model/task.model.js'

// ─── PROJECTS ────────────────────────────────────────────────

// GET /projects
export const getAllProjects = async (req, res) => {
    try {
        const projects = await Project.find({ userId: req.user.id })
        res.status(200).json({ message: 'done', data: projects })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// GET /projects/:id
export const getProjectById = async (req, res) => {
    try {
        const project = await Project.findOne({ _id: req.params.id, userId: req.user.id })
        if (!project) return res.status(404).json({ message: 'Project not found.' })
        res.status(200).json({ message: 'done', data: project })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// POST /projects
export const createProject = async (req, res) => {
    try {
        const project = await Project.create({ ...req.body, userId: req.user.id })
        res.status(201).json({ message: 'Project created.', data: project })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// PUT /projects/:id
export const updateProject = async (req, res) => {
    try {
        const project = await Project.findOneAndUpdate(
            { _id: req.params.id, userId: req.user.id },
            req.body,
            { new: true, runValidators: true }
        )
        if (!project) return res.status(404).json({ message: 'Project not found.' })
        res.status(200).json({ message: 'Project updated.', data: project })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// DELETE /projects/:id
export const deleteProject = async (req, res) => {
    try {
        const project = await Project.findOneAndDelete({ _id: req.params.id, userId: req.user.id })
        if (!project) return res.status(404).json({ message: 'Project not found.' })

        // Delete all tasks under this project
        await Task.deleteMany({ projectId: req.params.id })

        res.status(200).json({ message: 'Project deleted.' })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// ─── TASKS ───────────────────────────────────────────────────

// GET /projects/:projectId/tasks  (supports ?status=done&priority=high)
export const getAllTasks = async (req, res) => {
    try {
        const project = await Project.findOne({ _id: req.params.projectId, userId: req.user.id })
        if (!project) return res.status(404).json({ message: 'Project not found.' })

        const filter = { projectId: req.params.projectId }
        if (req.query.status) filter.status = req.query.status
        if (req.query.priority) filter.priority = req.query.priority

        const tasks = await Task.find(filter)
        res.status(200).json({ message: 'done', data: tasks })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// GET /projects/:projectId/tasks/:id
export const getTaskById = async (req, res) => {
    try {
        const project = await Project.findOne({ _id: req.params.projectId, userId: req.user.id })
        if (!project) return res.status(404).json({ message: 'Project not found.' })

        const task = await Task.findOne({ _id: req.params.id, projectId: req.params.projectId })
        if (!task) return res.status(404).json({ message: 'Task not found.' })

        res.status(200).json({ message: 'done', data: task })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// POST /projects/:projectId/tasks
export const createTask = async (req, res) => {
    try {
        const project = await Project.findOne({ _id: req.params.projectId, userId: req.user.id })
        if (!project) return res.status(404).json({ message: 'Project not found.' })

        const task = await Task.create({ ...req.body, projectId: req.params.projectId })
        res.status(201).json({ message: 'Task created.', data: task })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// PUT /projects/:projectId/tasks/:id
export const updateTask = async (req, res) => {
    try {
        const project = await Project.findOne({ _id: req.params.projectId, userId: req.user.id })
        if (!project) return res.status(404).json({ message: 'Project not found.' })

        const task = await Task.findOneAndUpdate(
            { _id: req.params.id, projectId: req.params.projectId },
            req.body,
            { new: true, runValidators: true }
        )
        if (!task) return res.status(404).json({ message: 'Task not found.' })

        res.status(200).json({ message: 'Task updated.', data: task })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// DELETE /projects/:projectId/tasks/:id
export const deleteTask = async (req, res) => {
    try {
        const project = await Project.findOne({ _id: req.params.projectId, userId: req.user.id })
        if (!project) return res.status(404).json({ message: 'Project not found.' })

        const task = await Task.findOneAndDelete({ _id: req.params.id, projectId: req.params.projectId })
        if (!task) return res.status(404).json({ message: 'Task not found.' })

        res.status(200).json({ message: 'Task deleted.' })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

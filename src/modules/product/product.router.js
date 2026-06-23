import { Router } from 'express'
import {
    getAllProjects, getProjectById, createProject, updateProject, deleteProject,
    getAllTasks, getTaskById, createTask, updateTask, deleteTask
} from './controller/product.js'
import authMiddleware from '../../../middlewares/auth.middleware.js'
import { validate, projectSchema, taskSchema } from '../../../middlewares/validate.middleware.js'

const router = Router()

// All routes require authentication
router.use(authMiddleware)

// ─── PROJECT ROUTES ──────────────────────────────────────────
router.get('/', getAllProjects)
router.get('/:id', getProjectById)
router.post('/', validate(projectSchema), createProject)
router.put('/:id', validate(projectSchema), updateProject)
router.delete('/:id', deleteProject)

// ─── TASK ROUTES ─────────────────────────────────────────────
router.get('/:projectId/tasks', getAllTasks)
router.get('/:projectId/tasks/:id', getTaskById)
router.post('/:projectId/tasks', validate(taskSchema), createTask)
router.put('/:projectId/tasks/:id', validate(taskSchema), updateTask)
router.delete('/:projectId/tasks/:id', deleteTask)

export default router

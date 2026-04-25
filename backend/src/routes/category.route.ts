import express from 'express'
import { categoryController } from '~/controllers/category.controller.js'
import { authMiddleware } from '~/middlewares/auth.js'

const router = express.Router()

router.use(authMiddleware)

// category
router.post('/', categoryController.create)
router.get('/', categoryController.getAll)
router.put('/:id', categoryController.update)
router.delete('/:id', categoryController.delete)

export default router

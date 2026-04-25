import express from 'express'
import { budgetController } from '~/controllers/budget.controller.js'
import { authMiddleware } from '~/middlewares/auth.js'

const router = express.Router()

router.use(authMiddleware)

// category
router.post('/', budgetController.create)
router.get('/', budgetController.getAll)
router.put('/:id', budgetController.update)
router.delete('/:id', budgetController.delete)

export default router

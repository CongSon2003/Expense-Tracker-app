import express from 'express'
import { transactionController } from '~/controllers/transaction.controller.js'
import { authMiddleware } from '~/middlewares/auth.js'

const router = express.Router()
router.use(authMiddleware)

// transaction
router.post('/', transactionController.create)
router.get('/', transactionController.getAll)
router.get('/getById/:id', transactionController.getById)
router.get('/exportExcelIncome', transactionController.exportIncomeExcel)
router.get('/getIncomeOverview', transactionController.getIncomeOverview)
router.get('/exportExcelExpense', transactionController.exportExpenseExcel)
router.get('/getExpenseByCategory', transactionController.getExpenseByCategory)
router.get('/getExpenseOverview', transactionController.getExpenseOverview)
router.get('/getExpenseByCategory', transactionController.getExpenseByCategory)
router.put('/:id', transactionController.update)
router.delete('/:id', transactionController.delete)

export default router

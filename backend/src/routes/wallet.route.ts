import express from 'express'
import { walletController } from '~/controllers/wallet.controller.js'
import { authMiddleware } from '~/middlewares/auth.js'

const route = express.Router()

route.use(authMiddleware)

route.post('/', walletController.create)
route.get('/', walletController.getAll)
route.get('/:id', walletController.getById)
route.put('/', walletController.update)
route.delete('/', walletController.delete)
export default route

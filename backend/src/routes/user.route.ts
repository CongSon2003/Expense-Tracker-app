import express from 'express'
import { userControllers } from '~/controllers/user.controller.js'
import { authMiddleware } from '~/middlewares/auth.js'

const route = express.Router()

route.post('/create', userControllers.createUser)
route.post('/login', userControllers.loginUser)
route.get('/', userControllers.getUsers)
route.get('/me', authMiddleware, userControllers.getCurrentUser)
route.put('/update', authMiddleware, userControllers.updateUser)
route.put('/password', authMiddleware, userControllers.updatePassword)
export default route

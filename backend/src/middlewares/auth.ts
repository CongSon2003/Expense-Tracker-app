import { NextFunction, Request, Response } from 'express'
import jwt from 'jsonwebtoken'
import { getEnv } from '~/utils/jwt.js'
import User from '../models/user.model.js'

declare global {
  namespace Express {
    interface Request {
      user?: any
    }
  }
}

//
export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  let accessToken

  if (req.headers.authorization?.startsWith('Bearer')) {
    accessToken = req.headers.authorization.split(' ')[1]
  }

  if (!accessToken) {
    return res.status(401).json({ message: 'Not authorized or token missing' })
  }
  try {
    const decoded = jwt.verify(accessToken, getEnv('ACCESS_TOKEN_SECRET')) as { userId: string }
    const user = await User.findById(decoded.userId)
    req.user = user // { id: ... }
    console.log('user: ', req.user)
    next()
  } catch (error) {
    return res.status(401).json({ message: 'Token invalid or expired' })
  }
}

import { Request, Response } from 'express'
import User from '../models/user.model.js'
import validator from 'validator'
import bcrypt from 'bcryptjs'
import { getEnv, signAccessToken, signRefreshToken } from '~/utils/jwt.js'
import { Role } from '~/constants/types.js'
import ms, { StringValue } from 'ms'

const createUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      })
    }

    if (!validator.isEmail(email)) {
      return res.status(400).json({
        success: false,
        message: 'Email is invalid'
      })
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters'
      })
    }

    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Email already exists'
      })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: Role.User
    })

    // const accessToken = signAccessToken(
    //   { userId: user._id.toString(), role: Role.User },
    //   { expiresIn: getEnv('USER_ACCESS_TOKEN_EXPIRES_IN') as StringValue }
    // )

    return res.status(201).json({
      success: true,
      data: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    })
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Internal server error'
    })
  }
}
const getUsers = async (req: Request, res: Response) => {
  const Users = await User.find({ orderBy: 'desc' })
  return res.status(200).json({
    success: true,
    data: Users
  })
}
const loginUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      })
    }

    if (!validator.isEmail(email)) {
      return res.status(400).json({
        success: false,
        message: 'Email is invalid'
      })
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters'
      })
    }

    // 2. Check user tồn tại
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email or password'
      })
    }

    // 3. So sánh password
    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email or password'
      })
    }

    // 4. Tạo access + refresh token
    const payload = {
      userId: user._id.toString(),
      role: user.role
    }

    const accessToken = signAccessToken(
      { userId: user._id.toString(), role: Role.User },
      { expiresIn: getEnv('USER_ACCESS_TOKEN_EXPIRES_IN') as StringValue }
    )
    const refreshToken = signRefreshToken(
      { userId: user._id.toString(), role: Role.User },
      { expiresIn: getEnv('USER_REFRESH_TOKEN_EXPIRES_IN') as StringValue }
    )

    return res.status(201).json({
      success: true,
      data: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        accessToken,
        refreshToken
      },
      message: 'Login successfully'
    })
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Internal server error'
    })
  }
}

// to get login user login
const getCurrentUser = async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.user.id).select('name email')
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      })
    }
    return res.status(200).json({
      success: true,
      data: user,
      message: 'Get user successfully'
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error || 'Internal server error'
    })
  }
}

//
const updateUser = async (req: Request, res: Response) => {
  try {
    const userId = req.user.id
    if (!userId) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      })
    }
    const { name, email } = req.body

    // 1. Validate
    if (!name && !email) {
      return res.status(400).json({
        success: false,
        message: 'Nothing to update'
      })
    }

    if (email && !validator.isEmail(email)) {
      return res.status(400).json({
        success: false,
        message: 'Email is invalid'
      })
    }

    // 2. Check email trùng (nếu update email)
    if (email) {
      const existingUser = await User.findOne({ email })
      if (existingUser && existingUser._id.toString() !== userId) {
        return res.status(400).json({
          success: false,
          message: 'Email already exists'
        })
      }
    }

    // 3. Update
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        ...(name && { name }),
        ...(email && { email })
      },
      { new: true }
    ).select('name email')

    return res.status(200).json({
      success: true,
      data: updatedUser,
      message: 'Update user successfully'
    })
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Internal server error'
    })
  }
}

const updatePassword = async (req: Request, res: Response) => {
  try {
    const userId = req.user.id
    const { oldPassword, newPassword } = req.body

    // 1. Validate
    if (!oldPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Old password and new password are required'
      })
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'New password must be at least 6 characters'
      })
    }

    // 2. Lấy user + password
    const user = await User.findById(userId).select('+password')
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      })
    }

    // 3. Check old password
    const isMatch = await bcrypt.compare(oldPassword, user.password)
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: 'Old password is incorrect'
      })
    }

    // 4. Hash password mới
    const hashedPassword = await bcrypt.hash(newPassword, 10)

    user.password = hashedPassword
    await user.save()

    return res.status(200).json({
      success: true,
      message: 'Password updated successfully'
    })
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Internal server error'
    })
  }
}
export const userControllers = { createUser, getUsers, loginUser, getCurrentUser, updatePassword, updateUser }

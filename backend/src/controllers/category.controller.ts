import { Request, Response } from 'express'
import mongoose from 'mongoose'
import categoryModel from '~/models/category.model.js'
import { categoryRepository } from '~/repository/category.repository.js'
import { categoryService } from '~/service/category.service.js'

export const categoryController = {
  async create(req: Request, res: Response) {
    const { name, type, parentId, icon, color } = req.body
    const userId = req.user?.id
    if (!userId) {
      return res.status(400).json({
        message: 'Không có userId'
      })
    }
    // 🔥 validate cơ bản
    if (!name || !type) {
      return res.status(400).json({
        message: 'Name và type là bắt buộc'
      })
    }

    if (!['income', 'expense'].includes(type)) {
      return res.status(400).json({
        message: 'Type không hợp lệ'
      })
    }

    // 🔥 validate parentId
    if (parentId) {
      if (!mongoose.Types.ObjectId.isValid(parentId)) {
        return res.status(400).json({
          message: 'parentId không hợp lệ'
        })
      }

      const parent = await categoryRepository.findById(parentId)

      if (!parent || parent.userId.toString() !== userId) {
        return res.status(400).json({
          message: 'Parent category không tồn tại'
        })
      }

      // ❗ type phải giống nhau
      if (parent.type !== type) {
        return res.status(400).json({
          message: 'Type phải giống với parent category'
        })
      }
    }

    const response = await categoryService.createCategory({
      name,
      type,
      parentId: parentId || null,
      userId,
      icon,
      color
    })
    console.log(response)
    return res.status(201).json(response)
  },

  // GET ALL
  async getAll(req: Request, res: Response) {
    const userId = req.user.id
    if (!userId) {
      return res.status(400).json({
        message: 'userId không được tìm thấy'
      })
    }
    const data = await categoryService.getCategories(userId)
    res.status(201).json(data)
  },

  // UPDATE
  async update(req: Request, res: Response) {
    const { id } = req.params
    const userId = req.user.id
    const { parentId, name } = req.body

    if (!mongoose.Types.ObjectId.isValid(id as string)) {
      return res.status(400).json({
        message: 'ID không hợp lệ'
      })
    }

    const category = await categoryRepository.findOne(userId, id as string)
    if (!category) {
      return res.status(400).json({
        message: `Không tìm thấy category với id là: ${id}`
      })
    }

    const categoryByName = await categoryRepository.findByName(userId, name)

    if (categoryByName) {
      return res.status(400).json({
        message: `Tên category đã tồn tại`
      })
    }

    // 🔥 validate parent
    if (parentId) {
      if (!mongoose.Types.ObjectId.isValid(parentId)) {
        return res.status(400).json({
          message: 'parentId không hợp lệ'
        })
      }

      if (parentId === id) {
        return res.status(400).json({
          message: 'Category không thể là parent của chính nó'
        })
      }

      const parent = await categoryRepository.findById(parentId)

      if (!parent || parent.userId.toString() !== userId) {
        return res.status(400).json({
          message: 'Parent không hợp lệ'
        })
      }

      // if (type && parent.type !== type) {
      //   return res.status(400).json({
      //     message: 'Type phải giống parent'
      //   })
      // }
    }

    const data = await categoryService.updateCategory(id as string, req.body)
    res.json(data)
  },

  async delete(req: Request, res: Response) {
    const { id } = req.params
    const data = await categoryService.deleteCategory(id as string)
    res.json(data)
  }
}

import { Request, Response } from 'express'
import mongoose from 'mongoose'
import Budget from '~/models/budget.model.js'
import Category from '~/models/category.model.js'

const isValidObjectId = (id: string) => mongoose.Types.ObjectId.isValid(id)

export const budgetController = {
  // CREATE
  async create(req: Request, res: Response) {
    try {
      const { amount, startDate, endDate, categoryId } = req.body
      const userId = req.user?.id

      if (!amount || !startDate || !endDate || !categoryId) {
        return res.status(400).json({
          message: 'Thiếu dữ liệu'
        })
      }

      if (amount <= 0) {
        return res.status(400).json({
          message: 'Amount phải > 0'
        })
      }

      if (!isValidObjectId(categoryId)) {
        return res.status(400).json({
          message: 'categoryId không hợp lệ'
        })
      }

      // check category
      const category = await Category.findOne({
        _id: categoryId,
        userId
      })

      if (!category) {
        return res.status(404).json({
          message: 'Category không tồn tại'
        })
      }

      // check trùng budget
      const exist = await Budget.findOne({
        userId,
        categoryId,
        startDate,
        endDate
      })

      if (exist) {
        return res.status(400).json({
          message: 'Budget đã tồn tại'
        })
      }

      const budget = await Budget.create({
        amount,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        userId,
        categoryId
      })

      return res.status(201).json({
        message: 'Tạo ngân sách thành công',
        data: budget
      })
    } catch (error: any) {
      return res.status(500).json({ message: error.message })
    }
  },

  // GET ALL
  async getAll(req: Request, res: Response) {
    try {
      const userId = req.user?.id

      const budgets = await Budget.find({ userId }).populate('categoryId')

      return res.status(201).json({
        message: 'Nấy danh sách ngân sách thành công',
        data: budgets
      })
    } catch (error: any) {
      return res.status(500).json({ message: error.message })
    }
  },

  // UPDATE
  async update(req: Request, res: Response) {
    try {
      const { id } = req.params
      const { amount, startDate, endDate } = req.body
      const userId = req.user?.id

      if (!isValidObjectId(id as string)) {
        return res.status(400).json({ message: 'ID không hợp lệ' })
      }

      const budget = await Budget.findOne({ _id: id, userId })

      if (!budget) {
        return res.status(404).json({
          message: 'Không tìm thấy budget'
        })
      }

      if (amount && amount <= 0) {
        return res.status(400).json({
          message: 'Amount phải > 0'
        })
      }

      const updated = await Budget.findByIdAndUpdate(
        { _id: id },
        { amount, startDate: new Date(startDate), endDate: new Date(endDate) },
        { new: true, runValidators: true }
      )

      return res.json({ message: 'Cập nhật thành công', data: updated })
    } catch (error: any) {
      return res.status(500).json({ message: error.message })
    }
  },

  // DELETE
  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params
      const userId = req.user?.id

      if (!isValidObjectId(id as string)) {
        return res.status(400).json({ message: 'ID không hợp lệ' })
      }

      const budget = await Budget.findOne({ _id: id, userId })

      if (!budget) {
        return res.status(404).json({
          message: 'Không tìm thấy budget'
        })
      }

      await Budget.findByIdAndDelete(id)

      return res.json({
        message: 'Xóa budget thành công'
      })
    } catch (error: any) {
      return res.status(500).json({ message: error.message })
    }
  }
}

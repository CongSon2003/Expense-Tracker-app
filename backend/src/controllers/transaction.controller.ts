import { Request, response, Response } from 'express'
import mongoose, { isValidObjectId } from 'mongoose'
import { CategoryeType, CategoryTypeValues } from '~/constants/types.js'
import budgetModel from '~/models/budget.model.js'
import Category from '~/models/category.model.js'
import Transaction from '~/models/transaction.model.js'
import walletModel from '~/models/wallet.model.js'
import XLSX from 'xlsx'
import { getDateRange } from '~/utils/dataFilter.js'
export const transactionController = {
  async create(req: Request, res: Response) {
    const userId = req.user.id
    const { amount, type, description, date, categoryId, walletId } = req.body
    const transactionDate = date ? new Date(date) : new Date() // Ngày giao dịch
    if (date && isNaN(new Date(date).getTime())) {
      return res.status(400).json({
        message: 'date không hợp lệ'
      })
    }
    const session = await mongoose.startSession() // Dùng transaction DB
    session.startTransaction()
    try {
      if (!userId) {
        return res.status(400).json({})
      }

      // 🔥 validate body
      if (!amount || !type || !categoryId || !walletId || !description) {
        return res.status(400).json({
          message: 'Thiếu dữ liệu bắt buộc'
        })
      }

      if (!CategoryTypeValues.includes(type)) {
        return res.status(400).json({
          message: 'Type không hợp lệ'
        })
      }

      if (amount <= 0) {
        return res.status(400).json({
          message: 'Amount phải > 0'
        })
      }

      // 🔥 validate ObjectId
      if (!isValidObjectId(categoryId)) {
        return res.status(400).json({
          message: 'categoryId không hợp lệ'
        })
      }

      // 🔥 check category tồn tại + cùng user
      const category = await Category.findOne({
        _id: categoryId,
        userId
      }).session(session)

      if (!category) {
        await session.abortTransaction()
        return res.status(404).json({
          message: 'Category không tồn tại'
        })
      }

      // 🔥 check type khớp
      if (category.type !== type) {
        await session.abortTransaction()
        return res.status(400).json({
          message: 'Type transaction không khớp category'
        })
      }

      // Cập nhật số dự trong wallet
      const wallet = await walletModel.findOne({ _id: walletId, userId }).session(session)
      if (!wallet) {
        await session.abortTransaction()
        return res.status(404).json({
          message: 'Wallet không tồn tại'
        })
      }

      if (type === 'expense') {
        wallet.balance -= amount
      } else {
        wallet.balance += amount
      }

      await wallet.save({ session })
      const transaction = await Transaction.create(
        [
          {
            amount,
            type,
            description,
            date: transactionDate,
            userId,
            categoryId,
            walletId
          }
        ],
        { session }
      )

      // Kiểm tra ngân sách (Bubget warring)
      let budgetWarning = ''
      console.log(category, 'category')
      if (category.type === 'expense') {
        const activeBudget = await budgetModel
          .findOne({
            userId,
            categoryId,
            startDate: { $lte: new Date(transactionDate.getTime() + 24 * 60 * 60 * 1000) },
            endDate: { $gte: transactionDate }
          })
          .session(session)
        console.log(activeBudget, 'activeBudget')
        if (activeBudget) {
          // Sử dụng MongoDB Aggregation để tính tổng chi tiêu
          // 🔥 tính tổng đã chi trong khoảng thời gian
          const start = new Date(activeBudget.startDate)
          start.setHours(0, 0, 0, 0)

          const end = new Date(activeBudget.endDate)
          end.setHours(23, 59, 59, 999)
          const result = await Transaction.aggregate([
            {
              $match: {
                userId: new mongoose.Types.ObjectId(userId),
                categoryId: new mongoose.Types.ObjectId(categoryId),
                type: 'expense',
                date: {
                  $gte: start,
                  $lte: end
                }
              }
            },
            {
              $group: {
                _id: null,
                total: { $sum: '$amount' }
              }
            }
          ]).session(session)
          console.log(result, 'result')
          const spent = result[0]?.total || 0
          console.log(spent, 'spent')
          const percent = (spent / activeBudget.amount) * 100
          console.log(percent)
          // 🔥 cảnh báo
          if (percent >= 100) {
            budgetWarning = '🚨 Bạn đã vượt ngân sách!'
          } else if (percent >= 80) {
            budgetWarning = '⚠️ Bạn đã dùng hơn 80% ngân sách'
          }
        }
      }
      await session.commitTransaction()
      session.endSession()
      return res.status(200).json({
        message: 'Tạo giao dịch thành công',
        budgetWarning,
        data: transaction
      })
    } catch (error) {
      await session.abortTransaction()
      session.endSession()
      console.error('ERROR:', error) // 👈 thêm dòng này
      return res.status(500).json({
        message: 'Error server'
      })
    }
  },

  async getAll(req: Request, res: Response) {
    const userId = req.user.id
    if (!userId) return res.status(400).json({ message: 'Không có userId' })
    try {
      const transactions = await Transaction.find({ userId }).populate('categoryId walletId userId').lean()

      const formatted = transactions.map((t: any) => ({
        ...t,
        category: t.categoryId
          ? {
              id: t.categoryId._id,
              name: t.categoryId?.name,
              icon: t.categoryId?.icon,
              color: t.categoryId?.color
            }
          : null,

        wallet: t.walletId
          ? {
              id: t.walletId._id,
              name: t.walletId.name,
              icon: t.walletId.icon,
              color: t.walletId.color
            }
          : null,
        user: t.userId
          ? {
              id: t.userId._id,
              name: t.userId.name,
              email: t.userId.email,
              role: t.userId.role
            }
          : null,
        categoryId: undefined,
        walletId: undefined,
        userId: undefined
      }))

      return res.status(200).json({
        message: 'Nấy danh sách giao dịch thành công',
        data: formatted
      })
    } catch (error) {
      return res.status(500).json({
        message: 'Error server'
      })
    }
  },

  // GET BY ID
  async getById(req: Request, res: Response) {
    try {
      const { id } = req.params
      const userId = req.user?.id

      if (!isValidObjectId(id)) {
        return res.status(400).json({
          message: 'ID không hợp lệ'
        })
      }

      const transaction = await Transaction.findOne({
        _id: id,
        userId
      }).populate('categoryId')

      if (!transaction) {
        return res.status(404).json({
          message: 'Không tìm thấy transaction'
        })
      }

      return res.json({ message: `Nấy giao dịch theo ${id} thành công`, data: transaction })
    } catch (error: any) {
      return res.status(500).json({
        message: error.message
      })
    }
  },

  // UPDATE
  async update(req: Request, res: Response) {
    const session = await mongoose.startSession()
    session.startTransaction()

    try {
      const { id } = req.params
      const { amount, type, description, date, categoryId } = req.body
      const userId = req.user?.id

      if (!isValidObjectId(id)) {
        return res.status(400).json({ message: 'ID không hợp lệ' })
      }

      const transaction = await Transaction.findOne({ _id: id, userId }).session(session)

      if (!transaction) {
        await session.abortTransaction()
        return res.status(404).json({ message: 'Không tìm thấy transaction' })
      }

      const wallet = await walletModel
        .findOne({
          _id: transaction.walletId,
          userId
        })
        .session(session)

      if (!wallet) {
        await session.abortTransaction()
        return res.status(404).json({ message: 'Wallet không tồn tại' })
      }

      // 🔥 rollback transaction cũ
      if (transaction.type === 'expense') {
        wallet.balance += transaction.amount
      } else {
        wallet.balance -= transaction.amount
      }

      // 🔥 apply transaction mới
      const newType = type || transaction.type
      const newAmount = amount || transaction.amount

      if (newType === 'expense') {
        wallet.balance -= newAmount
      } else {
        wallet.balance += newAmount
      }

      await wallet.save({ session })

      // update transaction
      transaction.amount = newAmount
      transaction.type = newType
      transaction.description = description || transaction.description
      transaction.date = date || transaction.date
      transaction.categoryId = categoryId || transaction.categoryId

      await transaction.save({ session })

      await session.commitTransaction()
      session.endSession()

      return res.json({
        message: 'Cập nhật thành công',
        data: transaction
      })
    } catch (error: any) {
      await session.abortTransaction()
      session.endSession()

      return res.status(500).json({
        message: error.message
      })
    }
  },

  /// DELETE
  async delete(req: Request, res: Response) {
    const session = await mongoose.startSession()
    session.startTransaction()

    try {
      const { id } = req.params
      const userId = req.user?.id

      if (!isValidObjectId(id)) {
        return res.status(400).json({ message: 'ID không hợp lệ' })
      }

      const transaction = await Transaction.findOne({ _id: id, userId }).session(session)

      if (!transaction) {
        await session.abortTransaction()
        return res.status(404).json({ message: 'Không tìm thấy transaction' })
      }

      const wallet = await walletModel.findById(transaction.walletId).session(session)

      if (!wallet) {
        await session.abortTransaction()
        return res.status(404).json({ message: 'Wallet không tồn tại' })
      }

      // 🔥 rollback tiền
      if (transaction.type === 'expense') {
        wallet.balance += transaction.amount
      } else {
        wallet.balance -= transaction.amount
      }

      await wallet.save({ session })

      await Transaction.findByIdAndDelete(id).session(session)

      await session.commitTransaction()
      session.endSession()

      return res.json({
        message: 'Xóa thành công'
      })
    } catch (error: any) {
      await session.abortTransaction()
      session.endSession()

      return res.status(500).json({
        message: error.message
      })
    }
  },

  // To Download the data in an excel sheet
  async exportIncomeExcel(req: Request, res: Response) {
    try {
      const userId = req.user?.id
      const { range = 'monthly' } = req.query
      const { start, end } = getDateRange(range as string)

      if (!userId) {
        return res.status(400).json({ message: 'Không có userId' })
      }

      // 🔥 lấy dữ liệu
      const transactions = await Transaction.find({
        userId,
        date: { $gte: start, $lte: end },
        type: 'income'
      })
        .populate('categoryId', 'name')
        .sort({ date: -1 })
      const total = transactions.reduce((sum, t) => sum + t.amount, 0)

      // 🧾 convert sang JSON
      const data = transactions.map((item: any, index: number) => ({
        STT: index + 1,
        'Số tiền': item.amount,
        'Mô tả': item.description,
        'Danh mục': item.categoryId?.name || '',
        'Tổng Số tiền': total,
        Ngày: new Date(item.date).toLocaleDateString('vi-VN')
      }))

      // 📊 tạo worksheet
      const worksheet = XLSX.utils.json_to_sheet(data)

      // 📘 tạo workbook
      const workbook = XLSX.utils.book_new()
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Income')

      // 📤 buffer
      const buffer = XLSX.write(workbook, {
        type: 'buffer',
        bookType: 'xlsx'
      })

      // 📥 gửi file
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')

      res.setHeader('Content-Disposition', 'attachment; filename=income.xlsx')

      res.send(buffer)
    } catch (error) {
      console.error(error)
      return res.status(500).json({
        message: 'Lỗi xuất Excel'
      })
    }
  },

  //
  async getIncomeOverview(req: Request, res: Response) {
    const userId = req.user?.id
    const { range = 'monthly' } = req.query

    if (!userId) {
      return res.status(400).json({ message: 'Không có userId' })
    }

    const { start, end } = getDateRange(range as string)

    try {
      const result = await Transaction.aggregate([
        {
          $match: {
            userId: new mongoose.Types.ObjectId(userId),
            type: 'income',
            date: { $gte: start, $lte: end }
          }
        },
        {
          $group: {
            _id: null,
            totalIncome: { $sum: '$amount' },
            numberOfIncome: { $sum: 1 },
            averageIncome: { $avg: '$amount' }
          }
        }
      ])

      const data = result[0] || {
        totalIncome: 0,
        numberOfIncome: 0,
        averageIncome: 0
      }

      return res.json({
        success: true,
        data: {
          ...data,
          range
        }
      })
    } catch (error) {
      return res.status(500).json({ message: 'Có lỗi' })
    }
  },

  async exportExpenseExcel(req: Request, res: Response) {
    try {
      const userId = req.user?.id
      const { range = 'monthly' } = req.query
      const { start, end } = getDateRange(range as string)

      if (!userId) {
        return res.status(400).json({ message: 'Không có userId' })
      }

      // 🔥 lấy dữ liệu expense
      const transactions = await Transaction.find({
        userId,
        date: { $gte: start, $lte: end },
        type: 'expense'
      })
        .populate('categoryId', 'name')
        .sort({ date: -1 })

      const total = transactions.reduce((sum, t) => sum + t.amount, 0)

      // 🧾 convert sang JSON
      const data = transactions.map((item: any, index: number) => ({
        STT: index + 1,
        'Số tiền': item.amount,
        'Mô tả': item.description,
        'Danh mục': item.categoryId?.name || '',
        'Tổng chi tiêu': total,
        Ngày: new Date(item.date).toLocaleDateString('vi-VN')
      }))

      // 📊 worksheet
      const worksheet = XLSX.utils.json_to_sheet(data)

      // 📘 workbook
      const workbook = XLSX.utils.book_new()
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Expense')

      // 📤 buffer
      const buffer = XLSX.write(workbook, {
        type: 'buffer',
        bookType: 'xlsx'
      })

      // 📥 response file
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')

      res.setHeader('Content-Disposition', 'attachment; filename=expense.xlsx')

      res.send(buffer)
    } catch (error) {
      console.error(error)
      return res.status(500).json({
        message: 'Lỗi xuất Excel expense'
      })
    }
  },

  async getExpenseOverview(req: Request, res: Response) {
    const userId = req.user?.id
    const { range = 'monthly' } = req.query

    if (!userId) {
      return res.status(400).json({ message: 'Không có userId' })
    }

    const { start, end } = getDateRange(range as string)

    try {
      const result = await Transaction.aggregate([
        {
          $match: {
            userId: new mongoose.Types.ObjectId(userId),
            type: 'expense',
            date: { $gte: start, $lte: end }
          }
        },
        {
          $group: {
            _id: null,
            totalExpense: { $sum: '$amount' },
            numberOfExpense: { $sum: 1 },
            averageExpense: { $avg: '$amount' }
          }
        }
      ])

      const data = result[0] || {
        totalExpense: 0,
        numberOfExpense: 0,
        averageExpense: 0
      }

      return res.json({
        success: true,
        data: {
          ...data,
          range
        }
      })
    } catch (error) {
      return res.status(500).json({ message: 'Có lỗi' })
    }
  },

  // Nấy tổng chi tiêu theo danh mục
  async getExpenseByCategory(req: Request, res: Response) {
    try {
      const userId = req.user?.id
      const { range = 'monthly' } = req.query

      if (!userId) {
        return res.status(400).json({
          message: 'Không có userId'
        })
      }

      const { start, end } = getDateRange(range as string)

      const result = await Transaction.aggregate([
        {
          $match: {
            // Lọc giao dịch theo điều kiện
            userId: new mongoose.Types.ObjectId(userId),
            type: 'expense',
            date: {
              $gte: start,
              $lt: end
            }
          }
        },

        {
          $group: {
            // Nhóm theo categoryId để tính tổng chi tiêu cho mỗi danh mục
            _id: '$categoryId',
            totalAmount: {
              $sum: '$amount'
            },
            totalTransactions: {
              $sum: 1
            }
          }
        },

        {
          $lookup: {
            from: 'categories',
            localField: '_id',
            foreignField: '_id',
            as: 'category'
          }
        },

        {
          $unwind: '$category'
        },

        {
          $project: {
            _id: 0,
            categoryId: '$category._id',
            categoryName: '$category.name',
            categoryIcon: '$category.icon',
            totalAmount: 1,
            totalTransactions: 1
          }
        },

        {
          $sort: {
            totalAmount: -1
          }
        }
      ])

      return res.json({
        success: true,
        data: result
      })
    } catch (error) {
      console.error(error)

      return res.status(500).json({
        message: 'Internal server error'
      })
    }
  },

  // API nấy giao dịch gần nhất
  async getRecentTransaction(req: Request, res: Response) {
    try {
      const userId = req.user?.id

      if (!userId) {
        return res.status(400).json({ message: 'Không có userId' })
      }

      const transactions = await Transaction.find({ userId })
        .sort({ date: -1 }) // mới nhất trước
        .limit(10)
        .populate('categoryId', 'name')

      return res.json({
        success: true,
        data: transactions
      })
    } catch (error) {
      return res.status(500).json({ message: 'Lỗi server' })
    }
  }
}

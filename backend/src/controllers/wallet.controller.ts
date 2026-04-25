import { Request, Response } from 'express'
import mongoose from 'mongoose'
import Wallet from '~/models/wallet.model.js'

const isValidObjectId = (id: string) => mongoose.Types.ObjectId.isValid(id)

export const walletController = {
  // CREATE
  async create(req: Request, res: Response) {
    try {
      const { name, balance } = req.body
      const userId = req.user?.id

      if (!name) {
        return res.status(400).json({ message: 'Tên ví là bắt buộc' })
      }

      const wallet = await Wallet.create({
        name,
        balance: balance || 0,
        userId
      })

      return res.status(201).json({ message: 'Tạo ví thành công', data: wallet })
    } catch (error: any) {
      return res.status(500).json({ message: error.message })
    }
  },

  // GET ALL
  async getAll(req: Request, res: Response) {
    try {
      const userId = req.user?.id

      const wallets = await Wallet.find({ userId }).sort({
        createdAt: -1
      })

      return res.status(201).json({ message: 'Nấy danh sách ví thành công', data: wallets })
    } catch (error: any) {
      return res.status(500).json({ message: error.message })
    }
  },

  // GET BY ID
  async getById(req: Request, res: Response) {
    try {
      const { id } = req.params
      const userId = req.user?.id

      if (!isValidObjectId(id as string)) {
        return res.status(400).json({ message: 'ID không hợp lệ' })
      }

      const wallet = await Wallet.findOne({ _id: id, userId })

      if (!wallet) {
        return res.status(404).json({ message: 'Không tìm thấy ví' })
      }

      return res.status(201).json({ message: `Nấy ví id: ${id} thành công`, data: wallet })
    } catch (error: any) {
      return res.status(500).json({ message: error.message })
    }
  },

  // UPDATE
  async update(req: Request, res: Response) {
    try {
      const { id } = req.params
      const { name, balance } = req.body
      const userId = req.user?.id

      if (!isValidObjectId(id as string)) {
        return res.status(400).json({ message: 'ID không hợp lệ' })
      }

      const wallet = await Wallet.findOne({ _id: id, userId })

      if (!wallet) {
        return res.status(404).json({ message: 'Không tìm thấy ví' })
      }

      const updated = await Wallet.findByIdAndUpdate(id, { name, balance }, { new: true, runValidators: true })

      return res.status(201).json({ message: 'Cập nhật ví thành công', data: updated })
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

      const wallet = await Wallet.findOne({ _id: id, userId })

      if (!wallet) {
        return res.status(404).json({ message: 'Không tìm thấy ví' })
      }

      await Wallet.findByIdAndDelete(id)

      return res.json({ message: 'Xóa ví thành công' })
    } catch (error: any) {
      return res.status(500).json({ message: error.message })
    }
  }
}

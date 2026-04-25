import mongoose from 'mongoose'

const transactionSchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      required: true,
      min: 0
    },
    type: {
      type: String,
      enum: ['income', 'expense'],
      required: true
    },
    description: {
      type: String,
      required: true,
      trim: true
    },
    date: {
      type: Date,
      default: Date.now()
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: true
    },
    walletId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Wallet',
      required: true
    }
  },
  { timestamps: true }
)

// indexes
transactionSchema.index({ userId: 1, date: -1 })
transactionSchema.index({ userId: 1, categoryId: 1 })

export default mongoose.model('Transaction', transactionSchema)

import mongoose from 'mongoose'

const budgetSchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      required: true
    },
    startDate: {
      type: Date,
      required: true
    },
    endDate: {
      type: Date,
      required: true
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
    }
  },
  { timestamps: true }
)

budgetSchema.index({ userId: 1 })
budgetSchema.index({ categoryId: 1 })

export default mongoose.model('Budget', budgetSchema)

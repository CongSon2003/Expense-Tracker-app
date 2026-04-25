import mongoose from 'mongoose'

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      lowercase: true
    },
    type: {
      // Loại danh mục : Chi tiêu, Thu nhập
      type: String,
      enum: ['income', 'expense'],
      required: true
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    parentId: {
      // parentId → trỏ tới _id của một category khác
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      default: null
    },
    icon: {
      type: String,
      default: '💰',
      trim: true
    },
    color: {
      type: String,
      default: '#22c55e'
    }
  },
  { timestamps: true }
)

// indexes
categorySchema.index({ userId: 1 })
categorySchema.index({ parentId: 1 })
categorySchema.index({ userId: 1, name: 1, type: 1 }, { unique: true })

export default mongoose.model('Category', categorySchema)

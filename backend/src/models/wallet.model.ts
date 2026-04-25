import mongoose from 'mongoose'

const walletSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      unique: true
    },
    balance: {
      type: Number,
      required: true,
      unique: true
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true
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
  {
    timestamps: true
  }
)

export default mongoose.model('Wallet', walletSchema)

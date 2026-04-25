import mongoose from 'mongoose'

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.URI_MONGODB as string)
    console.log('✅ Kết nối MongoDB thành công!')
  } catch (error) {
    console.error('❌ Kết nối thất bại', error)
    process.exit(1)
  }
}

export default connectDB

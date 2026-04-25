import bodyParser from 'body-parser'
import cors from 'cors'
import dotenv from 'dotenv'
dotenv.config()
import express from 'express'
import connectDB from './config/connect.js'
import userRouter from './routes/user.route.js'
import categoryRouter from './routes/category.route.js'
import transactionRoute from './routes/transaction.js'
import wallerRoute from './routes/wallet.route.js'
import budgetRoute from './routes/budget.route.js'

const app = express()
const port = process.env.PORT || 4000

// middleWares
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true
  })
)
console.log(process.env.CLIENT_URL)
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
// app.use(bodyParser.urlencoded({ extended: true }))
// app.use(bodyParser.json())

// DB
connectDB()
// Routes
app.use('/api/user', userRouter)
app.use('/api/category', categoryRouter)
app.use('/api/transaction', transactionRoute)
app.use('/api/wallet', wallerRoute)
app.use('/api/budget', budgetRoute)

app.get('/', (req, res, next) => {
  res.send('API WORKING')
})

app.listen(port, () => {
  console.log(`Server started on http://localhost:${port}`)
})

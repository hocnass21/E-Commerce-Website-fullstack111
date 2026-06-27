const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const connectDB = require('./config/db')

// load .env
dotenv.config()

// connect to MongoDB Atlas
connectDB()

const app = express()

// middlewares
app.use(cors())
app.use(express.json())

// routes
app.use('/api/auth', require('./routes/auth.routes'))
app.use('/api/products', require('./routes/product.routes'))
app.use('/api/orders', require('./routes/order.routes'))

// test route
app.get('/', (req, res) => {
  res.send('API running 🚀')
})

// start server
const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
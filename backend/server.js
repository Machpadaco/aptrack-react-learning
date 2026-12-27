const path = require('path')
require('dotenv').config({ path: path.join(__dirname, '.env') })

const express = require('express')
const cors = require('cors')
const cookieParser = require('cookie-parser')
const connectDB = require('./config/db')
const authRoutes = require('./routes/authRoutes')
const workflowRoutes = require('./routes/workflowRoutes')
const actionRoutes = require('./routes/actionRoutes')

const app = express()
const PORT = process.env.PORT || 5000

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
)
app.use(express.json())
app.use(cookieParser())

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'APTrack backend is running',
  })
})

app.use('/api/auth', authRoutes)
app.use('/api/workflows', workflowRoutes)
app.use('/api/workflows/:workflowId/actions', actionRoutes)

if (process.env.NODE_ENV === 'production') {
  const distPath = path.join(__dirname, '..', 'dist')

  app.use(express.static(distPath))

  app.use((req, res, next) => {
    if (req.path.startsWith('/api')) {
      return next()
    }

    res.sendFile(path.join(distPath, 'index.html'))
  })
}

async function startServer() {
  await connectDB()

  app.listen(PORT, () => {
    console.log('Backend running on http://localhost:' + PORT)
  })
}

startServer()
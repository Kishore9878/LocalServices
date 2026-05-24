import express from 'express'
import http from 'http'
import { Server } from 'socket.io'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import cookieParser from 'cookie-parser'
import rateLimit from 'express-rate-limit'
import dotenv from 'dotenv'
import connectDB from './config/db.js'
import { initSockets } from './sockets/index.js'
import logger from './utils/logger.js'

// Routes
import authRoutes     from './routes/auth.js'
import userRoutes     from './routes/users.js'
import providerRoutes from './routes/providers.js'
import bookingRoutes  from './routes/bookings.js'
import serviceRoutes  from './routes/services.js'
import reviewRoutes   from './routes/reviews.js'
import chatRoutes     from './routes/chat.js'
import paymentRoutes  from './routes/payments.js'
import aiRoutes       from './routes/ai.js'
import adminRoutes    from './routes/admin.js'
import uploadRoutes   from './routes/upload.js'

dotenv.config()

const app    = express()
const server = http.createServer(app)
const io     = new Server(server, {
  cors: { origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }
})

// Connect DB
connectDB()

// Security
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }))
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
  methods: ['GET','POST','PUT','DELETE','PATCH'],
}))

// Rate limiting
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 200, message: 'Too many requests from this IP.' })
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 20, message: 'Too many auth attempts.' })
app.use('/api/', limiter)
app.use('/api/auth', authLimiter)

// Parsing
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())
app.use(morgan('dev'))

// Attach io to req
app.use((req, _res, next) => { req.io = io; next() })

// Routes
app.use('/api/auth',      authRoutes)
app.use('/api/users',     userRoutes)
app.use('/api/providers', providerRoutes)
app.use('/api/bookings',  bookingRoutes)
app.use('/api/services',  serviceRoutes)
app.use('/api/reviews',   reviewRoutes)
app.use('/api/chat',      chatRoutes)
app.use('/api/payments',  paymentRoutes)
app.use('/api/ai',        aiRoutes)
app.use('/api/admin',     adminRoutes)
app.use('/api/upload',    uploadRoutes)

// Health check
app.get('/api/health', (_req, res) => res.json({ status: 'ok', timestamp: new Date().toISOString() }))

// Global error handler
app.use((err, _req, res, _next) => {
  logger.error(err.message, { stack: err.stack })
  const status = err.statusCode || err.status || 500
  res.status(status).json({
    success: false,
    message: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  })
})

// Sockets
initSockets(io)

const PORT = process.env.PORT || 5000
server.listen(PORT, () => logger.info(`🚀 Server running on port ${PORT}`))

export default app

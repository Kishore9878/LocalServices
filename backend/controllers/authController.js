import jwt from 'jsonwebtoken'
import { validationResult } from 'express-validator'
import User from '../models/User.js'
import Provider from '../models/Provider.js'

const signToken  = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE || '15m' })
const signRefresh= (id) => jwt.sign({ id }, process.env.JWT_REFRESH_SECRET, { expiresIn: process.env.JWT_REFRESH_EXPIRE || '7d' })

const sendTokens = (res, user, statusCode = 200) => {
  const token        = signToken(user._id)
  const refreshToken = signRefresh(user._id)

  res.cookie('refreshToken', refreshToken, {
    httpOnly: true, secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict', maxAge: 7 * 24 * 60 * 60 * 1000,
  })

  res.status(statusCode).json({ success: true, token, user })
}

// POST /api/auth/register
export const register = async (req, res, next) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() })

    const { name, email, password, phone, role = 'customer' } = req.body

    const exists = await User.findOne({ email })
    if (exists) return res.status(409).json({ success: false, message: 'Email already registered' })

    const user = await User.create({ name, email, password, phone, role })

    // If provider, create provider profile skeleton
    if (role === 'provider') {
      await Provider.create({ user: user._id, category: 'Uncategorized', title: `${name}'s Services` })
    }

    sendTokens(res, user, 201)
  } catch (err) { next(err) }
}

// POST /api/auth/login
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body
    if (!email || !password) return res.status(400).json({ success: false, message: 'Email and password required' })

    const user = await User.findOne({ email }).select('+password')
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' })
    }

    if (!user.isActive) return res.status(403).json({ success: false, message: 'Account suspended' })

    user.lastLogin = new Date()
    await user.save({ validateBeforeSave: false })

    sendTokens(res, user)
  } catch (err) { next(err) }
}

// POST /api/auth/logout
export const logout = (_req, res) => {
  res.clearCookie('refreshToken')
  res.json({ success: true, message: 'Logged out successfully' })
}

// POST /api/auth/refresh
export const refreshToken = async (req, res, next) => {
  try {
    const token = req.cookies?.refreshToken
    if (!token) return res.status(401).json({ success: false, message: 'No refresh token' })

    const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET)
    const user    = await User.findById(decoded.id)
    if (!user) return res.status(401).json({ success: false, message: 'User not found' })

    const accessToken = signToken(user._id)
    res.json({ success: true, token: accessToken })
  } catch (err) {
    res.status(401).json({ success: false, message: 'Invalid refresh token' })
  }
}

// GET /api/auth/me
export const getMe = async (req, res) => {
  res.json({ success: true, user: req.user })
}

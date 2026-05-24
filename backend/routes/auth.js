import express from 'express'
import { body } from 'express-validator'
import { register, login, logout, refreshToken, getMe } from '../controllers/authController.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()

router.post('/register', [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 chars'),
], register)

router.post('/login',   login)
router.post('/logout',  protect, logout)
router.post('/refresh', refreshToken)
router.get('/me',       protect, getMe)

export default router

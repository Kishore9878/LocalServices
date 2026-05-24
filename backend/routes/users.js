import express from 'express'
import { protect } from '../middleware/auth.js'
import User from '../models/User.js'

const router = express.Router()

router.get('/me', protect, async (req, res) => res.json({ success: true, data: req.user }))

router.put('/me', protect, async (req, res, next) => {
  try {
    const allowed = ['name', 'phone', 'city', 'bio', 'avatar', 'preferences']
    const updates = {}
    allowed.forEach(k => { if (req.body[k] !== undefined) updates[k] = req.body[k] })
    const user = await User.findByIdAndUpdate(req.user._id, { $set: updates }, { new: true, runValidators: true })
    res.json({ success: true, data: user })
  } catch (err) { next(err) }
})

export default router

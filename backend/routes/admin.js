import express from 'express'
import { protect, authorize } from '../middleware/auth.js'
import User from '../models/User.js'
import Provider from '../models/Provider.js'
import Booking from '../models/Booking.js'
import Review from '../models/Review.js'

const router = express.Router()

// All admin routes require admin role
router.use(protect, authorize('admin'))

// GET /api/admin/stats
router.get('/stats', async (_req, res, next) => {
  try {
    const [totalUsers, totalProviders, pendingProviders, totalBookings, openDisputes] = await Promise.all([
      User.countDocuments({ role: 'customer' }),
      Provider.countDocuments({ isApproved: true }),
      Provider.countDocuments({ isApproved: false }),
      Booking.countDocuments(),
      Booking.countDocuments({ status: 'disputed' }),
    ])
    const revenueResult = await Booking.aggregate([
      { $match: { 'payment.status': 'paid' } },
      { $group: { _id: null, total: { $sum: '$pricing.platformFee' } } },
    ])
    res.json({ success: true, data: { totalUsers, totalProviders, pendingProviders, totalBookings, openDisputes, totalRevenue: revenueResult[0]?.total || 0 } })
  } catch (err) { next(err) }
})

// GET /api/admin/users
router.get('/users', async (req, res, next) => {
  try {
    const { role, page = 1, limit = 20, q } = req.query
    const filter = {}
    if (role) filter.role = role
    if (q) filter.$or = [{ name: new RegExp(q, 'i') }, { email: new RegExp(q, 'i') }]
    const users = await User.find(filter).sort('-createdAt').limit(parseInt(limit)).skip((parseInt(page)-1)*parseInt(limit))
    const total = await User.countDocuments(filter)
    res.json({ success: true, total, data: users })
  } catch (err) { next(err) }
})

// PATCH /api/admin/providers/:id/approve
router.patch('/providers/:id/approve', async (req, res, next) => {
  try {
    const { approve, reason } = req.body
    const provider = await Provider.findByIdAndUpdate(req.params.id,
      { isApproved: approve, ...(approve ? { 'kyc.status': 'verified', 'kyc.verifiedAt': new Date() } : {}) },
      { new: true }
    )
    res.json({ success: true, data: provider })
  } catch (err) { next(err) }
})

// PATCH /api/admin/users/:id/toggle
router.patch('/users/:id/toggle', async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id)
    user.isActive = !user.isActive
    await user.save()
    res.json({ success: true, data: user })
  } catch (err) { next(err) }
})

// GET /api/admin/revenue (monthly aggregation)
router.get('/revenue', async (_req, res, next) => {
  try {
    const data = await Booking.aggregate([
      { $match: { 'payment.status': 'paid' } },
      { $group: { _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } }, revenue: { $sum: '$pricing.platformFee' }, bookings: { $sum: 1 } } },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ])
    res.json({ success: true, data })
  } catch (err) { next(err) }
})

export default router

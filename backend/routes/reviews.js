import express from 'express'
import { protect } from '../middleware/auth.js'
import Review from '../models/Review.js'
import Booking from '../models/Booking.js'
import Provider from '../models/Provider.js'

const router = express.Router()

// POST /api/reviews
router.post('/', protect, async (req, res, next) => {
  try {
    const { bookingId, rating, comment, tags } = req.body
    const booking = await Booking.findById(bookingId)
    if (!booking || booking.status !== 'completed') return res.status(400).json({ success: false, message: 'Can only review completed bookings' })
    if (booking.customer.toString() !== req.user._id.toString()) return res.status(403).json({ success: false, message: 'Not authorized' })

    const review = await Review.create({ booking: bookingId, customer: req.user._id, provider: booking.provider, rating, comment, tags })

    // Update provider avg rating
    const allReviews = await Review.find({ provider: booking.provider })
    const avgRating = allReviews.reduce((s, r) => s + r.rating, 0) / allReviews.length
    await Provider.findByIdAndUpdate(booking.provider, { rating: avgRating.toFixed(1), totalReviews: allReviews.length })

    res.status(201).json({ success: true, data: review })
  } catch (err) { next(err) }
})

// GET /api/reviews/provider/:id
router.get('/provider/:id', async (req, res, next) => {
  try {
    const reviews = await Review.find({ provider: req.params.id })
      .populate('customer', 'name avatar').sort('-createdAt').limit(20)
    res.json({ success: true, data: reviews })
  } catch (err) { next(err) }
})

export default router

import express from 'express'
import { protect, authorize } from '../middleware/auth.js'
import Booking from '../models/Booking.js'
import Provider from '../models/Provider.js'

const router = express.Router()

// POST /api/bookings — create booking
router.post('/', protect, authorize('customer'), async (req, res, next) => {
  try {
    const { providerId, service, scheduledAt, address, notes, pricing, isEmergency } = req.body

    const provider = await Provider.findById(providerId)
    if (!provider || !provider.isApproved) return res.status(404).json({ success: false, message: 'Provider not available' })

    const booking = await Booking.create({
      customer: req.user._id,
      provider: providerId,
      service, scheduledAt, address, notes, isEmergency,
      pricing: { ...pricing, total: pricing.base + (pricing.platformFee || 50) },
    })

    await booking.populate(['customer', 'provider'])

    // Emit real-time notification to provider
    req.io?.to(`provider_${providerId}`).emit('new_booking', booking)

    res.status(201).json({ success: true, data: booking })
  } catch (err) { next(err) }
})

// GET /api/bookings/my — customer's bookings
router.get('/my', protect, async (req, res, next) => {
  try {
    const { status, page = 1, limit = 10 } = req.query
    const filter = req.user.role === 'customer'
      ? { customer: req.user._id }
      : {} // provider fetches own below

    if (status) filter.status = status

    const bookings = await Booking.find(filter)
      .populate('provider', 'title category pricing')
      .populate('customer', 'name avatar')
      .sort('-createdAt')
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit))

    res.json({ success: true, data: bookings })
  } catch (err) { next(err) }
})

// PATCH /api/bookings/:id/status — provider accepts/rejects
router.patch('/:id/status', protect, async (req, res, next) => {
  try {
    const { status, cancelReason } = req.body
    const booking = await Booking.findById(req.params.id)
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' })

    booking.status = status
    if (cancelReason) booking.cancelReason = cancelReason
    if (status === 'completed') booking.completedAt = new Date()
    await booking.save()

    req.io?.to(`customer_${booking.customer}`).emit('booking_updated', booking)
    res.json({ success: true, data: booking })
  } catch (err) { next(err) }
})

// PATCH /api/bookings/:id/track — update provider location
router.patch('/:id/track', protect, async (req, res, next) => {
  try {
    const { coordinates, estimatedArrival } = req.body
    const booking = await Booking.findByIdAndUpdate(req.params.id,
      { $set: { 'tracking.providerLocation': coordinates, 'tracking.estimatedArrival': estimatedArrival } },
      { new: true }
    )
    req.io?.to(`customer_${booking.customer}`).emit('provider_location', { bookingId: booking._id, coordinates })
    res.json({ success: true, data: booking })
  } catch (err) { next(err) }
})

export default router

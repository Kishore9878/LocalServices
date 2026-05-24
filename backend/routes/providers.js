import express from 'express'
import { protect, authorize } from '../middleware/auth.js'
import Provider from '../models/Provider.js'
import Booking from '../models/Booking.js'
import Review from '../models/Review.js'

const router = express.Router()

// GET /api/providers — search with filters
router.get('/', async (req, res, next) => {
  try {
    const { category, city, q, sort = '-rating', page = 1, limit = 12 } = req.query
    const filter = { isApproved: true }
    if (category) filter.category = category
    if (city)     filter['location.city'] = new RegExp(city, 'i')
    if (q) filter.$or = [
      { title: new RegExp(q, 'i') },
      { description: new RegExp(q, 'i') },
      { skills: new RegExp(q, 'i') },
    ]

    const total     = await Provider.countDocuments(filter)
    const providers = await Provider.find(filter)
      .populate('user', 'name avatar city')
      .sort(sort)
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit))

    res.json({ success: true, total, page: parseInt(page), data: providers })
  } catch (err) { next(err) }
})

// GET /api/providers/nearby — geospatial
router.get('/nearby', async (req, res, next) => {
  try {
    const { lng, lat, radius = 10000 } = req.query // radius in meters
    const providers = await Provider.find({
      isApproved: true,
      'location.geo': {
        $near: { $geometry: { type: 'Point', coordinates: [parseFloat(lng), parseFloat(lat)] }, $maxDistance: parseInt(radius) }
      }
    }).populate('user', 'name avatar').limit(20)
    res.json({ success: true, data: providers })
  } catch (err) { next(err) }
})

// GET /api/providers/:id
router.get('/:id', async (req, res, next) => {
  try {
    const provider = await Provider.findById(req.params.id).populate('user', 'name avatar city phone')
    if (!provider) return res.status(404).json({ success: false, message: 'Provider not found' })
    const reviews = await Review.find({ provider: req.params.id }).populate('customer', 'name avatar').limit(10).sort('-createdAt')
    res.json({ success: true, data: { ...provider.toObject(), reviews } })
  } catch (err) { next(err) }
})

// PUT /api/providers/me — update own profile
router.put('/me', protect, authorize('provider'), async (req, res, next) => {
  try {
    const provider = await Provider.findOneAndUpdate(
      { user: req.user._id },
      { $set: req.body },
      { new: true, runValidators: true }
    ).populate('user', 'name avatar')
    res.json({ success: true, data: provider })
  } catch (err) { next(err) }
})

export default router

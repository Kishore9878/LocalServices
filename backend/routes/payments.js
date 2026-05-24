import express from 'express'
import { protect } from '../middleware/auth.js'
import Stripe from 'stripe'
import Booking from '../models/Booking.js'

const router = express.Router()

// Lazy init — don't crash server if key is missing/placeholder
let stripe
const getStripe = () => {
  const key = process.env.STRIPE_SECRET_KEY
  if (!key || key.includes('your_')) throw new Error('STRIPE_SECRET_KEY not configured')
  if (!stripe) stripe = new Stripe(key)
  return stripe
}

// POST /api/payments/create-intent — Stripe Payment Intent
router.post('/create-intent', protect, async (req, res, next) => {
  try {
    const { bookingId } = req.body
    const booking = await Booking.findById(bookingId)
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' })

    const intent = await getStripe().paymentIntents.create({
      amount: booking.pricing.total * 100, // paise
      currency: 'inr',
      metadata: { bookingId: bookingId.toString(), customerId: req.user._id.toString() },
    })

    res.json({ success: true, clientSecret: intent.client_secret })
  } catch (err) { next(err) }
})

// POST /api/payments/webhook — Stripe webhook
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  try {
    const sig   = req.headers['stripe-signature']
    const event = getStripe().webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET)

    if (event.type === 'payment_intent.succeeded') {
      const { bookingId } = event.data.object.metadata
      await Booking.findByIdAndUpdate(bookingId, {
        'payment.status': 'paid',
        'payment.transactionId': event.data.object.id,
        'payment.paidAt': new Date(),
      })
    }

    res.json({ received: true })
  } catch (err) {
    res.status(400).send(`Webhook Error: ${err.message}`)
  }
})

export default router

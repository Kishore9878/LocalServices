import mongoose from 'mongoose'

const bookingSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User',     required: true },
  provider: { type: mongoose.Schema.Types.ObjectId, ref: 'Provider', required: true },
  service:  { type: String, required: true },
  status: {
    type: String,
    enum: ['pending','confirmed','in_progress','completed','cancelled','disputed'],
    default: 'pending',
  },
  scheduledAt: { type: Date, required: true },
  completedAt: Date,
  address: {
    line1:   String,
    city:    String,
    pincode: String,
    coordinates: [Number],
  },
  notes:       String,
  pricing: {
    base:       { type: Number, required: true },
    platformFee:{ type: Number, default: 50 },
    tax:        { type: Number, default: 0 },
    total:      { type: Number, required: true },
    currency:   { type: String, default: 'INR' },
  },
  payment: {
    status:    { type: String, enum: ['pending','paid','refunded','failed'], default: 'pending' },
    method:    String,
    transactionId: String,
    paidAt:    Date,
  },
  isEmergency:  { type: Boolean, default: false },
  isRecurring:  { type: Boolean, default: false },
  recurringFreq:{ type: String, enum: ['daily','weekly','monthly'] },
  tracking: {
    providerLocation: { type: [Number], default: undefined },
    estimatedArrival: Date,
    arrivedAt:   Date,
    startedAt:   Date,
  },
  cancelReason:  String,
  disputeReason: String,
}, { timestamps: true })

bookingSchema.index({ customer: 1, status: 1 })
bookingSchema.index({ provider: 1, status: 1 })
bookingSchema.index({ scheduledAt: 1 })

export default mongoose.model('Booking', bookingSchema)

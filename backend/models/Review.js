import mongoose from 'mongoose'

const reviewSchema = new mongoose.Schema({
  booking:  { type: mongoose.Schema.Types.ObjectId, ref: 'Booking',  required: true },
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User',     required: true },
  provider: { type: mongoose.Schema.Types.ObjectId, ref: 'Provider', required: true },
  rating:   { type: Number, required: true, min: 1, max: 5 },
  comment:  { type: String, maxlength: 1000 },
  tags:     [String],
  aiSummary:{ type: String }, // AI-generated insight
  isFlagged:{ type: Boolean, default: false },
  flagReason: String,
  reply: {
    text:      String,
    repliedAt: Date,
  },
}, { timestamps: true })

reviewSchema.index({ provider: 1 })
reviewSchema.index({ customer: 1 })

export default mongoose.model('Review', reviewSchema)

// ── Chat Message ──────────────────────────────
const messageSchema = new mongoose.Schema({
  conversationId: { type: String, required: true, index: true },
  sender:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  receiver:  { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  content:   { type: String },
  type:      { type: String, enum: ['text','image','file','voice','system'], default: 'text' },
  mediaUrl:  String,
  isRead:    { type: Boolean, default: false },
  readAt:    Date,
}, { timestamps: true })

export const Message = mongoose.model('Message', messageSchema)

// ── Notification ──────────────────────────────
const notificationSchema = new mongoose.Schema({
  user:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title:   { type: String, required: true },
  body:    { type: String, required: true },
  type:    { type: String, enum: ['booking','payment','chat','review','system','ai'], default: 'system' },
  data:    { type: mongoose.Schema.Types.Mixed },
  isRead:  { type: Boolean, default: false },
  readAt:  Date,
}, { timestamps: true })

export const Notification = mongoose.model('Notification', notificationSchema)

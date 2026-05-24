import mongoose from 'mongoose'

const providerSchema = new mongoose.Schema({
  user:        { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  category:    { type: String, required: true },
  subCategory: [String],
  title:       { type: String, required: true },
  description: { type: String },
  skills:      [String],
  pricing: {
    type:   { type: String, enum: ['hourly','fixed','negotiable'], default: 'hourly' },
    min:    { type: Number, default: 0 },
    max:    { type: Number },
    currency: { type: String, default: 'INR' },
  },
  location: {
    city:     String,
    state:    String,
    pincode:  String,
    geo: {
      type:        { type: String, enum: ['Point'] },
      coordinates: { type: [Number] },  // [lng, lat]
    },
  },
  serviceRadius: { type: Number, default: 10 }, // km
  rating:       { type: Number, default: 0, min: 0, max: 5 },
  totalReviews: { type: Number, default: 0 },
  totalBookings:{ type: Number, default: 0 },
  responseTime: { type: Number, default: 30 }, // minutes avg
  availability: {
    days:  [{ type: String, enum: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'] }],
    start: { type: String, default: '09:00' },
    end:   { type: String, default: '18:00' },
  },
  portfolio:  [{ url: String, caption: String }],
  kyc: {
    status:   { type: String, enum: ['pending','submitted','verified','rejected'], default: 'pending' },
    aadhaar:  String,
    pan:      String,
    selfie:   String,
    verifiedAt: Date,
  },
  isApproved: { type: Boolean, default: false },
  isOnline:   { type: Boolean, default: false },
  earnings: {
    total:    { type: Number, default: 0 },
    thisMonth:{ type: Number, default: 0 },
    pending:  { type: Number, default: 0 },
  },
  stripe: { accountId: String },
  badges: [{ type: String }],
}, { timestamps: true })

providerSchema.index({ 'location.geo': '2dsphere' }, { sparse: true })
providerSchema.index({ category: 1, rating: -1 })
providerSchema.index({ 'location.city': 1 })

export default mongoose.model('Provider', providerSchema)

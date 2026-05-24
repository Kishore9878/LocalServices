import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

const userSchema = new mongoose.Schema({
  name:     { type: String, required: true, trim: true },
  email:    { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, minlength: 8, select: false },
  phone:    { type: String },
  role:     { type: String, enum: ['customer','provider','admin'], default: 'customer' },
  avatar:   { type: String, default: '' },
  city:     { type: String },
  bio:      { type: String, maxlength: 500 },
  isVerified:   { type: Boolean, default: false },
  isActive:     { type: Boolean, default: true },
  googleId:     { type: String, sparse: true },
  refreshToken: { type: String, select: false },
  fcmToken:     { type: String },
  preferences: {
    language:    { type: String, default: 'en' },
    darkMode:    { type: Boolean, default: true },
    notifications: { type: Boolean, default: true },
  },
  lastLogin: { type: Date },
}, { timestamps: true })

userSchema.pre('save', async function () {
  if (!this.isModified('password')) return
  this.password = await bcrypt.hash(this.password, 12)
})

userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password)
}

userSchema.methods.toJSON = function () {
  const obj = this.toObject()
  delete obj.password
  delete obj.refreshToken
  return obj
}

export default mongoose.model('User', userSchema)

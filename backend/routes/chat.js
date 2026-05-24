import express from 'express'
import { protect } from '../middleware/auth.js'
import { Message } from '../models/Review.js'

const router = express.Router()

// GET /api/chat/conversations
router.get('/conversations', protect, async (req, res, next) => {
  try {
    const userId = req.user._id.toString()
    const conversations = await Message.aggregate([
      { $match: { $or: [{ sender: req.user._id }, { receiver: req.user._id }] } },
      { $sort: { createdAt: -1 } },
      { $group: { _id: '$conversationId', lastMessage: { $first: '$$ROOT' }, unread: { $sum: { $cond: [{ $and: [{ $eq: ['$receiver', req.user._id] }, { $eq: ['$isRead', false] }] }, 1, 0] } } } },
      { $limit: 30 },
    ])
    res.json({ success: true, data: conversations })
  } catch (err) { next(err) }
})

// GET /api/chat/:conversationId/messages
router.get('/:conversationId/messages', protect, async (req, res, next) => {
  try {
    const messages = await Message.find({ conversationId: req.params.conversationId })
      .populate('sender', 'name avatar').sort('createdAt').limit(100)
    // Mark as read
    await Message.updateMany({ conversationId: req.params.conversationId, receiver: req.user._id, isRead: false }, { isRead: true, readAt: new Date() })
    res.json({ success: true, data: messages })
  } catch (err) { next(err) }
})

// POST /api/chat/:conversationId/messages
router.post('/:conversationId/messages', protect, async (req, res, next) => {
  try {
    const { receiverId, content, type = 'text', mediaUrl } = req.body
    const message = await Message.create({
      conversationId: req.params.conversationId,
      sender: req.user._id, receiver: receiverId,
      content, type, mediaUrl,
    })
    await message.populate('sender', 'name avatar')
    req.io?.to(`conv_${req.params.conversationId}`).emit('receive_message', message)
    res.status(201).json({ success: true, data: message })
  } catch (err) { next(err) }
})

export default router

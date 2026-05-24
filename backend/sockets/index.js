// Socket.io event handlers for real-time features

const onlineUsers = new Map() // userId -> socketId

export const initSockets = (io) => {
  io.on('connection', (socket) => {
    const userId = socket.handshake.query.userId

    if (userId) {
      onlineUsers.set(userId, socket.id)
      socket.join(`user_${userId}`)
      io.emit('user_online', { userId })
    }

    // ── Chat events ──────────────────────────────
    socket.on('join_conversation', ({ conversationId }) => {
      socket.join(`conv_${conversationId}`)
    })

    socket.on('send_message', async (data) => {
      const { conversationId, receiverId, message } = data
      // Broadcast to conversation room
      io.to(`conv_${conversationId}`).emit('receive_message', { ...message, conversationId })
      // Notify receiver if not in room
      const receiverSocketId = onlineUsers.get(receiverId)
      if (receiverSocketId) {
        io.to(receiverSocketId).emit('new_message_notification', { conversationId, message })
      }
    })

    socket.on('typing', ({ conversationId, userId: typingUser }) => {
      socket.to(`conv_${conversationId}`).emit('typing', { userId: typingUser })
    })

    socket.on('stop_typing', ({ conversationId }) => {
      socket.to(`conv_${conversationId}`).emit('stop_typing')
    })

    socket.on('message_read', ({ messageId, conversationId }) => {
      socket.to(`conv_${conversationId}`).emit('message_read', { messageId })
    })

    // ── Provider join room ──────────────────────
    socket.on('provider_join', ({ providerId }) => {
      socket.join(`provider_${providerId}`)
    })

    // ── Live location update ────────────────────
    socket.on('location_update', ({ bookingId, customerId, coordinates }) => {
      io.to(`user_${customerId}`).emit('provider_location', { bookingId, coordinates })
    })

    // ── Notifications ───────────────────────────
    socket.on('subscribe_notifications', ({ userId: uid }) => {
      socket.join(`notifications_${uid}`)
    })

    // ── Disconnect ──────────────────────────────
    socket.on('disconnect', () => {
      if (userId) {
        onlineUsers.delete(userId)
        io.emit('user_offline', { userId })
      }
    })
  })
}

export const sendNotification = (io, userId, notification) => {
  io.to(`notifications_${userId}`).emit('notification', notification)
}

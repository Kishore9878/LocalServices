import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Paperclip, Mic, Bot, Search, MoreVertical, Phone, Video, Zap } from 'lucide-react'
import { useAuthStore } from '../store/authStore'

const conversations = [
  { id: 1, name: 'Arjun Sharma',  role: 'Electrician',   avatar: '👨‍🔧', last: 'I\'ll be there at 4 PM.',      time: '4:30 PM', unread: 2 },
  { id: 2, name: 'Priya Nair',    role: 'Beauty Expert', avatar: '👩‍💼', last: 'Thank you for the booking!',   time: '2:10 PM', unread: 0 },
  { id: 3, name: 'AI Assistant',  role: 'LocalAI Bot',   avatar: '🤖', last: 'How can I help you today?',    time: '1:00 PM', unread: 1 },
]

const mockMessages = {
  1: [
    { id: 1, from: 'them', text: 'Hello! I received your booking request for electrical repair.', time: '3:45 PM' },
    { id: 2, from: 'me',   text: 'Hi Arjun! Yes, the main switch board is making a buzzing sound.', time: '3:46 PM' },
    { id: 3, from: 'them', text: 'Understood. I\'ll bring my complete toolkit. It sounds like a loose connection.', time: '3:48 PM' },
    { id: 4, from: 'me',   text: 'Great, should I be worried?', time: '3:49 PM' },
    { id: 5, from: 'them', text: 'Not immediately, but we should fix it today. I\'ll be there at 4 PM.', time: '4:30 PM' },
  ],
  3: [
    { id: 1, from: 'them', text: '👋 Hi! I\'m your LocalAI Assistant. I can help you find services, answer questions, and manage bookings.', time: '1:00 PM' },
    { id: 2, from: 'me',   text: 'Can you recommend a good plumber near me?', time: '1:01 PM' },
    { id: 3, from: 'them', text: '🔍 Based on your location and budget, I found 3 top-rated plumbers within 2km:\n\n1. **Deepak Patel** — 4.7★ · ₹350/hr · Available now\n2. **Suresh Kumar** — 4.6★ · ₹300/hr · Available tomorrow\n3. **Vijay Pipes** — 4.5★ · ₹280/hr · Available today\n\nWould you like me to book Deepak Patel directly?', time: '1:01 PM' },
  ],
}

export default function ChatPage() {
  const { user } = useAuthStore()
  const [activeConv, setActiveConv] = useState(conversations[0])
  const [messages, setMessages] = useState(mockMessages[1] || [])
  const [input, setInput] = useState('')
  const messagesEndRef = useRef(null)

  useEffect(() => {
    setMessages(mockMessages[activeConv.id] || [])
  }, [activeConv])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = () => {
    if (!input.trim()) return
    const newMsg = { id: Date.now(), from: 'me', text: input, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
    setMessages(prev => [...prev, newMsg])
    setInput('')

    // Simulate AI reply for AI conversation
    if (activeConv.id === 3) {
      setTimeout(() => {
        setMessages(prev => [...prev, {
          id: Date.now() + 1,
          from: 'them',
          text: '🤖 Processing your request with AI... I\'m analyzing your preferences and location to find the best match for you!',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }])
      }, 1000)
    }
  }

  return (
    <div className="flex h-screen bg-surface-900">
      {/* Sidebar */}
      <div className="w-80 border-r border-white/06 flex flex-col">
        <div className="p-5 border-b border-white/06">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-lg gradient-brand flex items-center justify-center">
              <Zap size={14} className="text-white" />
            </div>
            <span className="font-bold gradient-text">Messages</span>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" size={15} />
            <input placeholder="Search conversations…" className="input-glass pl-9 text-sm h-9" />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {conversations.map((conv) => (
            <button key={conv.id} onClick={() => setActiveConv(conv)}
              className={`w-full flex items-center gap-3 p-4 hover:bg-white/04 transition-all ${activeConv.id === conv.id ? 'bg-brand-500/08 border-l-2 border-brand-500' : ''}`}
            >
              <div className="w-11 h-11 rounded-2xl glass-light flex items-center justify-center text-xl flex-shrink-0">
                {conv.avatar}
              </div>
              <div className="flex-1 min-w-0 text-left">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-sm text-white">{conv.name}</p>
                  <span className="text-xs text-white/30">{conv.time}</span>
                </div>
                <p className="text-xs text-white/35 truncate mt-0.5">{conv.last}</p>
              </div>
              {conv.unread > 0 && (
                <span className="w-5 h-5 rounded-full gradient-brand flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                  {conv.unread}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Chat area */}
      <div className="flex-1 flex flex-col">
        {/* Chat header */}
        <div className="flex items-center justify-between p-5 border-b border-white/06 glass">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl glass-light flex items-center justify-center text-xl">
              {activeConv.avatar}
            </div>
            <div>
              <p className="font-semibold text-white">{activeConv.name}</p>
              <p className="text-xs text-green-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full" /> Online
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="w-9 h-9 glass rounded-xl flex items-center justify-center text-white/40 hover:text-white transition-all">
              <Phone size={16} />
            </button>
            <button className="w-9 h-9 glass rounded-xl flex items-center justify-center text-white/40 hover:text-white transition-all">
              <Video size={16} />
            </button>
            <button className="w-9 h-9 glass rounded-xl flex items-center justify-center text-white/40 hover:text-white transition-all">
              <MoreVertical size={16} />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <AnimatePresence>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.from === 'me' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.from !== 'me' && (
                  <div className="w-8 h-8 rounded-xl glass-light flex items-center justify-center text-sm mr-3 flex-shrink-0 mt-1">
                    {activeConv.avatar}
                  </div>
                )}
                <div className={`max-w-xs lg:max-w-md rounded-2xl px-4 py-3 ${
                  msg.from === 'me'
                    ? 'gradient-brand text-white rounded-br-sm'
                    : 'glass text-white/80 rounded-bl-sm'
                }`}>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                  <p className={`text-xs mt-1 ${msg.from === 'me' ? 'text-white/50' : 'text-white/30'}`}>{msg.time}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>

        {/* Input bar */}
        <div className="p-4 border-t border-white/06 glass">
          <div className="flex items-center gap-3">
            <button className="w-10 h-10 glass rounded-xl flex items-center justify-center text-white/40 hover:text-white transition-all">
              <Paperclip size={17} />
            </button>
            <div className="flex-1 relative">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Type a message…"
                className="input-glass pr-12 h-11"
              />
              {activeConv.id === 3 && (
                <Bot size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-400" />
              )}
            </div>
            <button className="w-10 h-10 glass rounded-xl flex items-center justify-center text-white/40 hover:text-white transition-all">
              <Mic size={17} />
            </button>
            <button onClick={sendMessage}
              className="w-10 h-10 gradient-brand rounded-xl flex items-center justify-center text-white hover:opacity-90 transition-all glow-brand">
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

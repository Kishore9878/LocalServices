import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Star, MapPin, Clock, Shield, MessageSquare, Calendar, ArrowLeft, CheckCircle } from 'lucide-react'
import Navbar from '../components/layout/Navbar'

const MOCK = {
  1: { name: 'Arjun Sharma', role: 'Master Electrician', rating: 4.9, reviews: 312, price: '₹400/hr', city: 'Mumbai', img: '👨‍🔧', tags: ['Wiring','AC Repair','Panel','Lighting'], bio: 'Licensed electrician with 10+ years experience. Specializes in residential and commercial electrical work. Certified by Maharashtra Electrical Board.', completedJobs: 428, responseTime: '< 30 min', badge: 'Top Rated' },
}

export default function ProviderProfile() {
  const { id } = useParams()
  const navigate = useNavigate()
  const provider = MOCK[id] || MOCK[1]

  return (
    <div className="min-h-screen bg-surface-900">
      <Navbar />
      <div className="pt-24 pb-20 container">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-white/50 hover:text-white mb-8 transition-colors">
          <ArrowLeft size={16} /> Back to services
        </button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile card */}
          <div className="lg:col-span-1">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass-card rounded-3xl p-8 text-center sticky top-28">
              <div className="w-24 h-24 rounded-3xl glass-light flex items-center justify-center text-5xl mx-auto mb-4">
                {provider.img}
              </div>
              <span className="badge badge-brand mb-3">{provider.badge}</span>
              <h1 className="text-2xl font-bold text-white mb-1">{provider.name}</h1>
              <p className="text-white/40 mb-4">{provider.role}</p>

              <div className="flex items-center justify-center gap-2 mb-6">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} className={i < Math.floor(provider.rating) ? 'star fill-current' : 'text-white/20'} />
                  ))}
                </div>
                <span className="font-bold text-white">{provider.rating}</span>
                <span className="text-white/30 text-sm">({provider.reviews} reviews)</span>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-6">
                {[
                  { label: 'Jobs',     value: provider.completedJobs },
                  { label: 'Rating',   value: provider.rating },
                  { label: 'Response', value: provider.responseTime },
                ].map((s) => (
                  <div key={s.label} className="glass rounded-xl p-3 text-center">
                    <p className="font-bold text-white text-sm">{s.value}</p>
                    <p className="text-xs text-white/30 mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>

              <button onClick={() => navigate(`/book/${id}`)} className="btn-primary w-full justify-center mb-3">
                <Calendar size={16} /> Book Now
              </button>
              <button onClick={() => navigate('/chat')} className="btn-secondary w-full justify-center">
                <MessageSquare size={16} /> Send Message
              </button>
            </motion.div>
          </div>

          {/* Details */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card-dark rounded-3xl p-8">
              <h2 className="font-bold text-white text-lg mb-4 flex items-center gap-2">
                <Shield size={18} className="text-brand-400" /> About
              </h2>
              <p className="text-white/55 leading-relaxed">{provider.bio}</p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card-dark rounded-3xl p-8">
              <h2 className="font-bold text-white text-lg mb-4">Services Offered</h2>
              <div className="flex flex-wrap gap-2">
                {provider.tags.map((tag) => (
                  <span key={tag} className="badge badge-brand">{tag}</span>
                ))}
              </div>
            </motion.div>

            {/* Reviews */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card-dark rounded-3xl p-8">
              <h2 className="font-bold text-white text-lg mb-6">Customer Reviews</h2>
              <div className="space-y-4">
                {[
                  { user: 'Rohan M.', rating: 5, comment: 'Excellent work! Fixed my wiring issue in under an hour. Very professional and clean.', date: 'May 20' },
                  { user: 'Anita K.', rating: 5, comment: 'Highly recommend! Arjun was punctual, explained everything clearly and charged fairly.', date: 'May 15' },
                  { user: 'Dev S.',   rating: 4, comment: 'Good service, arrived slightly late but did a thorough job on AC wiring.', date: 'May 10' },
                ].map((r, i) => (
                  <div key={i} className="glass rounded-2xl p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl gradient-brand flex items-center justify-center text-sm font-bold">{r.user[0]}</div>
                        <span className="font-semibold text-white text-sm">{r.user}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, j) => (
                          <Star key={j} size={12} className={j < r.rating ? 'star fill-current' : 'text-white/20'} />
                        ))}
                        <span className="text-xs text-white/30 ml-2">{r.date}</span>
                      </div>
                    </div>
                    <p className="text-sm text-white/55 leading-relaxed">{r.comment}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

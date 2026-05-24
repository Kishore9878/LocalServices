import { useNavigate, useParams } from 'react-router-dom'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin, CreditCard, ArrowLeft, CheckCircle, Zap } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import toast from 'react-hot-toast'

const timeSlots = ['9:00 AM','10:00 AM','11:00 AM','12:00 PM','2:00 PM','3:00 PM','4:00 PM','5:00 PM']

export default function BookingPage() {
  const { providerId } = useParams()
  const navigate = useNavigate()
  const [step, setStep]       = useState(1)
  const [date, setDate]       = useState('')
  const [slot, setSlot]       = useState('')
  const [address, setAddress] = useState('')
  const [notes, setNotes]     = useState('')
  const [loading, setLoading] = useState(false)

  const handleBook = async () => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    setLoading(false)
    setStep(3)
    toast.success('Booking confirmed! 🎉')
  }

  return (
    <div className="min-h-screen bg-surface-900">
      <Navbar />
      <div className="pt-24 pb-20 container max-w-2xl">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-white/50 hover:text-white mb-8 transition-colors">
          <ArrowLeft size={16} /> Back
        </button>

        {/* Progress steps */}
        <div className="flex items-center gap-2 mb-10">
          {['Choose Time','Details & Payment','Confirmed'].map((label, i) => (
            <div key={label} className="flex items-center gap-2 flex-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                step > i + 1 ? 'gradient-brand text-white' : step === i + 1 ? 'gradient-brand text-white' : 'glass text-white/30'
              }`}>
                {step > i + 1 ? <CheckCircle size={16} /> : i + 1}
              </div>
              <span className={`text-xs font-medium flex-1 ${step >= i + 1 ? 'text-white' : 'text-white/30'}`}>{label}</span>
              {i < 2 && <div className={`h-px flex-1 transition-all ${step > i + 1 ? 'bg-brand-500' : 'bg-white/10'}`} />}
            </div>
          ))}
        </div>

        <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card rounded-3xl p-8">
          {step === 1 && (
            <div>
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Calendar size={20} className="text-brand-400" /> Select Date & Time
              </h2>
              <div className="mb-6">
                <label className="text-xs text-white/50 mb-2 block">Preferred Date</label>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="input-glass" />
              </div>
              <div>
                <label className="text-xs text-white/50 mb-3 block">Available Time Slots</label>
                <div className="grid grid-cols-4 gap-2">
                  {timeSlots.map((t) => (
                    <button key={t} onClick={() => setSlot(t)}
                      className={`p-2.5 rounded-xl text-sm font-medium transition-all ${
                        slot === t ? 'gradient-brand text-white' : 'glass text-white/50 hover:text-white hover:bg-white/08'
                      }`}
                    >{t}</button>
                  ))}
                </div>
              </div>
              <button onClick={() => { if (!date || !slot) return toast.error('Please select date and time'); setStep(2) }}
                className="btn-primary w-full justify-center mt-8">
                Continue
              </button>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <MapPin size={20} className="text-brand-400" /> Your Details
              </h2>
              <div className="space-y-4 mb-6">
                <div>
                  <label className="text-xs text-white/50 mb-2 block">Service Address</label>
                  <input value={address} onChange={(e) => setAddress(e.target.value)}
                    placeholder="Flat no., Street, City…" className="input-glass" />
                </div>
                <div>
                  <label className="text-xs text-white/50 mb-2 block">Notes for Provider (optional)</label>
                  <textarea value={notes} onChange={(e) => setNotes(e.target.value)}
                    placeholder="Describe the problem in detail…" rows={3}
                    className="input-glass resize-none" />
                </div>
              </div>

              <div className="glass rounded-2xl p-5 mb-6">
                <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
                  <CreditCard size={16} className="text-brand-400" /> Booking Summary
                </h3>
                <div className="space-y-2 text-sm">
                  {[['Date', date], ['Time', slot], ['Service', 'Electrical Repair'], ['Provider', 'Arjun Sharma'], ['Rate', '₹400/hr']].map(([k,v]) => (
                    <div key={k} className="flex justify-between text-white/50">
                      <span>{k}</span><span className="text-white font-medium">{v}</span>
                    </div>
                  ))}
                  <div className="divider my-3" />
                  <div className="flex justify-between font-bold text-white">
                    <span>Platform fee</span><span>₹50</span>
                  </div>
                </div>
              </div>

              <button onClick={handleBook} disabled={!address || loading}
                className="btn-primary w-full justify-center disabled:opacity-50">
                {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><CreditCard size={16} /> Confirm & Pay</>}
              </button>
            </div>
          )}

          {step === 3 && (
            <div className="text-center py-8">
              <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={40} className="text-green-400" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-3">Booking Confirmed! 🎉</h2>
              <p className="text-white/50 mb-2">Your booking has been sent to <strong className="text-white">Arjun Sharma</strong></p>
              <p className="text-white/40 text-sm mb-8">You'll receive confirmation within 15 minutes</p>
              <div className="flex gap-3 justify-center">
                <button onClick={() => navigate('/dashboard')} className="btn-primary">Go to Dashboard</button>
                <button onClick={() => navigate('/chat')} className="btn-secondary">Message Provider</button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

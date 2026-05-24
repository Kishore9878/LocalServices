import { useState } from 'react'
import { motion } from 'framer-motion'
import { User, Mail, Phone, MapPin, Camera, Save, Zap } from 'lucide-react'
import { useAuthStore } from '../store/authStore'
import Navbar from '../components/layout/Navbar'
import toast from 'react-hot-toast'

export default function ProfilePage() {
  const { user, updateUser } = useAuthStore()
  const [form, setForm] = useState({
    name: user?.name || '', email: user?.email || '',
    phone: user?.phone || '', city: user?.city || '',
    bio: user?.bio || '',
  })

  const handleSave = async (e) => {
    e.preventDefault()
    updateUser(form)
    toast.success('Profile updated!')
  }

  return (
    <div className="min-h-screen bg-surface-900">
      <Navbar />
      <div className="pt-24 pb-20 container max-w-2xl">
        <h1 className="text-2xl font-bold text-white mb-8">My Profile</h1>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-3xl p-8">
          {/* Avatar */}
          <div className="flex items-center gap-5 mb-8">
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl gradient-brand flex items-center justify-center text-3xl font-bold">
                {form.name?.[0] || 'U'}
              </div>
              <button className="absolute -bottom-2 -right-2 w-8 h-8 gradient-brand rounded-lg flex items-center justify-center">
                <Camera size={14} className="text-white" />
              </button>
            </div>
            <div>
              <h2 className="font-bold text-white text-lg">{form.name}</h2>
              <span className="badge badge-brand text-xs capitalize">{user?.role || 'Customer'}</span>
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-5">
            {[
              { key: 'name',  icon: User,  label: 'Full Name',    type: 'text',  placeholder: 'Your full name' },
              { key: 'email', icon: Mail,  label: 'Email',        type: 'email', placeholder: 'your@email.com' },
              { key: 'phone', icon: Phone, label: 'Phone Number', type: 'tel',   placeholder: '+91 98765 43210' },
              { key: 'city',  icon: MapPin,label: 'City',         type: 'text',  placeholder: 'Mumbai, Delhi…' },
            ].map(({ key, icon: Icon, label, type, placeholder }) => (
              <div key={key}>
                <label className="text-xs text-white/50 mb-2 block">{label}</label>
                <div className="relative">
                  <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={16} />
                  <input type={type} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    placeholder={placeholder} className="input-glass pl-11" />
                </div>
              </div>
            ))}

            <div>
              <label className="text-xs text-white/50 mb-2 block">Bio (optional)</label>
              <textarea value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })}
                placeholder="Tell us about yourself…" rows={3} className="input-glass resize-none" />
            </div>

            <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              className="btn-primary w-full justify-center">
              <Save size={16} /> Save Changes
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  )
}

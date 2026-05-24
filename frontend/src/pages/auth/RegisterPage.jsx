import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Zap, Mail, Lock, User, Phone, Eye, EyeOff, ArrowRight, Briefcase, UserCheck } from 'lucide-react'
import { useAuthStore } from '../../store/authStore'
import toast from 'react-hot-toast'

const roles = [
  { id: 'customer', label: 'Customer',         icon: UserCheck,  desc: 'Book local services' },
  { id: 'provider', label: 'Service Provider', icon: Briefcase,  desc: 'Offer your skills' },
]

export default function RegisterPage() {
  const [searchParams] = useSearchParams()
  const [role, setRole] = useState(searchParams.get('role') || 'customer')
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' })
  const [showPass, setShowPass] = useState(false)
  const { register, isLoading } = useAuthStore()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.password !== form.confirmPassword) return toast.error('Passwords do not match')
    const result = await register({ ...form, role })
    if (result.success) {
      toast.success('Account created successfully! 🎉')
      navigate(role === 'provider' ? '/provider/dashboard' : '/dashboard')
    } else {
      toast.error(result.error)
    }
  }

  const change = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  return (
    <div className="min-h-screen gradient-mesh flex items-center justify-center p-4 py-12">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="w-9 h-9 rounded-xl gradient-brand flex items-center justify-center glow-brand">
            <Zap size={18} className="text-white" />
          </div>
          <span className="font-bold text-xl gradient-text">LocalAI Connect</span>
        </Link>

        <div className="glass-card rounded-3xl p-8">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-white mb-2">Create your account</h1>
            <p className="text-white/40 text-sm">Start in seconds — no credit card required</p>
          </div>

          {/* Role selector */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {roles.map((r) => (
              <button key={r.id} type="button" onClick={() => setRole(r.id)}
                className={`p-4 rounded-2xl border text-left transition-all ${
                  role === r.id
                    ? 'bg-brand-500/15 border-brand-500/50 text-white'
                    : 'glass border-white/08 text-white/50 hover:border-white/20'
                }`}
              >
                <r.icon size={20} className={role === r.id ? 'text-brand-400 mb-2' : 'text-white/30 mb-2'} />
                <p className="font-semibold text-sm">{r.label}</p>
                <p className="text-xs opacity-60 mt-0.5">{r.desc}</p>
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {[
              { key: 'name',    icon: User,  type: 'text',     placeholder: 'Full name' },
              { key: 'email',   icon: Mail,  type: 'email',    placeholder: 'Email address' },
              { key: 'phone',   icon: Phone, type: 'tel',      placeholder: 'Phone number' },
            ].map(({ key, icon: Icon, type, placeholder }) => (
              <div key={key} className="relative">
                <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={16} />
                <input type={type} value={form[key]} onChange={change(key)} placeholder={placeholder}
                  className="input-glass pl-11" required />
              </div>
            ))}

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={16} />
              <input type={showPass ? 'text' : 'password'} value={form.password} onChange={change('password')}
                placeholder="Create password (min 8 chars)" className="input-glass pl-11 pr-11" required minLength={8} />
              <button type="button" onClick={() => setShowPass(!showPass)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60">
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={16} />
              <input type="password" value={form.confirmPassword} onChange={change('confirmPassword')}
                placeholder="Confirm password" className="input-glass pl-11" required />
            </div>

            <p className="text-xs text-white/30 leading-relaxed">
              By signing up, you agree to our{' '}
              <a href="#" className="text-brand-400">Terms of Service</a> and{' '}
              <a href="#" className="text-brand-400">Privacy Policy</a>.
            </p>

            <motion.button type="submit" disabled={isLoading}
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              className="btn-primary w-full justify-center disabled:opacity-50">
              {isLoading
                ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                : <><span>Create account</span><ArrowRight size={16} /></>
              }
            </motion.button>
          </form>

          <p className="text-center text-sm text-white/40 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-brand-400 hover:text-brand-300 font-medium">Sign in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}

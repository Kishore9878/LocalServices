import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Zap, Mail, Lock, Eye, EyeOff, ArrowRight, Globe } from 'lucide-react'
import { useAuthStore } from '../../store/authStore'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const { login, isLoading } = useAuthStore()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const result = await login(form)
    if (result.success) {
      toast.success(`Welcome back, ${result.user.name}!`)
      const redirects = { admin: '/admin', provider: '/provider/dashboard', customer: '/dashboard' }
      navigate(redirects[result.user.role] || '/dashboard')
    } else {
      toast.error(result.error)
    }
  }

  return (
    <div className="min-h-screen gradient-mesh flex items-center justify-center p-4">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="w-9 h-9 rounded-xl gradient-brand flex items-center justify-center glow-brand">
            <Zap size={18} className="text-white" />
          </div>
          <span className="font-bold text-xl gradient-text">LocalAI Connect</span>
        </Link>

        <div className="glass-card rounded-3xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-white mb-2">Welcome back</h1>
            <p className="text-white/40 text-sm">Sign in to your account</p>
          </div>

          {/* Google OAuth button */}
          <button className="w-full flex items-center justify-center gap-3 glass-light rounded-xl py-3 mb-6 hover:bg-white/10 transition-all border border-white/10">
            <Globe size={18} className="text-white/70" />
            <span className="text-sm font-medium text-white/70">Continue with Google</span>
          </button>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 divider" />
            <span className="text-white/30 text-xs">or continue with email</span>
            <div className="flex-1 divider" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-medium text-white/50 mb-2 block">Email address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={16} />
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="input-glass pl-11"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-xs font-medium text-white/50">Password</label>
                <a href="#" className="text-xs text-brand-400 hover:text-brand-300">Forgot password?</a>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={16} />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="Your password"
                  className="input-glass pl-11 pr-11"
                  required
                />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <motion.button
              type="submit"
              disabled={isLoading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary w-full justify-center mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <><span>Sign in</span><ArrowRight size={16} /></>
              )}
            </motion.button>
          </form>

          <p className="text-center text-sm text-white/40 mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-brand-400 hover:text-brand-300 font-medium">Create one free</Link>
          </p>
        </div>

        {/* Demo credentials */}
        <div className="mt-6 glass rounded-2xl p-4">
          <p className="text-xs text-white/40 text-center mb-3 font-medium">Demo Credentials</p>
          <div className="grid grid-cols-3 gap-2 text-xs">
            {[
              { role: 'Customer', email: 'customer@demo.com' },
              { role: 'Provider', email: 'provider@demo.com' },
              { role: 'Admin', email: 'admin@demo.com' },
            ].map((d) => (
              <button key={d.role} onClick={() => setForm({ email: d.email, password: 'demo123' })}
                className="glass-light rounded-lg p-2 hover:bg-brand-500/10 transition-all text-center">
                <p className="text-white/60 font-medium">{d.role}</p>
                <p className="text-white/30 mt-0.5 truncate">{d.email}</p>
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Zap, Menu, X, ChevronDown, Bell, User, LogOut, Settings, LayoutDashboard } from 'lucide-react'
import { useAuthStore } from '../../store/authStore'

const navLinks = [
  { label: 'Services', href: '/services' },
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'About', href: '/#about' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const { user, isAuthenticated, logout } = useAuthStore()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/')
    setUserMenuOpen(false)
  }

  const dashboardPath = user?.role === 'admin' ? '/admin' : user?.role === 'provider' ? '/provider/dashboard' : '/dashboard'

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className={`mx-auto max-w-7xl px-6 transition-all duration-500 ${
          scrolled ? 'glass rounded-2xl mx-4' : ''
        }`}>
          <div className="flex items-center justify-between h-14">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg gradient-brand flex items-center justify-center glow-brand group-hover:scale-110 transition-transform">
                <Zap size={16} className="text-white" />
              </div>
              <span className="font-bold text-lg gradient-text">LocalAI Connect</span>
            </Link>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-white/60 hover:text-white hover:bg-white/06 transition-all duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right side */}
            <div className="flex items-center gap-3">
              {isAuthenticated ? (
                <div className="relative">
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-2 glass-light rounded-xl px-3 py-2 hover:bg-white/10 transition-all"
                  >
                    <div className="w-7 h-7 rounded-full gradient-brand flex items-center justify-center text-xs font-bold">
                      {user?.name?.[0]?.toUpperCase() || 'U'}
                    </div>
                    <span className="text-sm font-medium hidden sm:block">{user?.name?.split(' ')[0]}</span>
                    <ChevronDown size={14} className="text-white/50" />
                  </button>

                  <AnimatePresence>
                    {userMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 top-full mt-2 w-52 glass-card rounded-xl overflow-hidden shadow-2xl"
                      >
                        <div className="p-3 border-b border-white/08">
                          <p className="text-sm font-semibold text-white">{user?.name}</p>
                          <p className="text-xs text-white/40">{user?.email}</p>
                        </div>
                        <div className="p-2">
                          <Link to={dashboardPath} onClick={() => setUserMenuOpen(false)}
                            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-white/70 hover:bg-brand-500/10 hover:text-white transition-all">
                            <LayoutDashboard size={15} /> Dashboard
                          </Link>
                          <Link to="/profile" onClick={() => setUserMenuOpen(false)}
                            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-white/70 hover:bg-brand-500/10 hover:text-white transition-all">
                            <User size={15} /> Profile
                          </Link>
                          <Link to="/settings" onClick={() => setUserMenuOpen(false)}
                            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-white/70 hover:bg-brand-500/10 hover:text-white transition-all">
                            <Settings size={15} /> Settings
                          </Link>
                          <button onClick={handleLogout}
                            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-red-400 hover:bg-red-500/10 transition-all">
                            <LogOut size={15} /> Logout
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <>
                  <Link to="/login" className="btn-secondary text-sm py-2 px-4 hidden sm:flex">Sign in</Link>
                  <Link to="/register" className="btn-primary text-sm py-2 px-4">Get started</Link>
                </>
              )}

              {/* Mobile menu button */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 rounded-lg glass-light text-white/70 hover:text-white"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mx-4 mt-2 glass rounded-2xl overflow-hidden"
            >
              <div className="p-4 flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link key={link.label} to={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="px-4 py-3 rounded-xl text-sm font-medium text-white/70 hover:bg-white/08 hover:text-white transition-all">
                    {link.label}
                  </Link>
                ))}
                {!isAuthenticated && (
                  <div className="flex gap-2 pt-2">
                    <Link to="/login" className="btn-secondary flex-1 justify-center text-sm py-2">Sign in</Link>
                    <Link to="/register" className="btn-primary flex-1 justify-center text-sm py-2">Get started</Link>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Backdrop for user menu */}
      {userMenuOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} />
      )}
    </>
  )
}

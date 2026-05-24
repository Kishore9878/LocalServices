import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  LayoutDashboard, Calendar, MessageSquare, Heart, Settings, LogOut,
  Bell, TrendingUp, Star, Clock, MapPin, ChevronRight, Zap, Bot,
  Search, Filter, CheckCircle, XCircle
} from 'lucide-react'
import { useAuthStore } from '../../store/authStore'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const spendData = [
  { month: 'Jan', amount: 1200 }, { month: 'Feb', amount: 800 },
  { month: 'Mar', amount: 2200 }, { month: 'Apr', amount: 1800 },
  { month: 'May', amount: 900 },  { month: 'Jun', amount: 3100 },
]

const recentBookings = [
  { id: 1, service: 'Home Cleaning',    provider: 'Sunita Sharma',   status: 'completed', date: 'May 20', amount: '₹799',  icon: '🧹' },
  { id: 2, service: 'AC Repair',        provider: 'Raj Electronics', status: 'upcoming',  date: 'May 25', amount: '₹1200', icon: '❄️' },
  { id: 3, service: 'Math Tutoring',    provider: 'Priya Iyer',      status: 'completed', date: 'May 18', amount: '₹500',  icon: '📚' },
  { id: 4, service: 'Plumbing Fix',     provider: 'Arjun Pipes',     status: 'cancelled', date: 'May 15', amount: '₹350',  icon: '🔧' },
]

const aiInsights = [
  { text: 'Your cleaner Sunita has 3 slots available this weekend.', cta: 'Book now' },
  { text: 'Based on your history, you typically book AC service in May.', cta: 'Pre-book' },
  { text: 'New top-rated tutors available near you for JEE prep.', cta: 'Explore' },
]

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard',   path: '/dashboard' },
  { icon: Calendar,         label: 'Bookings',    path: '/bookings' },
  { icon: MessageSquare,    label: 'Messages',    path: '/chat',    badge: 3 },
  { icon: Heart,            label: 'Favorites',   path: '/favorites' },
  { icon: Settings,         label: 'Settings',    path: '/settings' },
]

const statusConfig = {
  completed: { label: 'Completed', color: 'badge-success', icon: CheckCircle },
  upcoming:  { label: 'Upcoming',  color: 'badge-brand',   icon: Clock },
  cancelled: { label: 'Cancelled', color: 'badge-danger',  icon: XCircle },
}

export default function CustomerDashboard() {
  const { user, logout } = useAuthStore()
  const [activePage, setActivePage] = useState('Dashboard')

  return (
    <div className="flex min-h-screen bg-surface-900">
      {/* Sidebar */}
      <aside className="sidebar">
        <Link to="/" className="flex items-center gap-2 mb-8 px-2">
          <div className="w-8 h-8 rounded-lg gradient-brand flex items-center justify-center">
            <Zap size={15} className="text-white" />
          </div>
          <span className="font-bold gradient-text">LocalAI</span>
        </Link>

        {/* User card */}
        <div className="glass rounded-2xl p-3 mb-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-brand flex items-center justify-center text-lg font-bold">
            {user?.name?.[0] || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm text-white truncate">{user?.name || 'Customer'}</p>
            <p className="text-xs text-white/35 truncate">{user?.email}</p>
          </div>
        </div>

        <nav className="space-y-1 flex-1">
          {navItems.map(({ icon: Icon, label, path, badge }) => (
            <Link key={label} to={path}
              className={`sidebar-link ${activePage === label ? 'active' : ''}`}
              onClick={() => setActivePage(label)}
            >
              <Icon size={18} />
              <span>{label}</span>
              {badge && (
                <span className="ml-auto badge badge-brand text-xs px-2 py-0.5">{badge}</span>
              )}
            </Link>
          ))}
        </nav>

        <button onClick={logout} className="sidebar-link mt-4 text-red-400 hover:bg-red-500/10 w-full">
          <LogOut size={18} /> Logout
        </button>
      </aside>

      {/* Main content */}
      <main className="ml-[260px] flex-1 p-8">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Good evening, {user?.name?.split(' ')[0]} 👋
            </h1>
            <p className="text-white/40 text-sm mt-1">Here's what's happening with your bookings</p>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/services" className="btn-primary text-sm py-2 px-4">
              <Search size={15} /> Find a Pro
            </Link>
            <button className="relative w-10 h-10 glass rounded-xl flex items-center justify-center hover:bg-white/08 transition-all">
              <Bell size={18} className="text-white/60" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-400 rounded-full" />
            </button>
          </div>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Bookings',  value: '24',    icon: Calendar,    color: '#6366f1', change: '+3 this month' },
            { label: 'Amount Spent',    value: '₹8.4k', icon: TrendingUp,  color: '#10b981', change: '+₹1.2k vs last' },
            { label: 'Saved Providers', value: '12',    icon: Heart,       color: '#ec4899', change: '2 new this week' },
            { label: 'Avg. Rating Given',value: '4.7',  icon: Star,        color: '#f59e0b', change: 'Above average' },
          ].map((stat) => (
            <motion.div key={stat.label} whileHover={{ y: -3 }} className="glass-card rounded-2xl p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: `${stat.color}20` }}>
                  <stat.icon size={20} style={{ color: stat.color }} />
                </div>
              </div>
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-white/40">{stat.label}</div>
              <div className="text-xs text-green-400 mt-1">{stat.change}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Spend chart */}
          <div className="lg:col-span-2 card-dark rounded-2xl p-6">
            <h3 className="font-semibold text-white mb-6 flex items-center gap-2">
              <TrendingUp size={18} className="text-brand-400" /> Spending Overview
            </h3>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={spendData}>
                <defs>
                  <linearGradient id="spendGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.2)" tick={{ fontSize: 12 }} />
                <YAxis stroke="rgba(255,255,255,0.2)" tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(99,102,241,0.3)', borderRadius: '12px', color: '#f0f4ff' }}
                  formatter={(v) => [`₹${v}`, 'Spent']}
                />
                <Area type="monotone" dataKey="amount" stroke="#6366f1" fill="url(#spendGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* AI Insights */}
          <div className="card-dark rounded-2xl p-6">
            <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
              <Bot size={18} className="text-brand-400" /> AI Insights
            </h3>
            <div className="space-y-4">
              {aiInsights.map((insight, i) => (
                <div key={i} className="glass rounded-xl p-4">
                  <p className="text-sm text-white/60 leading-relaxed mb-3">{insight.text}</p>
                  <button className="text-xs text-brand-400 hover:text-brand-300 font-semibold flex items-center gap-1">
                    {insight.cta} <ChevronRight size={12} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent bookings */}
        <div className="card-dark rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-white flex items-center gap-2">
              <Calendar size={18} className="text-brand-400" /> Recent Bookings
            </h3>
            <Link to="/bookings" className="text-sm text-brand-400 hover:text-brand-300 flex items-center gap-1">
              View all <ChevronRight size={14} />
            </Link>
          </div>

          <div className="space-y-3">
            {recentBookings.map((booking) => {
              const status = statusConfig[booking.status]
              return (
                <motion.div key={booking.id} whileHover={{ x: 4 }}
                  className="flex items-center gap-4 glass rounded-xl p-4">
                  <div className="text-2xl">{booking.icon}</div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-white text-sm">{booking.service}</p>
                    <p className="text-xs text-white/40">{booking.provider} · {booking.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-white text-sm">{booking.amount}</p>
                    <span className={`badge ${status.color} text-xs mt-1`}>{status.label}</span>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </main>
    </div>
  )
}

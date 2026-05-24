import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  LayoutDashboard, Calendar, MessageSquare, BarChart2, Settings, LogOut,
  TrendingUp, Star, Clock, Users, DollarSign, CheckCircle, Bell, Zap,
  ChevronRight, Bot, ArrowUpRight
} from 'lucide-react'
import { useAuthStore } from '../../store/authStore'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell
} from 'recharts'

const earningsData = [
  { day: 'Mon', earnings: 2400 }, { day: 'Tue', earnings: 1398 },
  { day: 'Wed', earnings: 3800 }, { day: 'Thu', earnings: 3908 },
  { day: 'Fri', earnings: 4800 }, { day: 'Sat', earnings: 5200 },
  { day: 'Sun', earnings: 3100 },
]

const bookingRequests = [
  { id: 1, customer: 'Rahul K.',   service: 'Electrical Wiring',  time: 'Today 4 PM',    price: '₹1,800', urgent: true  },
  { id: 2, customer: 'Meera S.',   service: 'Fan Installation',   time: 'Tomorrow 10 AM', price: '₹600',  urgent: false },
  { id: 3, customer: 'Aakash P.',  service: 'Switch Board Fix',   time: 'May 26 2 PM',   price: '₹450',   urgent: false },
]

const navItems = [
  { icon: LayoutDashboard, label: 'Overview',  path: '/provider/dashboard' },
  { icon: Calendar,        label: 'Bookings',  path: '/provider/bookings', badge: 3 },
  { icon: MessageSquare,   label: 'Chat',      path: '/chat' },
  { icon: BarChart2,       label: 'Analytics', path: '/provider/analytics' },
  { icon: Settings,        label: 'Settings',  path: '/settings' },
]

const PIE_COLORS = ['#6366f1', '#ec4899', '#10b981', '#f59e0b']

export default function ProviderDashboard() {
  const { user, logout } = useAuthStore()

  return (
    <div className="flex min-h-screen bg-surface-900">
      <aside className="sidebar">
        <Link to="/" className="flex items-center gap-2 mb-8 px-2">
          <div className="w-8 h-8 rounded-lg gradient-brand flex items-center justify-center">
            <Zap size={15} className="text-white" />
          </div>
          <span className="font-bold gradient-text">LocalAI</span>
        </Link>

        <div className="glass rounded-2xl p-3 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-brand flex items-center justify-center font-bold">
              {user?.name?.[0] || 'P'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm text-white truncate">{user?.name || 'Provider'}</p>
              <div className="flex items-center gap-1 mt-0.5">
                <span className="w-2 h-2 bg-green-400 rounded-full" />
                <span className="text-xs text-green-400">Available</span>
              </div>
            </div>
          </div>
        </div>

        <nav className="space-y-1">
          {navItems.map(({ icon: Icon, label, path, badge }) => (
            <Link key={label} to={path} className="sidebar-link">
              <Icon size={18} /> <span>{label}</span>
              {badge && <span className="ml-auto badge badge-brand text-xs">{badge}</span>}
            </Link>
          ))}
        </nav>
        <button onClick={logout} className="sidebar-link mt-4 text-red-400 hover:bg-red-500/10 w-full">
          <LogOut size={18} /> Logout
        </button>
      </aside>

      <main className="ml-[260px] flex-1 p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">Provider Dashboard</h1>
            <p className="text-white/40 text-sm mt-1">Track your performance and manage bookings</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative w-10 h-10 glass rounded-xl flex items-center justify-center">
              <Bell size={18} className="text-white/60" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-400 rounded-full" />
            </button>
          </div>
        </div>

        {/* KPI cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Today's Earnings", value: '₹3,850', icon: DollarSign, color: '#10b981', change: '+12% vs yesterday' },
            { label: 'Active Bookings',  value: '8',      icon: Calendar,   color: '#6366f1', change: '3 pending approval' },
            { label: 'Avg. Rating',      value: '4.9★',   icon: Star,       color: '#f59e0b', change: '231 total reviews' },
            { label: 'Response Rate',    value: '98%',    icon: Clock,      color: '#ec4899', change: 'Excellent rank' },
          ].map((stat) => (
            <motion.div key={stat.label} whileHover={{ y: -3 }} className="glass-card rounded-2xl p-5">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                style={{ background: `${stat.color}20` }}>
                <stat.icon size={20} style={{ color: stat.color }} />
              </div>
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-white/40">{stat.label}</div>
              <div className="text-xs text-green-400 mt-1">{stat.change}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Earnings chart */}
          <div className="lg:col-span-2 card-dark rounded-2xl p-6">
            <h3 className="font-semibold text-white mb-6 flex items-center gap-2">
              <TrendingUp size={18} className="text-brand-400" /> Weekly Earnings
            </h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={earningsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="day" stroke="rgba(255,255,255,0.2)" tick={{ fontSize: 12 }} />
                <YAxis stroke="rgba(255,255,255,0.2)" tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(99,102,241,0.3)', borderRadius: '12px', color: '#f0f4ff' }}
                  formatter={(v) => [`₹${v}`, 'Earned']}
                />
                <Bar dataKey="earnings" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* AI Suggestions */}
          <div className="card-dark rounded-2xl p-6">
            <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
              <Bot size={18} className="text-brand-400" /> AI Growth Tips
            </h3>
            <div className="space-y-3">
              {[
                { tip: 'Add portfolio photos to increase bookings by 43%.',    cta: 'Add photos' },
                { tip: 'Respond in <5 min — you\'ll rank in Top Provider list.', cta: 'Enable alerts' },
                { tip: 'Your pricing is 15% below market avg. Consider raising.', cta: 'Update pricing' },
              ].map((item, i) => (
                <div key={i} className="glass rounded-xl p-4">
                  <p className="text-xs text-white/55 leading-relaxed mb-2">{item.tip}</p>
                  <button className="text-xs text-brand-400 font-semibold flex items-center gap-1 hover:text-brand-300">
                    {item.cta} <ArrowUpRight size={11} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Booking requests */}
        <div className="card-dark rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-white flex items-center gap-2">
              <Calendar size={18} className="text-brand-400" /> Incoming Requests
            </h3>
            <span className="badge badge-brand">{bookingRequests.length} new</span>
          </div>
          <div className="space-y-3">
            {bookingRequests.map((req) => (
              <div key={req.id} className="flex items-center gap-4 glass rounded-xl p-4">
                {req.urgent && (
                  <span className="badge badge-danger text-xs">Urgent</span>
                )}
                <div className="flex-1">
                  <p className="font-medium text-white text-sm">{req.service}</p>
                  <p className="text-xs text-white/40">{req.customer} · {req.time}</p>
                </div>
                <p className="font-bold text-white text-sm">{req.price}</p>
                <div className="flex gap-2">
                  <button className="px-3 py-1.5 rounded-lg bg-green-500/15 text-green-400 text-xs font-semibold hover:bg-green-500/25 transition-all flex items-center gap-1">
                    <CheckCircle size={13} /> Accept
                  </button>
                  <button className="px-3 py-1.5 rounded-lg bg-red-500/10 text-red-400 text-xs font-semibold hover:bg-red-500/20 transition-all">
                    Decline
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

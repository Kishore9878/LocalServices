import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  LayoutDashboard, Users, Briefcase, ShieldCheck, DollarSign, AlertTriangle,
  Settings, LogOut, TrendingUp, Bot, Flag, CheckCircle, XCircle,
  Eye, Zap, Bell, Activity, Globe
} from 'lucide-react'
import { useAuthStore } from '../../store/authStore'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts'

const revenueData = [
  { month: 'Jan', revenue: 45000 }, { month: 'Feb', revenue: 52000 },
  { month: 'Mar', revenue: 68000 }, { month: 'Apr', revenue: 74000 },
  { month: 'May', revenue: 91000 }, { month: 'Jun', revenue: 110000 },
]

const categoryData = [
  { name: 'Cleaning',   value: 32 }, { name: 'Plumbing', value: 18 },
  { name: 'Tutoring',   value: 25 }, { name: 'Beauty',   value: 15 },
  { name: 'Other',      value: 10 },
]
const PIE_COLORS = ['#6366f1', '#ec4899', '#06b6d4', '#10b981', '#f59e0b']

const pendingProviders = [
  { id: 1, name: 'Kiran Patel',    service: 'Electrician',  city: 'Mumbai',    docs: 'Verified', date: 'May 21' },
  { id: 2, name: 'Divya Reddy',    service: 'Beautician',   city: 'Hyderabad', docs: 'Pending',  date: 'May 22' },
  { id: 3, name: 'Suresh Kumar',   service: 'Plumber',      city: 'Delhi',     docs: 'Verified', date: 'May 22' },
]

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard',    path: '/admin' },
  { icon: Users,           label: 'Users',        path: '/admin/users' },
  { icon: Briefcase,       label: 'Providers',    path: '/admin/providers', badge: 3 },
  { icon: ShieldCheck,     label: 'KYC Review',   path: '/admin/kyc' },
  { icon: DollarSign,      label: 'Revenue',      path: '/admin/revenue' },
  { icon: AlertTriangle,   label: 'Disputes',     path: '/admin/disputes', badge: 5 },
  { icon: Flag,            label: 'Reports',      path: '/admin/reports' },
  { icon: Bot,             label: 'AI Moderation',path: '/admin/ai' },
  { icon: Settings,        label: 'Settings',     path: '/admin/settings' },
]

export default function AdminDashboard() {
  const { user, logout } = useAuthStore()

  return (
    <div className="flex min-h-screen bg-surface-900">
      <aside className="sidebar w-[280px]">
        <Link to="/" className="flex items-center gap-2 mb-8 px-2">
          <div className="w-8 h-8 rounded-lg gradient-brand flex items-center justify-center">
            <Zap size={15} className="text-white" />
          </div>
          <span className="font-bold gradient-text">LocalAI Admin</span>
        </Link>

        <div className="glass rounded-2xl p-3 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center font-bold text-red-400">
              {user?.name?.[0] || 'A'}
            </div>
            <div>
              <p className="font-semibold text-sm text-white">{user?.name || 'Admin'}</p>
              <span className="badge badge-danger text-xs">Super Admin</span>
            </div>
          </div>
        </div>

        <nav className="space-y-1">
          {navItems.map(({ icon: Icon, label, path, badge }) => (
            <Link key={label} to={path} className="sidebar-link">
              <Icon size={17} /> <span>{label}</span>
              {badge && <span className="ml-auto badge badge-danger text-xs">{badge}</span>}
            </Link>
          ))}
        </nav>
        <button onClick={logout} className="sidebar-link mt-4 text-red-400 w-full">
          <LogOut size={18} /> Logout
        </button>
      </aside>

      <main className="ml-[280px] flex-1 p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
            <p className="text-white/40 text-sm mt-1">Platform overview and management</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 glass rounded-xl px-4 py-2">
              <Activity size={16} className="text-green-400" />
              <span className="text-sm text-green-400">All systems operational</span>
            </div>
            <button className="relative w-10 h-10 glass rounded-xl flex items-center justify-center">
              <Bell size={18} className="text-white/60" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-400 rounded-full animate-pulse" />
            </button>
          </div>
        </div>

        {/* Platform stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Users',     value: '52,341',  icon: Users,       color: '#6366f1', change: '+1.2k this week' },
            { label: 'Active Providers',value: '12,089',  icon: Briefcase,   color: '#10b981', change: '+234 this week' },
            { label: 'Monthly Revenue', value: '₹11.2L',  icon: DollarSign,  color: '#f59e0b', change: '+18% vs last' },
            { label: 'Open Disputes',   value: '47',      icon: AlertTriangle,color: '#ef4444', change: '5 critical' },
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
          {/* Revenue chart */}
          <div className="lg:col-span-2 card-dark rounded-2xl p-6">
            <h3 className="font-semibold text-white mb-6 flex items-center gap-2">
              <TrendingUp size={18} className="text-brand-400" /> Platform Revenue (6M)
            </h3>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.2)" tick={{ fontSize: 12 }} />
                <YAxis stroke="rgba(255,255,255,0.2)" tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(99,102,241,0.3)', borderRadius: '12px', color: '#f0f4ff' }}
                  formatter={(v) => [`₹${v.toLocaleString()}`, 'Revenue']}
                />
                <Area type="monotone" dataKey="revenue" stroke="#6366f1" fill="url(#revGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Category pie */}
          <div className="card-dark rounded-2xl p-6">
            <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
              <Globe size={18} className="text-brand-400" /> By Category
            </h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" innerRadius={50} outerRadius={80}
                  paddingAngle={4} dataKey="value">
                  {categoryData.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(99,102,241,0.3)', borderRadius: '12px', color: '#f0f4ff' }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pending provider approvals */}
        <div className="card-dark rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-white flex items-center gap-2">
              <ShieldCheck size={18} className="text-brand-400" /> Pending Provider Approvals
            </h3>
            <span className="badge badge-warning">{pendingProviders.length} pending</span>
          </div>
          <div className="space-y-3">
            {pendingProviders.map((p) => (
              <div key={p.id} className="flex items-center gap-4 glass rounded-xl p-4">
                <div className="w-10 h-10 rounded-xl gradient-brand flex items-center justify-center font-bold">
                  {p.name[0]}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-white text-sm">{p.name}</p>
                  <p className="text-xs text-white/40">{p.service} · {p.city} · Applied {p.date}</p>
                </div>
                <span className={`badge ${p.docs === 'Verified' ? 'badge-success' : 'badge-warning'} text-xs`}>
                  {p.docs}
                </span>
                <div className="flex gap-2">
                  <button className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/08 transition-all">
                    <Eye size={15} />
                  </button>
                  <button className="px-3 py-1.5 rounded-lg bg-green-500/15 text-green-400 text-xs font-semibold hover:bg-green-500/25 transition-all flex items-center gap-1">
                    <CheckCircle size={13} /> Approve
                  </button>
                  <button className="px-3 py-1.5 rounded-lg bg-red-500/10 text-red-400 text-xs font-semibold hover:bg-red-500/20 transition-all">
                    Reject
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

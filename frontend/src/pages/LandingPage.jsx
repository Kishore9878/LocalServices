import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion'
import {
  Search, MapPin, Zap, Star, ArrowRight, Play, Shield, Clock, TrendingUp,
  CheckCircle, Sparkles, Bot, Wrench, Zap as ZapIcon, Scissors, Camera,
  BookOpen, Dumbbell, Car, Heart, ChevronLeft, ChevronRight, Quote,
  MessageSquare, CreditCard, Smartphone, Award, Users, Briefcase, Globe
} from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

/* ── Data ── */
const categories = [
  { icon: '🔧', label: 'Plumbing',      color: '#6366f1', count: '2.3k+ pros' },
  { icon: '⚡', label: 'Electrical',    color: '#f59e0b', count: '1.8k+ pros' },
  { icon: '✂️', label: 'Beauty',        color: '#ec4899', count: '3.1k+ pros' },
  { icon: '📚', label: 'Tutoring',      color: '#06b6d4', count: '4.5k+ pros' },
  { icon: '💪', label: 'Fitness',       color: '#10b981', count: '1.2k+ pros' },
  { icon: '📷', label: 'Photography',   color: '#8b5cf6', count: '987 pros' },
  { icon: '🧹', label: 'Cleaning',      color: '#f97316', count: '5.6k+ pros' },
  { icon: '🚗', label: 'Auto Repair',   color: '#ef4444', count: '743 pros' },
  { icon: '🏠', label: 'Interior',      color: '#14b8a6', count: '1.1k+ pros' },
  { icon: '🍕', label: 'Home Chef',     color: '#eab308', count: '892 pros' },
  { icon: '🐾', label: 'Pet Care',      color: '#a855f7', count: '654 pros' },
  { icon: '🌿', label: 'Gardening',     color: '#22c55e', count: '1.4k+ pros' },
]

const stats = [
  { value: 50000,  suffix: '+', label: 'Happy Customers',    icon: Users },
  { value: 12000,  suffix: '+', label: 'Verified Providers', icon: Award },
  { value: 150000, suffix: '+', label: 'Bookings Done',      icon: Briefcase },
  { value: 200,    suffix: '+', label: 'Cities Covered',     icon: Globe },
]

const providers = [
  { name: 'Arjun Sharma',   role: 'Master Electrician',     rating: 4.9, reviews: 312, badge: '⚡ Top Rated', img: '👨‍🔧', color: '#f59e0b' },
  { name: 'Priya Nair',     role: 'Beauty & Wellness Pro',  rating: 4.8, reviews: 489, badge: '💎 Premium',   img: '👩‍💼', color: '#ec4899' },
  { name: 'Rahul Verma',    role: 'Personal Fitness Coach', rating: 5.0, reviews: 267, badge: '🏆 Best Pick', img: '🧑‍💻', color: '#10b981' },
  { name: 'Sneha Iyer',     role: 'Home Tutor (CBSE)',      rating: 4.9, reviews: 731, badge: '📚 Expert',    img: '👩‍🏫', color: '#06b6d4' },
]

const testimonials = [
  {
    name: 'Vikram Mehta', city: 'Bangalore', avatar: '👨‍💼', rating: 5,
    text: 'LocalAI Connect completely transformed how I hire services. The AI chat assistant found me a plumber in under 2 minutes — at midnight! The quality is consistently excellent.',
  },
  {
    name: 'Ananya Krishnan', city: 'Mumbai', avatar: '👩‍🎨', rating: 5,
    text: 'As a working mom, I need reliable services fast. This platform\'s smart booking and verified providers gave me peace of mind. The real-time tracking feature is brilliant!',
  },
  {
    name: 'Rajesh Gupta', city: 'Delhi', avatar: '👨‍💻', rating: 5,
    text: 'Switched from multiple apps to just this one. The AI price estimator alone saved me 30% on my last home renovation. Absolutely premium experience.',
  },
]

const howItWorks = [
  { step: '01', title: 'Describe your need', desc: 'Type or speak — our AI understands context and instantly suggests the best service category.', icon: MessageSquare, color: '#6366f1' },
  { step: '02', title: 'Get AI-matched pros', desc: 'Our recommendation engine analyzes ratings, location, availability, and your budget.', icon: Bot, color: '#ec4899' },
  { step: '03', title: 'Book & track live', desc: 'One-tap booking with real-time provider tracking, live chat, and smart reminders.', icon: MapPin, color: '#06b6d4' },
  { step: '04', title: 'Pay & review', desc: 'Secure payment, AI-generated review suggestions, and continuous quality improvement.', icon: CreditCard, color: '#10b981' },
]

const aiFeatures = [
  { icon: Bot,       title: 'AI Booking Assistant',     desc: 'Chat naturally to find, compare, and book services with zero friction.' },
  { icon: TrendingUp,title: 'Smart Price Estimator',    desc: 'Describe your problem — AI predicts cost and duration with 90%+ accuracy.' },
  { icon: Shield,    title: 'Fraud Detection AI',       desc: 'Real-time detection of fake reviews and suspicious activity.' },
  { icon: Sparkles,  title: 'Personalized Feeds',       desc: 'Your home feed learns your preferences and shows hyper-relevant providers.' },
]

/* ── Animated Counter ── */
function Counter({ to, suffix }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const count = useMotionValue(0)
  const [display, setDisplay] = useState('0')

  useEffect(() => {
    if (!isInView) return
    const controls = animate(count, to, {
      duration: 2,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(Math.floor(v).toLocaleString()),
    })
    return controls.stop
  }, [isInView, to])

  return <span ref={ref}>{display}{suffix}</span>
}

/* ── Section wrapper with fade-in ── */
function Section({ children, className = '', id }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.section
      id={id}
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.section>
  )
}

export default function LandingPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTestimonial, setActiveTestimonial] = useState(0)
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) navigate(`/services?q=${encodeURIComponent(searchQuery)}`)
  }

  return (
    <div className="gradient-mesh min-h-screen">
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-20 overflow-hidden">
        {/* Ambient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="container relative z-10 text-center">
          {/* Pill badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 glass-light rounded-full px-4 py-2 mb-8"
          >
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-sm text-white/70 font-medium">AI-Powered · 50,000+ Verified Pros</span>
            <Sparkles size={14} className="text-brand-400" />
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-7xl font-extrabold leading-tight mb-6"
            style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
          >
            Find Local Pros
            <br />
            <span className="gradient-text text-glow">Powered by AI</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-10"
          >
            Discover, book, and track verified local professionals in seconds.
            From plumbers to personal trainers — AI finds the perfect match.
          </motion.p>

          {/* Search bar */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            onSubmit={handleSearch}
            className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto mb-8"
          >
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="What service do you need? (e.g. 'fix leaking pipe')"
                className="input-glass pl-12 h-14 text-base"
              />
            </div>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
              <input placeholder="Your location" className="input-glass pl-12 h-14 sm:w-44" />
            </div>
            <button type="submit" className="btn-primary h-14 px-8 text-base whitespace-nowrap">
              <Zap size={18} /> Search AI
            </button>
          </motion.form>

          {/* Quick tags */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap gap-2 justify-center mb-16"
          >
            {['Plumber', 'Tutor', 'Electrician', 'Trainer', 'Photographer', 'Cleaner'].map((tag) => (
              <button
                key={tag}
                onClick={() => navigate(`/services?q=${tag}`)}
                className="glass rounded-full px-4 py-1.5 text-sm text-white/60 hover:text-white hover:border-brand-500/40 transition-all"
              >
                {tag}
              </button>
            ))}
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <div className="flex -space-x-3">
              {['👨‍🔧','👩‍💼','🧑‍💻','👩‍🏫','👨‍🎨'].map((e, i) => (
                <div key={i} className="w-10 h-10 rounded-full glass-light border-2 border-brand-500/30 flex items-center justify-center text-lg">
                  {e}
                </div>
              ))}
            </div>
            <div className="text-sm text-white/50">
              <span className="text-white font-semibold">4.9★</span> · Trusted by <span className="text-brand-400 font-semibold">50,000+</span> customers
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Categories ── */}
      <Section className="section" id="services">
        <div className="container">
          <div className="text-center mb-14">
            <div className="badge badge-brand mx-auto mb-4">Browse Categories</div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Every service, <span className="gradient-text">one platform</span>
            </h2>
            <p className="text-white/40 max-w-lg mx-auto">From daily needs to specialized skills — find the right professional in your area.</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {categories.map((cat, i) => (
              <motion.button
                key={cat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.06, y: -4 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate(`/services?category=${cat.label}`)}
                className="glass-card rounded-2xl p-5 flex flex-col items-center gap-3 text-center group"
              >
                <div className="text-3xl group-hover:scale-110 transition-transform duration-300">{cat.icon}</div>
                <div>
                  <p className="font-semibold text-sm text-white">{cat.label}</p>
                  <p className="text-xs text-white/35 mt-1">{cat.count}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </Section>

      {/* ── Stats ── */}
      <Section className="section-sm" id="stats">
        <div className="container">
          <div className="glass rounded-3xl p-10 grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map(({ value, suffix, label, icon: Icon }) => (
              <div key={label} className="text-center">
                <Icon className="mx-auto mb-3 text-brand-400" size={28} />
                <div className="text-4xl md:text-5xl font-extrabold gradient-text mb-2">
                  <Counter to={value} suffix={suffix} />
                </div>
                <p className="text-white/40 text-sm font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── How it Works ── */}
      <Section className="section" id="how-it-works">
        <div className="container">
          <div className="text-center mb-14">
            <div className="badge badge-brand mx-auto mb-4">Simple Process</div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              From need to done, <span className="gradient-text">in minutes</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {howItWorks.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="relative"
              >
                <div className="glass-card rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ background: `${step.color}20`, border: `1px solid ${step.color}40` }}>
                      <step.icon size={22} style={{ color: step.color }} />
                    </div>
                    <span className="text-4xl font-black text-white/08">{step.step}</span>
                  </div>
                  <h3 className="font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed">{step.desc}</p>
                </div>
                {i < howItWorks.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 z-10">
                    <ArrowRight size={20} className="text-brand-400" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── Top Providers ── */}
      <Section className="section" id="providers">
        <div className="container">
          <div className="flex items-end justify-between mb-12">
            <div>
              <div className="badge badge-brand mb-4">Top Rated</div>
              <h2 className="text-4xl font-bold" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                Meet our <span className="gradient-text">star professionals</span>
              </h2>
            </div>
            <Link to="/services" className="btn-secondary hidden md:flex">View all <ArrowRight size={16} /></Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {providers.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="glass-card rounded-2xl p-6 cursor-pointer"
                onClick={() => navigate(`/provider/${i + 1}`)}
              >
                <div className="relative mb-4">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-3"
                    style={{ background: `${p.color}20` }}>
                    {p.img}
                  </div>
                  <span className="badge badge-brand text-xs">{p.badge}</span>
                </div>
                <h3 className="font-bold text-white">{p.name}</h3>
                <p className="text-white/40 text-sm mb-3">{p.role}</p>
                <div className="flex items-center gap-2">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} size={12} className={j < Math.floor(p.rating) ? 'star fill-current' : 'text-white/20'} />
                    ))}
                  </div>
                  <span className="text-sm font-semibold text-white">{p.rating}</span>
                  <span className="text-xs text-white/30">({p.reviews})</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── AI Features Banner ── */}
      <Section className="section" id="ai">
        <div className="container">
          <div className="animated-border p-px rounded-3xl">
            <div className="bg-surface-800 rounded-3xl p-10 md:p-16">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="badge badge-brand mb-6">
                    <Bot size={12} /> AI-Powered Platform
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                    The smartest way to hire <span className="gradient-text">local talent</span>
                  </h2>
                  <p className="text-white/50 mb-8 leading-relaxed">
                    Our AI understands natural language, learns your preferences, estimates costs, detects fraud, and continuously optimizes your experience.
                  </p>
                  <Link to="/register" className="btn-primary">
                    Start for free <ArrowRight size={16} />
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {aiFeatures.map((f, i) => (
                    <motion.div
                      key={f.title}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="glass rounded-2xl p-5"
                    >
                      <div className="w-10 h-10 rounded-xl bg-brand-500/20 flex items-center justify-center mb-3">
                        <f.icon size={20} className="text-brand-400" />
                      </div>
                      <h4 className="font-semibold text-sm text-white mb-1">{f.title}</h4>
                      <p className="text-xs text-white/35 leading-relaxed">{f.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ── Testimonials ── */}
      <Section className="section" id="testimonials">
        <div className="container">
          <div className="text-center mb-14">
            <div className="badge badge-brand mx-auto mb-4">Testimonials</div>
            <h2 className="text-4xl md:text-5xl font-bold" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Loved by <span className="gradient-text">thousands</span>
            </h2>
          </div>

          <div className="relative max-w-3xl mx-auto">
            <motion.div
              key={activeTestimonial}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              className="glass-card rounded-3xl p-10 text-center"
            >
              <Quote size={40} className="text-brand-500/30 mx-auto mb-6" />
              <p className="text-lg text-white/70 leading-relaxed mb-8">
                "{testimonials[activeTestimonial].text}"
              </p>
              <div className="flex items-center justify-center gap-3">
                <div className="text-3xl">{testimonials[activeTestimonial].avatar}</div>
                <div className="text-left">
                  <p className="font-semibold text-white">{testimonials[activeTestimonial].name}</p>
                  <p className="text-sm text-white/40">{testimonials[activeTestimonial].city}</p>
                </div>
                <div className="ml-4 flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} className="star fill-current" />
                  ))}
                </div>
              </div>
            </motion.div>

            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={() => setActiveTestimonial((p) => (p - 1 + testimonials.length) % testimonials.length)}
                className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-brand-500/20 transition-all"
              >
                <ChevronLeft size={18} />
              </button>
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => setActiveTestimonial(i)}
                  className={`w-2 h-2 rounded-full transition-all ${i === activeTestimonial ? 'bg-brand-500 w-8' : 'bg-white/20'}`}
                />
              ))}
              <button
                onClick={() => setActiveTestimonial((p) => (p + 1) % testimonials.length)}
                className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-brand-500/20 transition-all"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </Section>

      {/* ── CTA ── */}
      <Section className="section">
        <div className="container">
          <div className="relative overflow-hidden rounded-3xl p-12 md:p-20 text-center"
            style={{ background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #db2777 100%)' }}>
            <div className="absolute inset-0 bg-black/20" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                Ready to get started?
              </h2>
              <p className="text-white/70 text-lg mb-10 max-w-lg mx-auto">
                Join 50,000+ customers already enjoying premium local services with AI assistance.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/register" className="btn-secondary bg-white/15 border-white/30 hover:bg-white/25 text-white">
                  <Smartphone size={18} /> Book a service
                </Link>
                <Link to="/register?role=provider" className="btn-secondary bg-white/15 border-white/30 hover:bg-white/25 text-white">
                  <Briefcase size={18} /> Become a Pro
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Footer />
    </div>
  )
}

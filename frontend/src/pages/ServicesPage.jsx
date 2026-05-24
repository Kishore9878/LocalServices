import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, Filter, MapPin, Star, Clock, ChevronDown, Sliders, Zap } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

const MOCK_PROVIDERS = [
  { id: 1, name: 'Arjun Sharma',   role: 'Master Electrician',   rating: 4.9, reviews: 312, price: '₹400/hr', city: 'Mumbai',    tags: ['Wiring','AC Repair','Panel'], img: '👨‍🔧', category: 'Electrical', available: true  },
  { id: 2, name: 'Priya Nair',     role: 'Beauty Expert',        rating: 4.8, reviews: 489, price: '₹600/hr', city: 'Bangalore', tags: ['Facial','Makeup','Hair'],   img: '👩‍💼', category: 'Beauty',    available: true  },
  { id: 3, name: 'Rahul Verma',    role: 'Fitness Coach',        rating: 5.0, reviews: 267, price: '₹500/hr', city: 'Delhi',     tags: ['Yoga','Cardio','HIIT'],    img: '🧑‍💻', category: 'Fitness',   available: false },
  { id: 4, name: 'Sneha Iyer',     role: 'CBSE Tutor (Maths)',   rating: 4.9, reviews: 731, price: '₹300/hr', city: 'Chennai',   tags: ['Maths','Science','JEE'],   img: '👩‍🏫', category: 'Tutoring',  available: true  },
  { id: 5, name: 'Deepak Patel',   role: 'Plumber & Pipefitter', rating: 4.7, reviews: 198, price: '₹350/hr', city: 'Mumbai',    tags: ['Leaks','Tanks','Fitting'], img: '🔧',   category: 'Plumbing',  available: true  },
  { id: 6, name: 'Kavya Menon',    role: 'Pro Photographer',     rating: 4.8, reviews: 143, price: '₹2k/day', city: 'Bangalore', tags: ['Wedding','Portrait','Events'],img: '📷', category: 'Photography',available: true  },
]

const categories = ['All', 'Electrical', 'Beauty', 'Fitness', 'Tutoring', 'Plumbing', 'Photography', 'Cleaning', 'Auto Repair']

export default function ServicesPage() {
  const [searchParams] = useSearchParams()
  const [query, setQuery]       = useState(searchParams.get('q') || '')
  const [category, setCategory] = useState(searchParams.get('category') || 'All')
  const [sort, setSort]         = useState('rating')
  const [filtered, setFiltered] = useState(MOCK_PROVIDERS)
  const navigate = useNavigate()

  useEffect(() => {
    let results = MOCK_PROVIDERS
    if (query) results = results.filter(p =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.role.toLowerCase().includes(query.toLowerCase()) ||
      p.tags.some(t => t.toLowerCase().includes(query.toLowerCase()))
    )
    if (category !== 'All') results = results.filter(p => p.category === category)
    if (sort === 'rating') results = [...results].sort((a, b) => b.rating - a.rating)
    if (sort === 'reviews') results = [...results].sort((a, b) => b.reviews - a.reviews)
    setFiltered(results)
  }, [query, category, sort])

  return (
    <div className="min-h-screen bg-surface-900">
      <Navbar />
      <div className="pt-28 pb-20">
        <div className="container">
          {/* Search bar */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
              <input value={query} onChange={(e) => setQuery(e.target.value)}
                placeholder="Search services, providers, skills…"
                className="input-glass pl-12 h-12" />
            </div>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
              <input placeholder="Location" className="input-glass pl-11 h-12 sm:w-44" />
            </div>
            <select value={sort} onChange={(e) => setSort(e.target.value)}
              className="input-glass h-12 px-4 cursor-pointer">
              <option value="rating">Top Rated</option>
              <option value="reviews">Most Reviews</option>
            </select>
          </div>

          {/* Category tabs */}
          <div className="flex gap-2 flex-wrap mb-8">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  category === cat
                    ? 'gradient-brand text-white shadow-lg shadow-brand-500/30'
                    : 'glass text-white/50 hover:text-white hover:bg-white/08'
                }`}
              >{cat}</button>
            ))}
          </div>

          {/* Results count */}
          <p className="text-white/40 text-sm mb-6">
            {filtered.length} professional{filtered.length !== 1 ? 's' : ''} found
            {query && ` for "${query}"`}
          </p>

          {/* Provider cards */}
          {filtered.length === 0 ? (
            <div className="text-center py-24">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="text-xl font-bold text-white mb-2">No results found</h3>
              <p className="text-white/40 text-sm">Try different keywords or browse all categories</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  whileHover={{ y: -5 }}
                  onClick={() => navigate(`/provider/${p.id}`)}
                  className="glass-card rounded-2xl p-6 cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 rounded-2xl glass-light flex items-center justify-center text-2xl">
                        {p.img}
                      </div>
                      <div>
                        <h3 className="font-bold text-white">{p.name}</h3>
                        <p className="text-white/40 text-xs">{p.role}</p>
                      </div>
                    </div>
                    <span className={`w-2.5 h-2.5 rounded-full mt-1.5 ${p.available ? 'bg-green-400' : 'bg-white/20'}`} title={p.available ? 'Available' : 'Busy'} />
                  </div>

                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex items-center gap-1">
                      <Star size={13} className="star fill-current" />
                      <span className="text-sm font-semibold text-white">{p.rating}</span>
                      <span className="text-xs text-white/30">({p.reviews})</span>
                    </div>
                    <span className="text-white/20">·</span>
                    <div className="flex items-center gap-1 text-xs text-white/40">
                      <MapPin size={11} /> {p.city}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {p.tags.map((tag) => (
                      <span key={tag} className="badge badge-brand text-xs">{tag}</span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">{p.price}</span>
                    <button
                      onClick={(e) => { e.stopPropagation(); navigate(`/book/${p.id}`) }}
                      className="btn-primary text-xs py-2 px-4"
                    >
                      Book now
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  )
}

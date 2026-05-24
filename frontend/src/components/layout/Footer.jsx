import { Link } from 'react-router-dom'
import { Zap, Share2, Rss, Globe, ExternalLink, Mail, Phone, MapPin } from 'lucide-react'

const footerLinks = {
  Services: ['Home Cleaning', 'Plumbing', 'Electrical', 'Tutoring', 'Personal Training', 'Photography'],
  Company:  ['About Us', 'Careers', 'Blog', 'Press', 'Partners', 'Contact'],
  Legal:    ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR'],
  Support:  ['Help Center', 'Safety', 'Dispute Resolution', 'Community Guidelines'],
}

export default function Footer() {
  return (
    <footer className="bg-surface-800 border-t border-white/06 pt-20 pb-8">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl gradient-brand flex items-center justify-center glow-brand">
                <Zap size={18} className="text-white" />
              </div>
              <span className="font-bold text-xl gradient-text">LocalAI Connect</span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-xs">
              AI-powered hyperlocal marketplace connecting you with the best professionals in your neighborhood.
            </p>
            <div className="flex items-center gap-3">
              {[Share2, Globe, Rss, ExternalLink].map((Icon, i) => (
                <a key={i} href="#"
                  className="w-9 h-9 glass rounded-lg flex items-center justify-center text-white/40 hover:text-white hover:border-brand-500/50 transition-all duration-200">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-white mb-4 text-sm">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-white/40 text-sm hover:text-white/80 transition-colors duration-200">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="divider mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">© 2025 LocalAI Connect. All rights reserved.</p>
          <div className="flex items-center gap-6 text-white/30 text-sm">
            <span className="flex items-center gap-2"><Mail size={14} /> support@localaiconnect.com</span>
            <span className="flex items-center gap-2"><Phone size={14} /> +91 98765 43210</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

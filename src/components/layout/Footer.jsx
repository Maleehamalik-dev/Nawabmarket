import { FaFacebookF, FaInstagram, FaPhoneAlt, FaEnvelope } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const quickLinks = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/shops', 'Shops'],
  ['/food', 'Food'],
  ['/services', 'Services'],
  ['/gallery', 'Gallery'],
  ['/contact', 'Contact'],
]

const categories = ['Grocery', 'Restaurants', 'Pharmacy', 'Electronics', 'Beauty']

function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <h3 className="mb-4 text-2xl font-semibold text-white">Nawab Market</h3>
          <p className="mb-3 text-sm text-slate-300">Phase 6</p>
          <p className="mb-3 text-sm text-slate-300">Hayatabad</p>
          <p className="mb-3 text-sm text-slate-300">Peshawar</p>
          <div className="flex gap-3 text-white">
            <a href="https://facebook.com" className="rounded-full border border-white/20 p-2 hover:text-amber-400" aria-label="Facebook"><FaFacebookF /></a>
            <a href="https://instagram.com" className="rounded-full border border-white/20 p-2 hover:text-amber-400" aria-label="Instagram"><FaInstagram /></a>
          </div>
        </div>

        <div>
          <h4 className="mb-4 text-lg font-semibold text-white">Quick Links</h4>
          <ul className="space-y-2 text-sm text-slate-300">
            {quickLinks.map(([to, label]) => (
              <li key={to}><Link to={to} className="hover:text-amber-400">{label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-lg font-semibold text-white">Categories</h4>
          <ul className="space-y-2 text-sm text-slate-300">
            {categories.map((category) => (
              <li key={category}>{category}</li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-lg font-semibold text-white">Contact</h4>
          <ul className="space-y-3 text-sm text-slate-300">
            <li className="flex items-center gap-2"><FaEnvelope /> info@nawabmarket.pk</li>
            <li className="flex items-center gap-2"><FaPhoneAlt /> +92 XXX XXXXXXX</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-4 text-center text-sm text-slate-300">
        © 2026 Nawab Market. All Rights Reserved.
      </div>
    </footer>
  )
}

export default Footer

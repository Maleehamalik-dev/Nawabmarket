import { Link } from 'react-router-dom'
import Button from '../ui/Button'

function CTA() {
  return (
    <section className="relative overflow-hidden bg-slate-950">
      <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600&q=80" alt="Nawab Market storefront" className="absolute inset-0 h-full w-full object-cover opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 to-slate-900/70" />
      <div className="relative mx-auto max-w-7xl px-4 py-20 text-center text-white sm:px-6 lg:px-8">
        <h2 className="text-3xl font-semibold sm:text-4xl">Discover Everything You Need at Nawab Market</h2>
        <div className="mt-6">
          <Link to="/shops">
            <Button>Explore Shops</Button>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default CTA

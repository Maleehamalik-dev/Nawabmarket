import { motion } from 'framer-motion'

function ShopCard({ shop }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
    >
      <img src={shop.image} alt={shop.name} className="h-56 w-full object-cover" loading="lazy" />
      <div className="p-5">
        <div className="mb-2 flex items-center justify-between gap-3">
          <h3 className="text-xl font-semibold text-slate-900">{shop.name}</h3>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-blue-600">{shop.category}</span>
        </div>
        <p className="text-sm text-slate-600">{shop.description}</p>
        <div className="mt-4 space-y-2 text-sm text-slate-700">
          <p>Opening Hours: {shop.hours}</p>
          <p>Phone: {shop.phone}</p>
        </div>
        <button type="button" className="mt-5 rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white">View Details</button>
      </div>
    </motion.article>
  )
}

export default ShopCard

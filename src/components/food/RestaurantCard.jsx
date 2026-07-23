import { motion } from 'framer-motion'

function RestaurantCard({ restaurant }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
    >
      <img src={restaurant.image} alt={restaurant.name} className="h-56 w-full object-cover" loading="lazy" />
      <div className="p-5">
        <h3 className="text-xl font-semibold text-slate-900">{restaurant.name}</h3>
        <p className="mt-2 text-sm text-slate-600">Cuisine: {restaurant.cuisine}</p>
        <p className="mt-2 text-sm text-slate-600">Rating: {restaurant.rating} / 5</p>
        <p className="mt-2 text-sm text-slate-600">Opening Hours: {restaurant.hours}</p>
        <p className="mt-2 text-sm text-slate-600">Contact: {restaurant.phone}</p>
      </div>
    </motion.article>
  )
}

export default RestaurantCard

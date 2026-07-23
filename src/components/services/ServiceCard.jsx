import { motion } from 'framer-motion'

function ServiceCard({ service }) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div className="mb-4 text-3xl">{service.icon}</div>
      <h3 className="text-lg font-semibold text-slate-900">{service.name}</h3>
      <p className="mt-2 text-sm text-slate-600">{service.description}</p>
    </motion.article>
  )
}

export default ServiceCard

import { motion } from 'framer-motion'
import categories from '../../data/categories'
import SectionTitle from '../ui/SectionTitle'

function Categories() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionTitle
        eyebrow="Explore categories"
        title="Popular categories in the market"
        description="Browse the types of stores and services that make Nawab Market a local destination."
        align="center"
      />

      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {categories.map((category, index) => (
          <motion.article
            key={category.name}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.03 }}
            whileHover={{ y: -8 }}
            className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
          >
            <img src={category.image} alt={category.name} className="h-52 w-full object-cover transition duration-500 hover:scale-105" loading="lazy" />
            <div className="p-5">
              <h3 className="text-xl font-semibold text-slate-900">{category.name}</h3>
              <p className="mt-2 text-sm text-slate-600">{category.description}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

export default Categories

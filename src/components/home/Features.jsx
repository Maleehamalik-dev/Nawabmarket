import { motion } from 'framer-motion'
import { FiShoppingBag, FiCoffee, FiPackage, FiShield, FiSmartphone, FiPrinter, FiHeart, FiUsers, FiMapPin, FiTruck } from 'react-icons/fi'
import SectionTitle from '../ui/SectionTitle'

const featureItems = [
  { title: 'Wide Variety of Shops', icon: FiShoppingBag },
  { title: 'Restaurants & Cafes', icon: FiCoffee },
  { title: 'Grocery Stores', icon: FiPackage },
  { title: 'Pharmacies', icon: FiShield },
  { title: 'Mobile & Electronics', icon: FiSmartphone },
  { title: 'Printing Services', icon: FiPrinter },
  { title: 'Beauty Salons', icon: FiHeart },
  { title: 'Family Friendly', icon: FiUsers },
  { title: 'Easy Accessibility', icon: FiMapPin },
  { title: 'Nearby Public Transport', icon: FiTruck },
]

function Features() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Why people visit"
          title="Everything you need, all in one destination"
          description="From everyday groceries to mobile repairs, the market creates a smooth, local shopping experience."
          align="center"
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {featureItems.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm transition hover:shadow-xl"
              >
                <div className="mb-4 inline-flex rounded-full bg-amber-100 p-3 text-amber-600">
                  <Icon size={22} />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Features

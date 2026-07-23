import { motion } from 'framer-motion'

function AboutSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-blue-600">About the Market</p>
          <h2 className="text-3xl font-semibold text-slate-900 sm:text-4xl">Trusted place for shopping, dining, and daily essentials.</h2>
          <p className="mt-5 text-base leading-7 text-slate-600">
            Nawab Market is a popular local commercial market located in Phase 6, Hayatabad, Peshawar. It serves residents and visitors by offering shopping, dining, pharmacies, grocery stores, printing services, mobile shops, beauty services, and many other daily-use facilities. Located near the Phase 6 Terminal, the market is easily accessible and provides a convenient shopping experience.
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <img
            src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80"
            alt="Commercial marketplace area"
            className="h-[420px] w-full rounded-3xl object-cover shadow-lg"
            loading="lazy"
          />
        </motion.div>
      </div>
    </section>
  )
}

export default AboutSection

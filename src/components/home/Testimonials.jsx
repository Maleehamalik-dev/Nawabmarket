import { motion } from 'framer-motion'
import testimonials from '../../data/testimonials'
import { FaStar } from 'react-icons/fa'

function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Testimonials</p>
        <h2 className="text-3xl font-semibold text-slate-900 sm:text-4xl">What locals say</h2>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <motion.article
            key={testimonial.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="flex items-center gap-4">
              <img src={testimonial.avatar} alt={testimonial.name} className="h-14 w-14 rounded-full object-cover" loading="lazy" />
              <div>
                <h3 className="font-semibold text-slate-900">{testimonial.name}</h3>
                <div className="mt-1 flex gap-1 text-amber-500">
                  {Array.from({ length: testimonial.rating }).map((_, starIndex) => (
                    <FaStar key={`${testimonial.name}-${starIndex}`} size={14} />
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-600">{testimonial.review}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

export default Testimonials

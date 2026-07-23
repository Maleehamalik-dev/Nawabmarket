import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-fade'
import Button from '../ui/Button'

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1800&q=80',
    title: 'Welcome to Nawab Market',
    text: 'Your Local Shopping & Food Destination in Phase 6, Hayatabad, Peshawar.',
  },
  {
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1800&q=80',
    title: 'Shop, Dine, and Explore',
    text: 'Discover groceries, dining spots, pharmacies, beauty services, and everyday convenience.',
  },
  {
    image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1800&q=80',
    title: 'Local Convenience at Your Doorstep',
    text: 'A premium neighborhood market experience designed for families, commuters, and visitors.',
  },
]

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-slate-950">
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        autoplay={{ delay: 4000 }}
        loop
        className="h-screen"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.title}>
            <div className="relative h-full w-full">
              <img
                src={slide.image}
                alt={slide.title}
                className="absolute inset-0 h-full w-full object-cover opacity-35"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-slate-800/60" />
              <div className="relative mx-auto flex h-full max-w-7xl items-center px-4 py-24 sm:px-6 lg:px-8">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                  className="max-w-2xl"
                >
                  <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">Premium Local Market</p>
                  <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                    {slide.title}
                  </h1>
                  <p className="mt-5 max-w-xl text-lg text-slate-200">{slide.text}</p>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link to="/shops">
                      <Button>Explore Shops</Button>
                    </Link>
                    <Link to="/contact">
                      <Button variant="secondary">Contact Us</Button>
                    </Link>
                  </div>
                </motion.div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}

export default Hero

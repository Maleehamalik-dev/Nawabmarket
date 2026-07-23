import { FaMapMarkerAlt, FaClock, FaPhoneAlt, FaEnvelope, FaFacebookF, FaInstagram } from 'react-icons/fa'
import ContactForm from '../components/contact/ContactForm'

function Contact() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-3xl bg-slate-50 p-6 shadow-sm">
          <h1 className="text-4xl font-semibold text-slate-900">Contact Us</h1>
          <p className="mt-3 text-slate-600">Share your query or visit us at the market for a seamless local shopping experience.</p>
          <div className="mt-8">
            <ContactForm />
          </div>
        </section>

        <aside className="rounded-3xl bg-slate-950 p-6 text-white shadow-sm">
          <h2 className="text-2xl font-semibold">Visit Nawab Market</h2>
          <ul className="mt-6 space-y-4 text-sm text-slate-200">
            <li className="flex items-start gap-3"><FaMapMarkerAlt className="mt-1" /> Phase 6, Hayatabad, Peshawar</li>
            <li className="flex items-start gap-3"><FaClock className="mt-1" /> Monday – Sunday <br /> 9:00 AM – 10:00 PM</li>
            <li className="flex items-start gap-3"><FaPhoneAlt className="mt-1" /> +92 XXX XXXXXXX</li>
            <li className="flex items-start gap-3"><FaEnvelope className="mt-1" /> info@nawabmarket.pk</li>
          </ul>

          <div className="mt-6 rounded-2xl border border-white/10 p-4 text-center text-sm text-slate-300">
            Google Map Placeholder
          </div>

          <div className="mt-6 flex gap-3 text-white">
            <a href="https://facebook.com" className="rounded-full border border-white/20 p-2" aria-label="Facebook"><FaFacebookF /></a>
            <a href="https://instagram.com" className="rounded-full border border-white/20 p-2" aria-label="Instagram"><FaInstagram /></a>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default Contact

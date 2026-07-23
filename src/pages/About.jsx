import SectionTitle from '../components/ui/SectionTitle'

function About() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
      <section className="rounded-3xl bg-slate-950 px-6 py-16 text-white">
        <h1 className="text-4xl font-semibold">About Nawab Market</h1>
        <p className="mt-4 max-w-3xl text-slate-300">A beloved local commercial hub in Phase 6, Hayatabad, serving daily shopping, dining, wellness, and lifestyle needs.</p>
      </section>

      <section className="mt-10 grid gap-8 lg:grid-cols-2">
        <div>
          <SectionTitle eyebrow="Market introduction" title="The heart of local commerce" description="Nawab Market has become a practical stop for both families and working professionals seeking convenience, variety, and quick access to daily essentials." />
        </div>
        <div>
          <SectionTitle eyebrow="Vision" title="To grow a thriving neighborhood destination" description="Our vision is to build a safe, accessible, and vibrant market that continues to support local businesses and strong community ties." />
        </div>
      </section>

      <section className="mt-10 grid gap-6 md:grid-cols-3">
        {[
          { title: 'Mission', text: 'To offer a convenient mix of retail, food, services, and community support in one easy location.' },
          { title: 'Why Choose Us', text: 'Accessible parking, broad service mix, friendly environment, and a strong local business network.' },
          { title: 'Statistical Value', text: 'Serving residents and visitors through trusted shops and service providers throughout the day.' },
        ].map((item) => (
          <article key={item.title} className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
            <h3 className="text-xl font-semibold text-slate-900">{item.title}</h3>
            <p className="mt-3 text-sm text-slate-600">{item.text}</p>
          </article>
        ))}
      </section>

      <section className="mt-10 rounded-3xl bg-slate-50 p-8">
        <h3 className="text-2xl font-semibold text-slate-900">Timeline</h3>
        <ul className="mt-4 space-y-3 text-slate-700">
          <li>• Established as a trusted neighborhood market in Hayatabad.</li>
          <li>• Expanded to include food, retail, beauty, mobile, and pharmacy services.</li>
          <li>• Continues to support the daily needs of local residents.</li>
        </ul>
      </section>
    </div>
  )
}

export default About

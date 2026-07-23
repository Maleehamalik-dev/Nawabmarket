import SectionTitle from '../ui/SectionTitle'
import Card from '../ui/Card'

const reasons = [
  'Convenient Location',
  'Safe Environment',
  'Variety of Local Businesses',
  'Easy Parking',
  'Nearby Phase 6 Terminal',
  'Family Friendly Shopping',
]

function WhyChoose() {
  return (
    <section className="bg-slate-950 py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Why visit"
          title="A practical market experience for everyday life"
          description="Whether you're shopping, dining, or meeting local service providers, Nawab Market keeps it convenient."
          align="center"
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {reasons.map((reason, index) => (
            <Card key={reason} className="bg-slate-900/70 text-white border-slate-800" delay={index * 0.03}>
              <h3 className="text-lg font-semibold">{reason}</h3>
              <p className="mt-2 text-sm text-slate-300">A reliable reason to choose Nawab Market for all your local needs.</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChoose

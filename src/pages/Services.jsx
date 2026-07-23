import services from '../data/services'
import ServiceCard from '../components/services/ServiceCard'

function Services() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-semibold text-slate-900">Services</h1>
        <p className="mt-3 text-slate-600">Convenience-driven services that meet everyday needs.</p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service) => (
          <ServiceCard key={service.name} service={service} />
        ))}
      </div>
    </div>
  )
}

export default Services

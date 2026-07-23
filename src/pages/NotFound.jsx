import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-4xl items-center justify-center px-4 py-20 text-center">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-blue-600">404 Error</p>
        <h1 className="mt-3 text-5xl font-semibold text-slate-900">Page Not Found</h1>
        <p className="mt-4 text-slate-600">The page you are looking for does not exist or has moved.</p>
        <Link to="/" className="mt-6 inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white">Back to Home</Link>
      </div>
    </div>
  )
}

export default NotFound

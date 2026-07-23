import { useForm } from 'react-hook-form'

function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm()

  const onSubmit = (data) => {
    console.log(data)
    reset()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-700">Name</span>
          <input {...register('name', { required: 'Name is required' })} className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm" />
          {errors.name && <span className="text-sm text-red-500">{errors.name.message}</span>}
        </label>

        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-700">Email</span>
          <input {...register('email', { required: 'Email is required', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' } })} className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm" />
          {errors.email && <span className="text-sm text-red-500">{errors.email.message}</span>}
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-700">Phone</span>
          <input {...register('phone', { required: 'Phone is required' })} className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm" />
          {errors.phone && <span className="text-sm text-red-500">{errors.phone.message}</span>}
        </label>

        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-700">Subject</span>
          <input {...register('subject', { required: 'Subject is required' })} className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm" />
          {errors.subject && <span className="text-sm text-red-500">{errors.subject.message}</span>}
        </label>
      </div>

      <label className="block">
        <span className="mb-1 block text-sm font-medium text-slate-700">Message</span>
        <textarea {...register('message', { required: 'Message is required' })} rows="5" className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm" />
        {errors.message && <span className="text-sm text-red-500">{errors.message.message}</span>}
      </label>

      <button type="submit" className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white">Send Message</button>
    </form>
  )
}

export default ContactForm

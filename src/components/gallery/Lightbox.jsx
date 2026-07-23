import { useEffect } from 'react'

function Lightbox({ image, onClose }) {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  if (!image) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4" onClick={onClose}>
      <img src={image} alt="Expanded gallery item" className="max-h-[80vh] max-w-4xl rounded-2xl object-cover" onClick={(event) => event.stopPropagation()} />
    </div>
  )
}

export default Lightbox

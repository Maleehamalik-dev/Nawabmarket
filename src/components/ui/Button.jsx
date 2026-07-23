import { motion } from 'framer-motion'

function Button({ children, variant = 'primary', className = '', ...props }) {
  const styles = {
    primary: 'bg-amber-500 text-slate-950 hover:bg-amber-400',
    secondary: 'border border-white/30 bg-white/10 text-white hover:bg-white/20',
    outline: 'border border-slate-300 bg-white text-slate-950 hover:bg-slate-50',
  }

  return (
    <motion.button
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.98 }}
      className={`inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
}

export default Button

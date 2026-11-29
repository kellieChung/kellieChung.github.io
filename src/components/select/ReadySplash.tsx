import { motion } from 'framer-motion'

export default function ReadySplash({ color, name }: { color: string; name: string }) {
  return (
    <motion.div
      className="splash"
      style={{ background: color }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.1 }}
      role="status"
    >
      <motion.div
        className="splash-burst"
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 18 }}
      />
      <motion.p
        className="splash-text"
        initial={{ scale: 2.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.22, ease: 'backOut' }}
      >
        PLAYER READY
      </motion.p>
      <p className="splash-name frame-cream">{name}</p>
    </motion.div>
  )
}

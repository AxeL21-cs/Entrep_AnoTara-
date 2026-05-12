import { motion } from 'framer-motion'
import type { PropsWithChildren } from 'react'

type ChipProps = PropsWithChildren<{
  active?: boolean
  onClick?: () => void
  className?: string
}>

export function Chip({ active = false, onClick, className = '', children }: ChipProps) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className={`whitespace-nowrap rounded-full border px-3.5 py-2 text-[12px] font-extrabold transition ${
        active
          ? 'border-ust-black bg-ust-black text-ust-gold shadow-lift'
          : 'border-ust-gold/40 bg-white/78 text-ust-black shadow-sm'
      } ${className}`}
    >
      {children}
    </motion.button>
  )
}

import { Bookmark, Home, List, MapPinned } from 'lucide-react'
import { motion } from 'framer-motion'

export type TabScreen = 'home' | 'directory' | 'map' | 'bookmarks'

const items: Array<{ id: TabScreen; label: string; icon: typeof Home }> = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'directory', label: 'Directory', icon: List },
  { id: 'map', label: 'Map', icon: MapPinned },
  { id: 'bookmarks', label: 'Saved', icon: Bookmark },
]

export function BottomNav({
  active,
  onChange,
}: {
  active: TabScreen
  onChange: (screen: TabScreen) => void
}) {
  return (
    <nav className="absolute bottom-0 left-0 right-0 z-30 border-t border-[#eadfc9] bg-[#fffcf4]/94 px-4 pb-4 pt-2 backdrop-blur-xl">
      <div className="grid grid-cols-4 gap-1">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = active === item.id
          return (
            <button
              type="button"
              key={item.id}
              onClick={() => onChange(item.id)}
              className={`relative flex h-14 flex-col items-center justify-center gap-1 rounded-2xl text-[10px] font-black transition ${
                isActive ? 'text-ust-black' : 'text-ust-muted'
              }`}
            >
              {isActive ? (
                <motion.span
                  layoutId="bottom-nav-active"
                  className="absolute inset-x-2 inset-y-1 rounded-2xl bg-ust-gold/25"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              ) : null}
              <Icon className="relative" size={20} strokeWidth={2.5} />
              <span className="relative">{item.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}

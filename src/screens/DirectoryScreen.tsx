import { Search, SlidersHorizontal } from 'lucide-react'
import { motion } from 'framer-motion'
import type { Restaurant } from '../types'
import { filterRestaurants, type FilterState } from '../utils/recommendations'
import { RestaurantCard } from '../components/RestaurantCard'

type DirectoryScreenProps = {
  restaurants: Restaurant[]
  filters: FilterState
  onFiltersChange: (filters: FilterState) => void
  onOpenFilters: () => void
  onOpenRestaurant: (id: string) => void
  onBookmark: (id: string) => void
}

export function DirectoryScreen({
  restaurants,
  filters,
  onFiltersChange,
  onOpenFilters,
  onOpenRestaurant,
  onBookmark,
}: DirectoryScreenProps) {
  const filtered = filterRestaurants(restaurants, filters)

  return (
    <section className="screen-scroll px-5 pb-28 pt-2">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-[12px] font-black uppercase text-ust-goldDark">Directory</p>
          <h1 className="font-display text-[34px] font-black text-ust-black">Around UST</h1>
        </div>
        <button
          type="button"
          onClick={onOpenFilters}
          className="mb-1 grid h-10 w-10 place-items-center rounded-full bg-ust-black text-ust-gold"
          aria-label="Open filters"
        >
          <SlidersHorizontal size={18} />
        </button>
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-[20px] border border-[#eadfc9] bg-white/88 px-4 py-3 shadow-sm">
        <Search size={17} className="text-ust-muted" />
        <input
          value={filters.search}
          onChange={(event) => onFiltersChange({ ...filters, search: event.target.value })}
          placeholder="Search food spots"
          className="min-w-0 flex-1 bg-transparent text-[13px] font-bold text-ust-black outline-none placeholder:text-ust-muted/70"
        />
      </div>

      <p className="mt-4 text-[12px] font-black text-ust-muted">
        {filtered.length} food spots · Open and crowd status are local mock data
      </p>

      <div className="mt-3 space-y-3">
        {filtered.map((restaurant, index) => (
          <motion.div
            key={restaurant.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.025 }}
          >
            <RestaurantCard
              restaurant={restaurant}
              onOpen={onOpenRestaurant}
              onBookmark={onBookmark}
            />
          </motion.div>
        ))}
      </div>

      {!filtered.length ? (
        <div className="mt-10 rounded-[26px] border border-[#eadfc9] bg-white/82 p-6 text-center shadow-soft">
          <h2 className="font-display text-[25px] font-black text-ust-black">Walang tugma yet</h2>
          <p className="mt-2 text-[13px] font-bold leading-6 text-ust-muted">
            Try clearing a filter or searching for a different craving.
          </p>
        </div>
      ) : null}
    </section>
  )
}

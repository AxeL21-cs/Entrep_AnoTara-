import { ArrowLeft, SlidersHorizontal, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import type { Restaurant } from '../types'
import { scoreRestaurants, type FilterState } from '../utils/recommendations'
import { RestaurantCard } from '../components/RestaurantCard'

type SuggestionsScreenProps = {
  restaurants: Restaurant[]
  filters: FilterState
  onBack: () => void
  onOpenFilters: () => void
  onOpenRestaurant: (id: string) => void
  onBookmark: (id: string) => void
}

export function SuggestionsScreen({
  restaurants,
  filters,
  onBack,
  onOpenFilters,
  onOpenRestaurant,
  onBookmark,
}: SuggestionsScreenProps) {
  const suggestions = scoreRestaurants(restaurants, filters).slice(0, 6)

  return (
    <section className="screen-scroll px-5 pb-8 pt-2">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="grid h-10 w-10 place-items-center rounded-full bg-white text-ust-black shadow-sm"
          aria-label="Back to home"
        >
          <ArrowLeft size={19} strokeWidth={2.7} />
        </button>
        <button
          type="button"
          onClick={onOpenFilters}
          className="flex items-center gap-2 rounded-full bg-ust-black px-3 py-2 text-[12px] font-black text-ust-gold"
        >
          <SlidersHorizontal size={15} />
          Filters
        </button>
      </div>

      <motion.header
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-5 rounded-[28px] bg-ust-black p-5 text-ust-cream shadow-soft"
      >
        <div className="flex items-start gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-ust-gold text-ust-black">
            <Sparkles size={20} strokeWidth={2.8} />
          </span>
          <div>
            <p className="text-[12px] font-black uppercase text-ust-gold">Smart Suggestions</p>
            <h1 className="mt-1 font-display text-[30px] font-black leading-tight">Tara dito?</h1>
            <p className="mt-2 text-[12px] font-bold leading-5 text-ust-cream/72">
              Ranked by your selected budget, cravings, area, crowd level, and saved places.
            </p>
          </div>
        </div>
      </motion.header>

      <div className="mt-4 space-y-3">
        {suggestions.map(({ restaurant, reason, score }, index) => (
          <motion.div
            key={restaurant.id}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: index * 0.055 }}
          >
            <div className="mb-2 ml-2 inline-flex rounded-full bg-ust-gold/18 px-3 py-1 text-[11px] font-black text-ust-black">
              Match score {score}
            </div>
            <RestaurantCard
              restaurant={restaurant}
              reason={reason}
              onOpen={onOpenRestaurant}
              onBookmark={onBookmark}
              variant="suggestion"
            />
          </motion.div>
        ))}
      </div>
    </section>
  )
}

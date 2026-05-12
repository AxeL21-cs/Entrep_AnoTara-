import { Bookmark, Clock3, MapPin, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import type { Restaurant } from '../types'
import { CrowdBadge } from './CrowdBadge'
import { FoodImage } from './FoodImage'

type RestaurantCardProps = {
  restaurant: Restaurant
  reason?: string
  onOpen: (id: string) => void
  onBookmark: (id: string) => void
  variant?: 'directory' | 'suggestion' | 'compact'
}

export function RestaurantCard({
  restaurant,
  reason,
  onOpen,
  onBookmark,
  variant = 'directory',
}: RestaurantCardProps) {
  const isSuggestion = variant === 'suggestion'

  return (
    <div className="relative">
      <motion.button
        type="button"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.985 }}
        onClick={() => onOpen(restaurant.id)}
        className={`group w-full rounded-[24px] border border-[#eadfc9] bg-white/86 p-3 text-left shadow-soft transition hover:border-ust-gold/60 ${
          isSuggestion
            ? 'space-y-3'
            : 'grid min-h-[132px] grid-cols-[104px_minmax(0,1fr)] items-start gap-3'
        }`}
      >
        {isSuggestion ? (
          <FoodImage image={restaurant.image} name={restaurant.name} className="h-32 w-full" />
        ) : (
          <FoodImage
            image={restaurant.image}
            name={restaurant.name}
            className="h-[104px] w-[104px] shrink-0 rounded-[18px]"
          />
        )}

        <div className="min-w-0">
          <div className={`flex items-start justify-between gap-2 ${isSuggestion ? '' : 'pr-9'}`}>
            <div className="min-w-0">
              <h3 className="line-clamp-2 text-[15px] font-black leading-snug text-ust-black">
                {restaurant.name}
              </h3>
              <p className="mt-1 line-clamp-1 text-[11px] font-bold text-ust-muted">
                {restaurant.cuisineTags.slice(0, 3).join(' · ')}
              </p>
            </div>
            <span
              className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-black ${
                restaurant.isOpen ? 'bg-emerald-50 text-emerald-700' : 'bg-zinc-100 text-zinc-500'
              }`}
            >
              {restaurant.isOpen ? 'Open' : 'Closed'}
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] font-extrabold text-ust-muted">
            <span className="inline-flex items-center gap-1">
              <MapPin size={13} />
              {restaurant.area}
            </span>
            <span>{restaurant.priceLabel}</span>
            <span className="inline-flex items-center gap-1">
              <Clock3 size={13} />
              {restaurant.distanceText}
            </span>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <CrowdBadge level={restaurant.crowdLevel} compact={!isSuggestion} />
            <span className="rounded-full bg-ust-cream px-2.5 py-1 text-[10px] font-extrabold text-ust-brown">
              {restaurant.restaurantSize}
            </span>
          </div>

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {restaurant.services.map((service) => (
              <span
                className="rounded-full border border-[#eadfc9] bg-[#fffaf0] px-2 py-1 text-[10px] font-extrabold capitalize text-ust-muted"
                key={service}
              >
                {service}
              </span>
            ))}
          </div>

          {reason ? (
            <p className="mt-3 flex gap-1.5 rounded-2xl bg-ust-gold/12 p-2.5 text-[11px] font-extrabold leading-snug text-ust-black">
              <Sparkles className="mt-0.5 shrink-0 text-ust-goldDark" size={14} />
              {reason}
            </p>
          ) : null}
        </div>
      </motion.button>

      <motion.button
        type="button"
        whileTap={{ scale: 0.82, rotate: restaurant.isBookmarked ? -8 : 8 }}
        onClick={(event) => {
          event.stopPropagation()
          onBookmark(restaurant.id)
        }}
        className="absolute right-5 top-5 grid h-8 w-8 place-items-center rounded-full bg-white/92 text-ust-black shadow-lift"
        aria-label={restaurant.isBookmarked ? 'Remove bookmark' : 'Save restaurant'}
      >
        <motion.span
          animate={{ scale: restaurant.isBookmarked ? [1, 1.26, 1] : 1 }}
          transition={{ duration: 0.28 }}
        >
          <Bookmark
            size={17}
            strokeWidth={2.6}
            className={restaurant.isBookmarked ? 'fill-ust-gold text-ust-black' : ''}
          />
        </motion.span>
      </motion.button>
    </div>
  )
}

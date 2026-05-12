import { Bookmark } from 'lucide-react'
import { motion } from 'framer-motion'
import type { Restaurant } from '../types'
import { RestaurantCard } from '../components/RestaurantCard'

type BookmarksScreenProps = {
  restaurants: Restaurant[]
  onOpenRestaurant: (id: string) => void
  onBookmark: (id: string) => void
}

export function BookmarksScreen({ restaurants, onOpenRestaurant, onBookmark }: BookmarksScreenProps) {
  const saved = restaurants.filter((restaurant) => restaurant.isBookmarked)

  return (
    <section className="screen-scroll px-5 pb-28 pt-2">
      <p className="text-[12px] font-black uppercase text-ust-goldDark">Saved for later</p>
      <h1 className="font-display text-[36px] font-black text-ust-black">Bookmarks</h1>

      {saved.length ? (
        <div className="mt-5 space-y-3">
          {saved.map((restaurant, index) => (
            <motion.div
              key={restaurant.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04 }}
            >
              <RestaurantCard
                restaurant={restaurant}
                onOpen={onOpenRestaurant}
                onBookmark={onBookmark}
                reason="Saved for later para mabilis next time."
              />
            </motion.div>
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-16 rounded-[30px] border border-[#eadfc9] bg-white/84 p-7 text-center shadow-soft"
        >
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-ust-gold/22 text-ust-black">
            <Bookmark size={28} strokeWidth={2.5} />
          </span>
          <h2 className="mt-5 font-display text-[28px] font-black leading-tight text-ust-black">
            No saved spots yet
          </h2>
          <p className="mt-3 text-[13px] font-bold leading-6 text-ust-muted">
            You haven’t saved any food spots yet. Bookmark your go-to places para mabilis next time.
          </p>
        </motion.div>
      )}
    </section>
  )
}

import { ArrowLeft, Bookmark, MapPin, Navigation, UsersRound } from 'lucide-react'
import { motion } from 'framer-motion'
import type { Restaurant } from '../types'
import { CrowdBadge } from '../components/CrowdBadge'
import { FoodImage } from '../components/FoodImage'
import { crowdHint } from '../utils/recommendations'

type RestaurantProfileScreenProps = {
  restaurant: Restaurant
  onBack: () => void
  onBookmark: (id: string) => void
  onUpdateCrowd: (id: string) => void
}

export function RestaurantProfileScreen({
  restaurant,
  onBack,
  onBookmark,
  onUpdateCrowd,
}: RestaurantProfileScreenProps) {
  return (
    <section className="screen-scroll bg-[#fffcf4] pb-7">
      <div className="relative">
        <FoodImage image={restaurant.image} name={restaurant.name} className="h-56 rounded-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-ust-black/45 via-transparent to-ust-black/18" />
        <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="grid h-10 w-10 place-items-center rounded-full bg-white/92 text-ust-black shadow-lift"
            aria-label="Back"
          >
            <ArrowLeft size={19} strokeWidth={2.7} />
          </button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.84, rotate: restaurant.isBookmarked ? -8 : 8 }}
            onClick={() => onBookmark(restaurant.id)}
            className="grid h-10 w-10 place-items-center rounded-full bg-white/92 text-ust-black shadow-lift"
            aria-label={restaurant.isBookmarked ? 'Remove bookmark' : 'Save restaurant'}
          >
            <Bookmark
              size={19}
              strokeWidth={2.7}
              className={restaurant.isBookmarked ? 'fill-ust-gold text-ust-black' : ''}
            />
          </motion.button>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', damping: 28, stiffness: 260 }}
        className="-mt-8 rounded-t-[34px] bg-[#fffcf4] px-5 pt-6"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <CrowdBadge level={restaurant.crowdLevel} />
            <h1 className="mt-3 font-display text-[34px] font-black leading-tight text-ust-black">
              {restaurant.name}
            </h1>
            <p className="mt-2 flex items-start gap-1.5 text-[12px] font-bold leading-5 text-ust-muted">
              <MapPin size={15} className="mt-0.5 shrink-0" />
              {restaurant.location}
            </p>
          </div>
          <span
            className={`mt-1 rounded-full px-3 py-1.5 text-[11px] font-black ${
              restaurant.isOpen ? 'bg-emerald-50 text-emerald-700' : 'bg-zinc-100 text-zinc-500'
            }`}
          >
            {restaurant.isOpen ? 'Open' : 'Closed'}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {restaurant.cuisineTags.map((tag) => (
            <span
              className="rounded-full border border-[#eadfc9] bg-white px-3 py-1.5 text-[11px] font-black text-ust-muted"
              key={tag}
            >
              {tag}
            </span>
          ))}
        </div>

        <p className="mt-5 text-[13px] font-bold leading-6 text-ust-muted">{restaurant.description}</p>

        <section className="mt-5 grid grid-cols-3 gap-3">
          <InfoTile label="Price" value={restaurant.priceLabel} />
          <InfoTile label="Size" value={restaurant.restaurantSize} />
          <InfoTile label="Crowd" value={crowdHint(restaurant.crowdLevel)} />
        </section>

        <section className="mt-6">
          <h2 className="text-[17px] font-black text-ust-black">Menu picks</h2>
          <div className="mt-3 overflow-hidden rounded-[22px] border border-[#eadfc9] bg-white/82 shadow-sm">
            {restaurant.menuItems.map((item, index) => (
              <div
                className={`flex items-start justify-between gap-4 p-4 ${
                  index === restaurant.menuItems.length - 1 ? '' : 'border-b border-[#eadfc9]'
                }`}
                key={item.name}
              >
                <div>
                  <h3 className="text-[13px] font-black text-ust-black">{item.name}</h3>
                  <p className="mt-1 text-[11px] font-bold leading-5 text-ust-muted">{item.description}</p>
                </div>
                <span className="text-[13px] font-black text-ust-black">₱{item.price}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="text-[17px] font-black text-ust-black">Photos</h2>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[0, 1, 2].map((item) => (
              <FoodImage
                key={item}
                image={restaurant.image}
                name={`${restaurant.name} photo ${item + 1}`}
                className="h-24 rounded-[18px]"
              />
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="text-[17px] font-black text-ust-black">Available services</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {restaurant.services.map((service) => (
              <span
                className="rounded-full bg-ust-black px-3 py-2 text-[11px] font-black capitalize text-ust-gold"
                key={service}
              >
                {service}
              </span>
            ))}
          </div>
        </section>

        <div className="mt-7 grid grid-cols-2 gap-3">
          <button
            type="button"
            className="flex items-center justify-center gap-2 rounded-[22px] bg-ust-gold px-4 py-4 text-[13px] font-black text-ust-black shadow-lift"
          >
            <Navigation size={17} strokeWidth={2.6} />
            Get Directions
          </button>
          <button
            type="button"
            onClick={() => onUpdateCrowd(restaurant.id)}
            className="flex items-center justify-center gap-2 rounded-[22px] bg-ust-black px-4 py-4 text-[13px] font-black text-ust-gold shadow-lift"
          >
            <UsersRound size={17} strokeWidth={2.6} />
            I’m here
          </button>
        </div>
        <p className="mt-3 text-center text-[11px] font-bold leading-5 text-ust-muted">
          Update crowd simulates a local check-in for this MVP.
        </p>
      </motion.div>
    </section>
  )
}

function InfoTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[20px] border border-[#eadfc9] bg-white/82 p-3 text-center shadow-sm">
      <p className="text-[10px] font-black uppercase text-ust-muted">{label}</p>
      <p className="mt-1 text-[12px] font-black leading-tight text-ust-black">{value}</p>
    </div>
  )
}

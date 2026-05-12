import { Filter, MapPin, Search, UsersRound, Utensils } from 'lucide-react'
import { motion } from 'framer-motion'
import type { Restaurant } from '../types'
import {
  budgetOptions,
  cravingOptions,
  type FilterState,
} from '../utils/recommendations'
import { Chip } from '../components/Chip'
import { CrowdBadge } from '../components/CrowdBadge'
import { FoodImage } from '../components/FoodImage'
import logoUrl from '../assets/ano-tara-logo.png'

type HomeScreenProps = {
  filters: FilterState
  restaurants: Restaurant[]
  onFiltersChange: (filters: FilterState) => void
  onOpenFilters: () => void
  onSuggest: () => void
  onOpenRestaurant: (id: string) => void
}

const quickActions = [
  {
    title: 'Best near P. Noval',
    body: 'Gate-friendly picks',
    icon: MapPin,
    action: 'area',
  },
  {
    title: 'Budget meals',
    body: 'Fits your budget',
    icon: Utensils,
    action: 'budget',
  },
  {
    title: 'Low crowd now',
    body: 'Mabilis kumain',
    icon: UsersRound,
    action: 'crowd',
  },
  {
    title: 'Open for dine-in',
    body: 'Tara dito',
    icon: Filter,
    action: 'service',
  },
]

export function HomeScreen({
  filters,
  restaurants,
  onFiltersChange,
  onOpenFilters,
  onSuggest,
  onOpenRestaurant,
}: HomeScreenProps) {
  const toggleCuisine = (cuisine: string) => {
    onFiltersChange({
      ...filters,
      cuisines: filters.cuisines.includes(cuisine)
        ? filters.cuisines.filter((item) => item !== cuisine)
        : [...filters.cuisines, cuisine],
    })
  }

  const handleQuickAction = (action: string) => {
    if (action === 'area') onFiltersChange({ ...filters, area: 'P. Noval' })
    if (action === 'budget') onFiltersChange({ ...filters, budget: budgetOptions[1] })
    if (action === 'crowd') onFiltersChange({ ...filters, crowdLevel: 'Low' })
    if (action === 'service') onFiltersChange({ ...filters, service: 'dine-in' })
  }

  return (
    <section className="screen-scroll px-5 pb-28 pt-2">
      <motion.header
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[13px] font-extrabold text-ust-muted">Good morning, Thomasian!</p>
            <h1 className="mt-1 font-display text-[39px] font-black leading-tight text-ust-black">
              Ano <span className="text-ust-goldDark">tara</span> kain?
            </h1>
          </div>
          <div className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-[20px] border border-ust-gold/35 bg-ust-cream shadow-lift">
            <img src={logoUrl} alt="Ano Tara logo" className="h-full w-full object-contain p-1.5" />
          </div>
        </div>
        <p className="mt-3 text-[13px] font-bold leading-6 text-ust-muted">
          Find food around UST based on your budget, craving, and crowd level.
        </p>
      </motion.header>

      <div className="mt-5 flex items-center gap-2 rounded-[22px] border border-[#eadfc9] bg-white/88 px-4 py-3 shadow-sm">
        <Search size={18} className="text-ust-muted" />
        <input
          value={filters.search}
          onChange={(event) => onFiltersChange({ ...filters, search: event.target.value })}
          placeholder="Search food, place, or craving"
          className="min-w-0 flex-1 bg-transparent text-[13px] font-bold text-ust-black outline-none placeholder:text-ust-muted/70"
        />
        <button
          type="button"
          onClick={onOpenFilters}
          className="grid h-9 w-9 place-items-center rounded-full bg-ust-black text-ust-gold"
          aria-label="Open filters"
        >
          <Filter size={17} strokeWidth={2.8} />
        </button>
      </div>

      <section className="mt-5">
        <h2 className="text-[12px] font-black uppercase text-ust-muted">Budget</h2>
        <div className="no-scrollbar mt-2 flex gap-2 overflow-x-auto pb-1">
          {budgetOptions.map((budget) => (
            <Chip
              key={budget.id}
              active={filters.budget?.id === budget.id}
              onClick={() =>
                onFiltersChange({
                  ...filters,
                  budget: filters.budget?.id === budget.id ? null : budget,
                })
              }
            >
              {budget.label}
            </Chip>
          ))}
        </div>
      </section>

      <section className="mt-4">
        <h2 className="text-[12px] font-black uppercase text-ust-muted">Cravings</h2>
        <div className="no-scrollbar mt-2 flex gap-2 overflow-x-auto pb-1">
          {cravingOptions.map((craving) => (
            <Chip
              key={craving}
              active={filters.cuisines.includes(craving)}
              onClick={() => toggleCuisine(craving)}
            >
              {craving}
            </Chip>
          ))}
        </div>
      </section>

      <section className="mt-5 grid grid-cols-2 gap-3">
        {quickActions.map((action, index) => {
          const Icon = action.icon
          return (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04 }}
              whileTap={{ scale: 0.97 }}
              key={action.title}
              onClick={() => handleQuickAction(action.action)}
              className="rounded-[22px] border border-[#eadfc9] bg-white/82 p-4 text-left shadow-soft"
            >
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-ust-gold/22 text-ust-black">
                <Icon size={19} strokeWidth={2.5} />
              </span>
              <h3 className="mt-3 text-[14px] font-black leading-tight text-ust-black">{action.title}</h3>
              <p className="mt-1 text-[11px] font-bold text-ust-muted">{action.body}</p>
            </motion.button>
          )
        })}
      </section>

      <motion.button
        type="button"
        whileTap={{ scale: 0.98 }}
        onClick={onSuggest}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-[24px] bg-ust-gold px-5 py-4 text-[15px] font-black text-ust-black shadow-lift"
      >
        Suggest Food Now
      </motion.button>

      <section className="mt-6">
        <div className="flex items-center justify-between">
          <h2 className="text-[17px] font-black text-ust-black">Quick picks near UST</h2>
          <span className="text-[11px] font-black text-ust-goldDark">Sulit meal</span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-3">
          {restaurants.slice(0, 3).map((restaurant) => (
            <button
              type="button"
              key={restaurant.id}
              onClick={() => onOpenRestaurant(restaurant.id)}
              className="rounded-[18px] bg-white/82 p-2 text-left shadow-soft"
            >
              <FoodImage image={restaurant.image} name={restaurant.name} className="h-20 rounded-[14px]" />
              <h3 className="mt-2 line-clamp-2 text-[11px] font-black leading-tight text-ust-black">
                {restaurant.name}
              </h3>
              <div className="mt-1">
                <CrowdBadge level={restaurant.crowdLevel} compact />
              </div>
            </button>
          ))}
        </div>
      </section>
    </section>
  )
}

import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import type { ReactNode } from 'react'
import {
  areaOptions,
  budgetOptions,
  cravingOptions,
  crowdOptions,
  initialFilters,
  serviceOptions,
  sizeOptions,
  type FilterState,
} from '../utils/recommendations'
import { Chip } from './Chip'

type FilterSheetProps = {
  open: boolean
  filters: FilterState
  onChange: (filters: FilterState) => void
  onClose: () => void
}

export function FilterSheet({ open, filters, onChange, onClose }: FilterSheetProps) {
  const toggleCuisine = (cuisine: string) => {
    const selected = filters.cuisines.includes(cuisine)
      ? filters.cuisines.filter((item) => item !== cuisine)
      : [...filters.cuisines, cuisine]
    onChange({ ...filters, cuisines: selected })
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="absolute inset-0 z-50 flex items-end bg-ust-black/34 backdrop-blur-[2px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.section
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 310 }}
            onClick={(event) => event.stopPropagation()}
            className="max-h-[82%] w-full overflow-y-auto rounded-t-[32px] border border-[#eadfc9] bg-[#fffcf4] px-5 pb-7 pt-3 shadow-phone"
          >
            <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-ust-black/15" />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-black uppercase text-ust-goldDark">Filters</p>
                <h2 className="font-display text-[28px] font-black text-ust-black">Tara dito</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="grid h-10 w-10 place-items-center rounded-full bg-ust-cream text-ust-black"
                aria-label="Close filters"
              >
                <X size={19} strokeWidth={2.6} />
              </button>
            </div>

            <FilterGroup title="Budget">
              {budgetOptions.map((budget) => (
                <Chip
                  key={budget.id}
                  active={filters.budget?.id === budget.id}
                  onClick={() =>
                    onChange({
                      ...filters,
                      budget: filters.budget?.id === budget.id ? null : budget,
                    })
                  }
                >
                  {budget.label}
                </Chip>
              ))}
            </FilterGroup>

            <FilterGroup title="Cuisine / Craving">
              {cravingOptions.map((cuisine) => (
                <Chip
                  key={cuisine}
                  active={filters.cuisines.includes(cuisine)}
                  onClick={() => toggleCuisine(cuisine)}
                >
                  {cuisine}
                </Chip>
              ))}
            </FilterGroup>

            <FilterGroup title="Location area">
              {areaOptions.map((area) => (
                <Chip
                  key={area}
                  active={filters.area === area}
                  onClick={() => onChange({ ...filters, area: filters.area === area ? null : area })}
                >
                  {area}
                </Chip>
              ))}
            </FilterGroup>

            <FilterGroup title="Crowd level">
              {crowdOptions.map((crowd) => (
                <Chip
                  key={crowd}
                  active={filters.crowdLevel === crowd}
                  onClick={() =>
                    onChange({
                      ...filters,
                      crowdLevel: filters.crowdLevel === crowd ? null : crowd,
                    })
                  }
                >
                  {crowd}
                </Chip>
              ))}
            </FilterGroup>

            <FilterGroup title="Service option">
              {serviceOptions.map((service) => (
                <Chip
                  key={service}
                  active={filters.service === service}
                  onClick={() =>
                    onChange({
                      ...filters,
                      service: filters.service === service ? null : service,
                    })
                  }
                  className="capitalize"
                >
                  {service}
                </Chip>
              ))}
            </FilterGroup>

            <FilterGroup title="Restaurant size">
              {sizeOptions.map((size) => (
                <Chip
                  key={size}
                  active={filters.restaurantSize === size}
                  onClick={() =>
                    onChange({
                      ...filters,
                      restaurantSize: filters.restaurantSize === size ? null : size,
                    })
                  }
                >
                  {size}
                </Chip>
              ))}
            </FilterGroup>

            <div className="sticky bottom-0 mt-6 grid grid-cols-[0.8fr_1.2fr] gap-3 bg-[#fffcf4]/90 py-2 backdrop-blur">
              <button
                type="button"
                onClick={() => onChange(initialFilters)}
                className="rounded-2xl border border-[#eadfc9] bg-white px-4 py-3 text-[13px] font-black text-ust-black"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-2xl bg-ust-black px-4 py-3 text-[13px] font-black text-ust-gold shadow-lift"
              >
                Apply filters
              </button>
            </div>
          </motion.section>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

function FilterGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-5">
      <h3 className="mb-2 text-[12px] font-black uppercase text-ust-muted">{title}</h3>
      <div className="flex flex-wrap gap-2">{children}</div>
    </section>
  )
}

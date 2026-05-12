import type { CrowdLevel, LocationArea, Restaurant, RestaurantSize, ServiceOption } from '../types'

export type BudgetFilter = {
  id: string
  label: string
  min: number
  max: number
}

export type FilterState = {
  search: string
  budget: BudgetFilter | null
  cuisines: string[]
  area: LocationArea | null
  crowdLevel: CrowdLevel | null
  service: ServiceOption | null
  restaurantSize: RestaurantSize | null
}

export type Recommendation = {
  restaurant: Restaurant
  score: number
  reason: string
}

export const budgetOptions: BudgetFilter[] = [
  { id: 'under-100', label: 'Under ₱100', min: 0, max: 99 },
  { id: '100-150', label: '₱100-₱150', min: 100, max: 150 },
  { id: '150-200', label: '₱150-₱200', min: 150, max: 200 },
  { id: '200-plus', label: '₱200+', min: 200, max: Number.POSITIVE_INFINITY },
]

export const cravingOptions = [
  'Chicken',
  'Filipino',
  'Korean',
  'Japanese',
  'Coffee',
  'Milk tea',
  'Silog',
  'Snacks',
  'Rice meals',
]

export const areaOptions: LocationArea[] = ['Dapitan', 'P. Noval', 'España', 'Lacson', 'Asturias']

export const crowdOptions: CrowdLevel[] = ['Low', 'Moderate', 'High', 'Very High']

export const serviceOptions: ServiceOption[] = ['dine-in', 'pickup', 'delivery']

export const sizeOptions: RestaurantSize[] = ['Small', 'Medium', 'Spacious']

export const initialFilters: FilterState = {
  search: '',
  budget: null,
  cuisines: [],
  area: null,
  crowdLevel: null,
  service: null,
  restaurantSize: null,
}

export function crowdLevelFromScore(score: number): CrowdLevel {
  if (score < 35) return 'Low'
  if (score < 60) return 'Moderate'
  if (score < 80) return 'High'
  return 'Very High'
}

export function crowdHint(level: CrowdLevel) {
  if (level === 'Low') return 'calm'
  if (level === 'Moderate') return 'manageable'
  if (level === 'High') return 'expect lines'
  return 'avoid if in a rush'
}

function normalized(value: string) {
  return value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')
}

function priceFits(restaurant: Restaurant, budget: BudgetFilter | null) {
  if (!budget) return false
  return restaurant.priceMin <= budget.max && restaurant.priceMax >= budget.min
}

function cuisineMatches(restaurant: Restaurant, cuisines: string[]) {
  if (!cuisines.length) return false
  const tags = restaurant.cuisineTags.map(normalized)
  return cuisines.some((cuisine) => tags.some((tag) => tag.includes(normalized(cuisine))))
}

function matchesSearch(restaurant: Restaurant, query: string) {
  const needle = normalized(query.trim())
  if (!needle) return true
  return [
    restaurant.name,
    restaurant.description,
    restaurant.location,
    restaurant.area,
    restaurant.priceLabel,
    ...restaurant.cuisineTags,
    ...restaurant.menuItems.map((item) => item.name),
  ]
    .map(normalized)
    .some((value) => value.includes(needle))
}

export function filterRestaurants(restaurants: Restaurant[], filters: FilterState) {
  return restaurants.filter((restaurant) => {
    if (!matchesSearch(restaurant, filters.search)) return false
    if (filters.budget && !priceFits(restaurant, filters.budget)) return false
    if (filters.cuisines.length && !cuisineMatches(restaurant, filters.cuisines)) return false
    if (filters.area && restaurant.area !== filters.area) return false
    if (filters.crowdLevel && restaurant.crowdLevel !== filters.crowdLevel) return false
    if (filters.service && !restaurant.services.includes(filters.service)) return false
    if (filters.restaurantSize && restaurant.restaurantSize !== filters.restaurantSize) return false
    return true
  })
}

export function scoreRestaurants(restaurants: Restaurant[], filters: FilterState): Recommendation[] {
  return restaurants
    .filter((restaurant) => matchesSearch(restaurant, filters.search))
    .map((restaurant) => {
      let score = 0
      const reasonParts: string[] = []

      if (cuisineMatches(restaurant, filters.cuisines)) {
        score += 3
        reasonParts.push(`${filters.cuisines[0]} craving`)
      }

      if (priceFits(restaurant, filters.budget)) {
        score += 3
        reasonParts.push(`${filters.budget?.label} budget`)
      }

      if (restaurant.crowdLevel === 'Low' || restaurant.crowdLevel === 'Moderate') {
        score += 2
      }

      if (filters.area && restaurant.area === filters.area) {
        score += 2
        reasonParts.push(`${restaurant.area} area`)
      }

      if (restaurant.isBookmarked) {
        score += 1
      }

      if (filters.service && restaurant.services.includes(filters.service)) score += 1
      if (filters.restaurantSize && restaurant.restaurantSize === filters.restaurantSize) score += 1
      if (filters.crowdLevel && restaurant.crowdLevel === filters.crowdLevel) score += 1

      const reason = reasonParts.length
        ? `Fits your ${reasonParts.join(' and ')}.`
        : `${crowdHint(restaurant.crowdLevel)} crowd and a solid UST-area pick.`

      return { restaurant, score, reason }
    })
    .sort((a, b) => b.score - a.score || a.restaurant.priceMin - b.restaurant.priceMin)
}

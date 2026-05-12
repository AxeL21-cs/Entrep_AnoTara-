export type CrowdLevel = 'Low' | 'Moderate' | 'High' | 'Very High'

export type RestaurantSize = 'Small' | 'Medium' | 'Spacious'

export type ServiceOption = 'dine-in' | 'pickup' | 'delivery'

export type LocationArea = 'Dapitan' | 'P. Noval' | 'España' | 'Lacson' | 'Asturias'

export type MenuItem = {
  name: string
  price: number
  description: string
  category: string
}

export type Restaurant = {
  id: string
  name: string
  description: string
  location: string
  area: LocationArea
  cuisineTags: string[]
  priceMin: number
  priceMax: number
  priceLabel: string
  distanceText: string
  crowdLevel: CrowdLevel
  crowdScore: number
  restaurantSize: RestaurantSize
  services: ServiceOption[]
  menuItems: MenuItem[]
  image: string
  isBookmarked: boolean
  isOpen: boolean
  mapX: number
  mapY: number
  latitude: number
  longitude: number
}

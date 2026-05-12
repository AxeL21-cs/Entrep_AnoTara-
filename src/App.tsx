import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { AppFrame } from './components/AppFrame'
import { BottomNav, type TabScreen } from './components/BottomNav'
import { FilterSheet } from './components/FilterSheet'
import { StatusBar } from './components/StatusBar'
import { restaurantsSeed } from './data/restaurants'
import { BookmarksScreen } from './screens/BookmarksScreen'
import { DirectoryScreen } from './screens/DirectoryScreen'
import { HomeScreen } from './screens/HomeScreen'
import { MapScreen } from './screens/MapScreen'
import { RestaurantProfileScreen } from './screens/RestaurantProfileScreen'
import { SplashScreen } from './screens/SplashScreen'
import { SuggestionsScreen } from './screens/SuggestionsScreen'
import { crowdLevelFromScore, initialFilters, type FilterState } from './utils/recommendations'
import type { Restaurant } from './types'

type Screen = TabScreen | 'splash' | 'suggestions' | 'profile'

const tabScreens: TabScreen[] = ['home', 'directory', 'map', 'bookmarks']

function nextCrowdScore(score: number) {
  if (score < 35) return 46
  if (score < 60) return 68
  if (score < 80) return 88
  return 24
}

function App() {
  const [screen, setScreen] = useState<Screen>('splash')
  const [previousScreen, setPreviousScreen] = useState<Screen>('home')
  const [selectedRestaurantId, setSelectedRestaurantId] = useState<string | null>(null)
  const [restaurants, setRestaurants] = useState<Restaurant[]>(restaurantsSeed)
  const [filters, setFilters] = useState<FilterState>(initialFilters)
  const [filtersOpen, setFiltersOpen] = useState(false)

  const selectedRestaurant = useMemo(
    () => restaurants.find((restaurant) => restaurant.id === selectedRestaurantId),
    [restaurants, selectedRestaurantId],
  )

  const openRestaurant = (id: string) => {
    setPreviousScreen(screen === 'profile' ? previousScreen : screen)
    setSelectedRestaurantId(id)
    setScreen('profile')
  }

  const toggleBookmark = (id: string) => {
    setRestaurants((current) =>
      current.map((restaurant) =>
        restaurant.id === id
          ? { ...restaurant, isBookmarked: !restaurant.isBookmarked }
          : restaurant,
      ),
    )
  }

  const updateCrowd = (id: string) => {
    setRestaurants((current) =>
      current.map((restaurant) => {
        if (restaurant.id !== id) return restaurant
        const crowdScore = nextCrowdScore(restaurant.crowdScore)
        return { ...restaurant, crowdScore, crowdLevel: crowdLevelFromScore(crowdScore) }
      }),
    )
  }

  const activeTab: TabScreen = tabScreens.includes(screen as TabScreen)
    ? (screen as TabScreen)
    : 'home'
  const showBottomNav = tabScreens.includes(screen as TabScreen)

  return (
    <AppFrame>
      <div className="app-ui">
        {screen !== 'splash' ? <StatusBar /> : null}
        <div className="relative min-h-0 flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={screen}
              className="absolute inset-0"
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              {screen === 'splash' ? <SplashScreen onStart={() => setScreen('home')} /> : null}
              {screen === 'home' ? (
                <HomeScreen
                  filters={filters}
                  restaurants={restaurants}
                  onFiltersChange={setFilters}
                  onOpenFilters={() => setFiltersOpen(true)}
                  onSuggest={() => setScreen('suggestions')}
                  onOpenRestaurant={openRestaurant}
                />
              ) : null}
              {screen === 'suggestions' ? (
                <SuggestionsScreen
                  restaurants={restaurants}
                  filters={filters}
                  onBack={() => setScreen('home')}
                  onOpenFilters={() => setFiltersOpen(true)}
                  onOpenRestaurant={openRestaurant}
                  onBookmark={toggleBookmark}
                />
              ) : null}
              {screen === 'directory' ? (
                <DirectoryScreen
                  restaurants={restaurants}
                  filters={filters}
                  onFiltersChange={setFilters}
                  onOpenFilters={() => setFiltersOpen(true)}
                  onOpenRestaurant={openRestaurant}
                  onBookmark={toggleBookmark}
                />
              ) : null}
              {screen === 'map' ? (
                <MapScreen restaurants={restaurants} onOpenRestaurant={openRestaurant} />
              ) : null}
              {screen === 'bookmarks' ? (
                <BookmarksScreen
                  restaurants={restaurants}
                  onOpenRestaurant={openRestaurant}
                  onBookmark={toggleBookmark}
                />
              ) : null}
              {screen === 'profile' && selectedRestaurant ? (
                <RestaurantProfileScreen
                  restaurant={selectedRestaurant}
                  onBack={() => setScreen(tabScreens.includes(previousScreen as TabScreen) ? previousScreen : 'home')}
                  onBookmark={toggleBookmark}
                  onUpdateCrowd={updateCrowd}
                />
              ) : null}
            </motion.div>
          </AnimatePresence>
        </div>
        {showBottomNav ? <BottomNav active={activeTab} onChange={setScreen} /> : null}
        <FilterSheet
          open={filtersOpen}
          filters={filters}
          onChange={setFilters}
          onClose={() => setFiltersOpen(false)}
        />
      </div>
    </AppFrame>
  )
}

export default App

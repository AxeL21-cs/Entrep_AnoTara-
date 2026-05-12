import L from 'leaflet'
import { Info, LocateFixed, UsersRound } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { CircleMarker, MapContainer, Marker, TileLayer, useMapEvents } from 'react-leaflet'
import { useMemo, useState } from 'react'
import type { CrowdLevel, Restaurant } from '../types'
import { crowdHint } from '../utils/recommendations'
import { crowdColor } from '../utils/crowdStyles'

type MapScreenProps = {
  restaurants: Restaurant[]
  onOpenRestaurant: (id: string) => void
}

const UST_CENTER: [number, number] = [14.6099, 120.9896]
const USER_LOCATION: [number, number] = [14.60972, 120.99052]

function crowdIcon(level: CrowdLevel) {
  return L.divIcon({
    className: 'ano-map-marker',
    html: `
      <span class="ano-map-marker-pulse" style="background:${crowdColor(level)}"></span>
      <span class="ano-map-marker-dot" style="background:${crowdColor(level)}"></span>
    `,
    iconSize: [34, 34],
    iconAnchor: [17, 17],
  })
}

function userIcon() {
  return L.divIcon({
    className: 'ano-user-marker',
    html: `
      <span class="ano-user-marker-ring"></span>
      <span class="ano-user-marker-dot"></span>
      <span class="ano-user-marker-label">You are here</span>
    `,
    iconSize: [96, 62],
    iconAnchor: [48, 31],
  })
}

function MapTapHandler({ onClear }: { onClear: () => void }) {
  useMapEvents({
    click: onClear,
  })

  return null
}

export function MapScreen({ restaurants, onOpenRestaurant }: MapScreenProps) {
  const [selectedId, setSelectedId] = useState<string | undefined>(restaurants[0]?.id)
  const selected = restaurants.find((restaurant) => restaurant.id === selectedId)
  const userLocationIcon = useMemo(() => userIcon(), [])

  return (
    <section className="screen-scroll px-5 pb-28 pt-2">
      <p className="text-[12px] font-black uppercase text-ust-goldDark">Live map</p>
      <h1 className="font-display text-[36px] font-black text-ust-black">UST Area</h1>
      <p className="mt-1 text-[13px] font-bold leading-6 text-ust-muted">
        Pan, zoom, and tap food spots around UST. Crowd colors still use local mock activity.
      </p>

      <div className="relative mt-4 overflow-hidden rounded-[30px] border border-[#d8d0bf] bg-white shadow-soft">
        <MapContainer
          center={UST_CENTER}
          zoom={16}
          minZoom={15}
          maxZoom={19}
          scrollWheelZoom
          zoomControl={false}
          attributionControl={false}
          className="ano-leaflet-map h-[500px] w-full"
        >
          <TileLayer
            attribution="&copy; OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <MapTapHandler onClear={() => setSelectedId(undefined)} />

          <CircleMarker
            center={UST_CENTER}
            radius={92}
            pathOptions={{
              color: '#f7bf16',
              fillColor: '#f7bf16',
              fillOpacity: 0.09,
              opacity: 0.32,
              weight: 2,
            }}
          />

          <Marker position={USER_LOCATION} icon={userLocationIcon} zIndexOffset={800} />

          {restaurants.map((restaurant) => (
            <Marker
              key={restaurant.id}
              position={[restaurant.latitude, restaurant.longitude]}
              icon={crowdIcon(restaurant.crowdLevel)}
              eventHandlers={{
                click: () => setSelectedId(restaurant.id),
              }}
            />
          ))}
        </MapContainer>

        <div className="pointer-events-none absolute left-4 top-4 rounded-2xl border border-white/70 bg-white/90 px-3 py-2 shadow-lift backdrop-blur">
          <p className="text-[10px] font-black uppercase text-ust-goldDark">Actual map</p>
          <p className="text-[12px] font-black text-ust-black">OpenStreetMap around UST</p>
        </div>

        <AnimatePresence>
          {selected ? (
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              className="absolute bottom-4 left-4 right-4 rounded-[24px] border border-[#eadfc9] bg-white/95 p-4 shadow-lift backdrop-blur"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="line-clamp-1 text-[16px] font-black text-ust-black">{selected.name}</h2>
                  <p className="mt-1 text-[12px] font-extrabold text-ust-muted">
                    {selected.area} - {selected.priceLabel}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-black text-ust-black">
                    <UsersRound size={14} className="text-ust-goldDark" />
                    {selected.crowdLevel}: {crowdHint(selected.crowdLevel)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenRestaurant(selected.id)}
                  className="rounded-2xl bg-ust-gold px-3 py-2 text-[11px] font-black text-ust-black"
                >
                  View details
                </button>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <div className="mt-4 rounded-[22px] border border-[#eadfc9] bg-white/82 p-4 shadow-sm">
        <p className="flex gap-2 text-[12px] font-bold leading-5 text-ust-muted">
          <Info size={16} className="mt-0.5 shrink-0 text-ust-goldDark" />
          Base map tiles are from OpenStreetMap. Crowd data is based on student check-ins and recent activity; this MVP uses mock local data only.
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {(['Low', 'Moderate', 'High', 'Very High'] as const).map((level) => (
            <div className="flex items-center gap-2 text-[11px] font-black text-ust-muted" key={level}>
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: crowdColor(level) }} />
              {level} - {crowdHint(level)}
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2 text-[11px] font-black text-ust-muted">
          <LocateFixed size={14} className="text-blue-600" />
          User location is mocked near the center of UST for now.
        </div>
      </div>
    </section>
  )
}

import { Coffee, IceCreamBowl, Pizza, Soup, Star, Utensils } from 'lucide-react'

type LogoLook = {
  bg: string
  mark?: string
  title: string
  titleClass: string
  subtitle?: string
  subtitleClass?: string
  icon: typeof Coffee
  badgeClass: string
  accent?: string
}

const looks: Record<string, LogoLook> = {
  chicken: {
    bg: 'bg-[#d71920]',
    mark: '24',
    title: 'CHICKEN',
    titleClass: 'text-[15px] italic text-[#ffe538] tracking-tight',
    subtitle: 'KOREAN FRIED',
    subtitleClass: 'text-[7px] text-white/90',
    icon: Utensils,
    badgeClass: 'bg-[#ffe538] text-[#d71920]',
    accent: 'bg-[#ffe538]',
  },
  filipino: {
    bg: 'bg-[#11120d]',
    mark: 'MANG',
    title: 'TOOTZ',
    titleClass: 'text-[16px] text-[#f7e04a]',
    subtitle: 'FOODHOUSE',
    subtitleClass: 'text-[7px] text-white',
    icon: Soup,
    badgeClass: 'bg-[#f7e04a] text-[#11120d]',
    accent: 'bg-[#f7e04a]',
  },
  comfort: {
    bg: 'bg-[linear-gradient(135deg,#5a341d,#c88d4d_52%,#2b1c12)]',
    mark: 'DOM',
    title: "DOMINIQUE'S",
    titleClass: 'text-[12px] text-white tracking-wide',
    subtitle: 'KITCHEN',
    subtitleClass: 'text-[9px] text-white/90 tracking-[0.18em]',
    icon: Soup,
    badgeClass: 'bg-white text-[#2b1c12]',
    accent: 'bg-white',
  },
  mexican: {
    bg: 'bg-[#fff1c9]',
    mark: 'P',
    title: "PABLO'S",
    titleClass: 'font-display text-[17px] text-[#c65e25]',
    subtitle: 'TAQUERIA',
    subtitleClass: 'text-[7px] text-[#2f2a20]',
    icon: Utensils,
    badgeClass: 'bg-[#c65e25] text-white',
    accent: 'bg-[#f2b84b]',
  },
  pizza: {
    bg: 'bg-[#e45188]',
    mark: 'LM',
    title: 'Las Tres',
    titleClass: 'font-display text-[15px] italic text-white',
    subtitle: 'MARIAS',
    subtitleClass: 'text-[8px] text-white/90 tracking-[0.2em]',
    icon: Pizza,
    badgeClass: 'bg-white text-[#e45188]',
    accent: 'bg-[#17314f]',
  },
  coffee: {
    bg: 'bg-[#242424]',
    mark: 'M',
    title: 'MANILA',
    titleClass: 'text-[13px] text-white tracking-wide',
    subtitle: 'CAFE',
    subtitleClass: 'text-[10px] text-white/85 tracking-[0.22em]',
    icon: Coffee,
    badgeClass: 'bg-white text-[#242424]',
    accent: 'bg-[#bdbdbd]',
  },
  milktea: {
    bg: 'bg-white',
    mark: '00:00',
    title: 'ZERO',
    titleClass: 'text-[18px] text-[#1f1f1f] tracking-[0.18em]',
    subtitle: 'CAFE',
    subtitleClass: 'text-[8px] text-[#1f1f1f] tracking-[0.34em]',
    icon: IceCreamBowl,
    badgeClass: 'bg-[#1f1f1f] text-white',
    accent: 'bg-[#1f1f1f]',
  },
  'coffee-dark': {
    bg: 'bg-[#f1eadc]',
    mark: '04',
    title: '0402',
    titleClass: 'text-[18px] text-white tracking-wide drop-shadow',
    subtitle: 'COFFEE',
    subtitleClass: 'text-[9px] text-white tracking-[0.2em] drop-shadow',
    icon: Coffee,
    badgeClass: 'bg-white text-[#92784c]',
    accent: 'bg-[#92784c]',
  },
  'coffee-light': {
    bg: 'bg-[#050505]',
    mark: '1871',
    title: 'Café',
    titleClass: 'text-[20px] text-white tracking-tight',
    subtitle: 'ESPANA',
    subtitleClass: 'text-[7px] text-white/70 tracking-[0.26em]',
    icon: Coffee,
    badgeClass: 'bg-white text-[#050505]',
    accent: 'bg-white',
  },
  dessert: {
    bg: 'bg-[#1f252d]',
    mark: '∞',
    title: 'BLACK SCOOP',
    titleClass: 'text-[11px] text-white tracking-[0.18em]',
    subtitle: 'CAFE',
    subtitleClass: 'text-[8px] text-white/75 tracking-[0.3em]',
    icon: IceCreamBowl,
    badgeClass: 'bg-white text-[#1f252d]',
    accent: 'bg-white',
  },
  study: {
    bg: 'bg-[#006241]',
    mark: '★',
    title: 'STARBUCKS',
    titleClass: 'text-[11px] text-white tracking-[0.16em]',
    subtitle: 'DAPITAN',
    subtitleClass: 'text-[8px] text-white/85 tracking-[0.24em]',
    icon: Star,
    badgeClass: 'bg-white text-[#006241]',
    accent: 'bg-white',
  },
}

type FoodImageProps = {
  image: string
  name: string
  className?: string
}

export function FoodImage({ image, name, className = '' }: FoodImageProps) {
  const look = looks[image] ?? looks.filipino
  const Icon = look.icon

  return (
    <div
      aria-label={`${name} restaurant logo`}
      className={`relative isolate overflow-hidden rounded-[18px] ${look.bg} ${className}`}
      role="img"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_20%,rgba(255,255,255,0.34),transparent_24%),radial-gradient(circle_at_88%_82%,rgba(0,0,0,0.18),transparent_30%)]" />
      <div className="absolute inset-0 opacity-[0.1] food-grain" />
      {look.accent ? (
        <span
          className={`absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-20 ${look.accent}`}
        />
      ) : null}

      <div className="relative flex h-full flex-col justify-between p-3">
        <div className="flex items-start justify-between gap-2">
          <span
            className={`grid h-10 min-w-10 place-items-center rounded-full px-2 text-center text-[12px] font-black leading-none shadow-sm ${look.badgeClass}`}
          >
            {look.mark}
          </span>
          <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${look.badgeClass}`}>
            <Icon size={16} strokeWidth={2.5} />
          </span>
        </div>

        <div className="min-w-0">
          <p className={`font-black uppercase leading-none ${look.titleClass}`}>{look.title}</p>
          {look.subtitle ? (
            <p className={`mt-1 font-black uppercase leading-none ${look.subtitleClass}`}>
              {look.subtitle}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  )
}

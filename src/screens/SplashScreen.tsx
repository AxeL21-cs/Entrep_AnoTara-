import { motion } from 'framer-motion'
import { ArrowRight, MapPin, Search } from 'lucide-react'
import logoUrl from '../assets/ano-tara-logo.png'

export function SplashScreen({ onStart }: { onStart: () => void }) {
  return (
    <section className="relative flex min-h-full flex-col overflow-hidden bg-ust-black px-6 pb-7 pt-6 text-ust-cream">
      <div className="absolute inset-0 bg-[linear-gradient(140deg,rgba(247,191,22,0.18),transparent_42%),linear-gradient(0deg,rgba(255,247,232,0.08),transparent_55%)]" />
      <div className="campus-lines absolute inset-x-0 bottom-0 h-64 opacity-35" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="relative z-10 mt-10"
      >
        <div className="grid h-32 w-32 place-items-center overflow-hidden rounded-[32px] border border-ust-gold/55 bg-ust-cream shadow-lift">
          <img src={logoUrl} alt="Ano Tara logo" className="h-full w-full object-contain p-2" />
        </div>

        <div className="mt-10">
          <p className="text-[12px] font-black uppercase text-ust-gold">ThomFoodie Directory</p>
          <h1 className="mt-3 font-display text-[64px] font-black leading-[0.92] text-ust-cream">
            Ano <span className="text-ust-gold">Tara?</span>
          </h1>
          <p className="mt-5 max-w-[17rem] text-[16px] font-bold leading-7 text-ust-cream/82">
            Food picks around UST, made easier.
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18, duration: 0.55 }}
        className="relative z-10 mt-auto space-y-4"
      >
        <div className="grid gap-3">
          {[
            { icon: Search, title: 'Discover', body: 'Find food near UST by budget, craving, or crowd.' },
            { icon: MapPin, title: 'Explore', body: "See what's around you with crowd hints." },
          ].map((item) => {
            const Icon = item.icon
            return (
              <div className="flex items-center gap-3" key={item.title}>
                <span className="grid h-11 w-11 place-items-center rounded-full border border-ust-gold/45 text-ust-gold">
                  <Icon size={19} />
                </span>
                <div>
                  <p className="text-[13px] font-black">{item.title}</p>
                  <p className="text-[12px] font-bold leading-5 text-ust-cream/72">{item.body}</p>
                </div>
              </div>
            )
          })}
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={onStart}
          className="flex w-full items-center justify-center gap-2 rounded-[22px] bg-ust-gold px-5 py-4 text-[15px] font-black text-ust-black shadow-lift"
        >
          Tara, kain!
          <ArrowRight size={18} strokeWidth={2.8} />
        </motion.button>
      </motion.div>
    </section>
  )
}

'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { BURGERS, type BurgerId } from '../lib/burgers'
import CountUp from './CountUp'
import GradientWaves from './GradientWaves/GradientWaves'

const easeOut = [0.22, 1, 0.36, 1] as const

function priceNumber(price: string): number {
  return parseInt(price.replace(/\D/g, ''), 10)
}

export default function Hero() {
  const [activeId, setActiveId] = useState<BurgerId>('classic')
  const active = BURGERS.find((b) => b.id === activeId)!

  return (
    <section id="hero" className="relative min-h-[100svh] overflow-hidden bg-void">
      {/* Живой волновой фон (перевёрнут на 180°) */}
      <div aria-hidden className="absolute inset-0 z-0 rotate-180">
        <GradientWaves
          horizonColor="#2a1004"
          waveColor="#ff8c42"
          crestColor="#ffd700"
          speed={0.45}
          amplitude={2.6}
          waveScale={0.55}
          waveRatio={0.9}
          swell={30}
          turbulence={18}
          tilt={1.11}
          zoom={1}
          height={5.5}
          fogDepth={22}
          detail="medium"
          brightness={1.35}
          opacity={1.0}
          mouseInteraction
          parallaxStrength={0.4}
          grain
          grainIntensity={0.05}
        />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(ellipse 75% 65% at 50% 45%, transparent 45%, rgba(10,10,10,0.3) 80%, rgba(10,10,10,0.6) 100%)'
        }}
      />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1280px] flex-col items-center px-4 pb-16 pt-28 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: easeOut }}
          className="text-center"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-gold">
            EL FUEGO · огонь и характер
          </p>
          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl">
            Выбери свой <span className="italic text-gold">характер</span>
          </h1>
        </motion.div>

        {/* Сцена с бургером */}
        <div className="relative mt-6 flex w-full max-w-xl flex-1 items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, scale: 0.85, rotate: -3 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 1.08, rotate: 2 }}
              transition={{ duration: 0.55, ease: easeOut }}
              className="relative aspect-square w-full max-w-[480px] overflow-hidden rounded-[3rem] border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.65)]"
            >
              <Image
                src={active.img}
                alt={active.name}
                fill
                priority
                sizes="(max-width: 768px) 90vw, 480px"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>

          {/* Информация о бургере */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`info-${active.id}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, delay: 0.15, ease: easeOut }}
              className="absolute bottom-0 left-0 right-0 text-center"
            >
              <p className="text-sm uppercase tracking-[0.25em] text-smoke">{active.tagline}</p>
              <div className="mt-3 flex items-center justify-center gap-6 text-sm text-white/70">
                <span>{active.kcal}</span>
                <span aria-hidden className="h-1 w-1 rounded-full bg-gold" />
                <span>{active.weight}</span>
                <span aria-hidden className="h-1 w-1 rounded-full bg-gold" />
                <span className="font-display text-2xl font-bold text-gold">
                  <CountUp
                    key={active.id}
                    from={0}
                    to={priceNumber(active.price)}
                    duration={1.2}
                    separator=" "
                    className="tabular-nums"
                  />
                  {' ₽'}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Кнопки выбора */}
        <div className="mt-20 grid w-full max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3" role="tablist" aria-label="Выбор бургера">
          {BURGERS.map((b) => {
            const isActive = b.id === activeId
            return (
              <motion.button
                key={b.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(b.id)}
                whileHover={{ y: -3 }}
                className={`group relative overflow-hidden rounded-lg border px-5 py-4 text-left transition-colors duration-300 ${
                  isActive
                    ? 'border-gold/70 bg-white/[0.06]'
                    : 'border-white/10 bg-white/[0.02] hover:border-white/30'
                }`}
              >
                <span className="flex items-center justify-between gap-3">
                  <span>
                    <span className={`block font-display text-base font-bold ${isActive ? 'text-gold' : 'text-white'}`}>
                      {b.name}
                    </span>
                    <span className="mt-0.5 block text-xs text-smoke">{b.price}</span>
                  </span>
                  <span
                    aria-hidden
                    className={`h-2.5 w-2.5 shrink-0 rounded-full transition-all ${
                      isActive ? 'scale-110 bg-gold shadow-[0_0_12px_rgba(212,175,55,0.8)]' : 'bg-white/15 group-hover:bg-white/40'
                    }`}
                  />
                </span>
                {isActive && (
                  <motion.span
                    layoutId="burger-tab-line"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent"
                  />
                )}
              </motion.button>
            )
          })}
        </div>

        <a
          href="#menu"
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/80 transition-all hover:border-gold hover:text-gold"
        >
          Смотреть меню
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </a>
      </div>
    </section>
  )
}

'use client'

import { motion } from 'framer-motion'

const easeOut = [0.22, 1, 0.36, 1] as const

const facts = [
  { num: '450°C', label: 'жар на гриле — корочка за 90 секунд' },
  { num: '24 часа', label: 'выдержка фарша перед жаркой' },
  { num: '0', label: 'компромиссов по качеству мяса' }
]

export default function Story() {
  return (
    <section id="story" className="speckle-bg relative py-24 md:py-32">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-14 px-4 md:px-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: easeOut }}
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gold">Философия</p>
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight md:text-5xl">
            Мы не готовим. Мы добываем вкус
          </h2>
          <p className="mt-6 max-w-lg leading-relaxed text-smoke">
            В мире полно бургеров, которые просто «перекусить». Мы делали другой — тот,
            ради которого вы отмените встречу. Мраморная говядина, живой огонь и наглость
            подавать классику без компромиссов.
          </p>
          <p className="mt-4 max-w-lg leading-relaxed text-smoke">
            Фарш рубится руками каждое утро в семь. Гриль раскаляется до 450 градусов.
            И когда огонь касается мяса — начинается то, ради чего всё затевалось.
          </p>

          <dl className="mt-10 space-y-6">
            {facts.map((f, i) => (
              <motion.div
                key={f.num}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: easeOut }}
                className="flex items-baseline gap-5 border-l-2 border-gold/40 pl-5"
              >
                <dt className="font-display text-2xl font-bold text-gold md:text-3xl">{f.num}</dt>
                <dd className="text-sm text-smoke">{f.label}</dd>
              </motion.div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: easeOut }}
          className="relative mx-auto aspect-square w-full max-w-md"
        >
          <div aria-hidden className="absolute inset-0 rounded-full bg-gradient-to-br from-ember/15 via-transparent to-gold/10 blur-2xl" />
          <div
            aria-hidden
            className="absolute inset-4 rounded-full border border-white/10"
            style={{ boxShadow: 'inset 0 0 60px rgba(212,175,55,0.08)' }}
          />
          <blockquote className="absolute inset-0 flex flex-col items-center justify-center px-10 text-center">
            <span className="font-display text-5xl leading-none text-gold" aria-hidden>«</span>
            <p className="mt-2 font-display text-xl italic leading-snug md:text-2xl">
              Фастфуд кормит. Мы — будим.
            </p>
            <footer className="mt-5 text-xs uppercase tracking-[0.25em] text-smoke">
              Диего Фуэго · шеф и основатель
            </footer>
          </blockquote>
        </motion.div>
      </div>
    </section>
  )
}

'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

const easeOut = [0.22, 1, 0.36, 1] as const

const steps = [
  {
    num: '01',
    title: 'Мясо рубим сами',
    text: 'Каждое утро в 7:00 мраморная говядина превращается в фарш грубого помола. Никакого замороженного полуфабриката — только то, что сделали своими руками сегодня.'
  },
  {
    num: '02',
    title: 'Огонь делает остальное',
    text: 'Открытый гриль, 450°C, дубовые дрова. Котлета получает горько-дымную корочку за 90 секунд и остаётся сочной внутри. Это физика, а не магия.'
  },
  {
    num: '03',
    title: 'Собираем перед вами',
    text: 'Открытая кухня: вы видите каждый шаг. Бриошь подрумянивается на решётке, сыр тянется, соус ставится точкой — как подпись художника.'
  }
]

export default function Kitchen() {
  return (
    <section id="kitchen" className="speckle-bg relative py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-4 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: easeOut }}
          className="mb-14 text-center"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gold">Наша кухня</p>
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            Здесь всё честно
          </h2>
        </motion.div>

        {/* Большое фото */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, ease: easeOut }}
          className="relative mb-16 overflow-hidden rounded-2xl border border-white/10"
        >
          <div className="relative aspect-[16/8] w-full">
            <Image
              src="/burgers/kitchen.png"
              alt="Открытая кухня EL FUEGO: повар жарит котлеты на живом огне"
              fill
              sizes="(max-width: 768px) 100vw, 1200px"
              className="object-cover"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent" />
            <p className="absolute bottom-5 left-6 font-display text-lg italic text-white/85">
              Открытый гриль · дубовые дрова · ноль компромиссов
            </p>
          </div>
        </motion.div>

        {/* Шаги */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: easeOut }}
              className="rounded-xl border border-white/10 bg-slate2 p-7 transition-colors hover:border-gold/40"
            >
              <p className="font-display text-4xl font-bold text-gold/30">{s.num}</p>
              <h3 className="mt-4 font-display text-xl font-bold">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-smoke">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

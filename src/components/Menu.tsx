'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { BURGERS } from '../lib/burgers'
import CountUp from './CountUp'

const easeOut = [0.22, 1, 0.36, 1] as const

function priceNumber(price: string): number {
  return parseInt(price.replace(/\D/g, ''), 10)
}

const extras = [
  { name: 'Копчёная картошка', desc: 'Дубовая щепа, паприка', price: '240 ₽' },
  { name: 'Трюфельные стрипсы', desc: 'Куриное филе, трюфельный соус', price: '320 ₽' },
  { name: 'Лимонад «Дым»', desc: 'Обожжённый лайм, розмарин', price: '210 ₽' }
]

export default function Menu() {
  return (
    <section id="menu" className="speckle-bg py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-4 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: easeOut }}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gold">Меню</p>
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            Три характера
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {BURGERS.map((b, i) => (
            <motion.article
              key={b.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: easeOut }}
              whileHover={{ y: -8 }}
              className={`group overflow-hidden rounded-xl border transition-shadow ${
                b.id === 'gold'
                  ? 'border-gold/50 shadow-[0_0_50px_rgba(212,175,55,0.12)]'
                  : 'border-white/10 hover:shadow-[0_20px_60px_rgba(0,0,0,0.6)]'
              }`}
            >
              <div className="flex justify-center bg-slate2 px-6 pb-2 pt-8">
                <div className="relative aspect-square w-full max-w-[260px] overflow-hidden rounded-full border-2 border-gold/30 shadow-[0_16px_40px_rgba(0,0,0,0.6)]">
                  <Image
                    src={b.img}
                    alt={b.name}
                    fill
                    sizes="260px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
              <div className="bg-slate2 p-6">
                <h3 className={`font-display text-xl font-bold ${b.id === 'gold' ? 'text-gold' : ''}`}>
                  {b.name}
                  {b.id === 'gold' && (
                    <span className="ml-2 inline-block rounded-full bg-gold px-2.5 py-0.5 align-middle text-[10px] font-bold uppercase tracking-widest text-void">
                      Signature
                    </span>
                  )}
                </h3>
                <p className="mt-2 min-h-[60px] text-sm leading-relaxed text-smoke">{b.desc}</p>
                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="font-display text-xl font-bold">
                    <CountUp
                      from={0}
                      to={priceNumber(b.price)}
                      duration={1.6}
                      separator=" "
                      className="tabular-nums"
                    />
                    {' ₽'}
                  </span>
                  <a
                    href="#contacts"
                    className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors hover:border-gold hover:text-gold"
                  >
                    Заказать
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          <h3 className="mb-8 text-center font-display text-2xl font-bold">К бургеру</h3>
          <div className="grid gap-4 sm:grid-cols-3">
            {extras.map((e, i) => (
              <motion.div
                key={e.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-lg border border-white/10 bg-slate2 p-5 text-center"
              >
                <p className="font-display font-bold">{e.name}</p>
                <p className="mt-1 text-xs text-smoke">{e.desc}</p>
                <p className="mt-3 text-sm font-semibold text-gold">{e.price}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

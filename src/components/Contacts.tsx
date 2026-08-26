'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const easeOut = [0.22, 1, 0.36, 1] as const

export default function Contacts() {
  const [sent, setSent] = useState(false)

  return (
    <section id="contacts" className="speckle-bg relative overflow-hidden py-24 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 50% 60% at 50% 110%, rgba(201,111,46,0.15), transparent 65%)'
        }}
      />
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8, ease: easeOut }}
        className="relative mx-auto max-w-[720px] px-4 text-center md:px-12"
      >
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gold">Заказ и бронь</p>
        <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
          Разожги аппетит
        </h2>
        <p className="mx-auto mt-4 max-w-md text-smoke">
          Оставь заявку — перезвоним за 10 минут, соберём заказ или забронируем стол у открытой кухни.
        </p>

        {sent ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mx-auto mt-12 max-w-md rounded-xl border border-gold/40 bg-white/[0.04] p-8"
          >
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gold/15 text-gold">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>
            <p className="font-display text-xl font-bold">Заявка принята!</p>
            <p className="mt-2 text-sm text-smoke">Перезвоним в течение 10 минут.</p>
          </motion.div>
        ) : (
          <form
            className="mx-auto mt-12 grid max-w-md grid-cols-1 gap-4 text-left"
            onSubmit={(e) => {
              e.preventDefault()
              setSent(true)
            }}
          >
            <input
              required
              placeholder="Ваше имя"
              className="rounded-lg border border-white/12 bg-white/[0.04] px-5 py-3.5 text-white placeholder:text-white/35 transition-colors focus:border-gold focus:outline-none"
            />
            <input
              required
              type="tel"
              placeholder="Телефон"
              className="rounded-lg border border-white/12 bg-white/[0.04] px-5 py-3.5 text-white placeholder:text-white/35 transition-colors focus:border-gold focus:outline-none"
            />
            <textarea
              rows={3}
              placeholder="Что закажем? (необязательно)"
              className="resize-none rounded-lg border border-white/12 bg-white/[0.04] px-5 py-3.5 text-white placeholder:text-white/35 transition-colors focus:border-gold focus:outline-none"
            />
            <button
              type="submit"
              className="mt-2 rounded-lg bg-gold py-4 text-xs font-bold uppercase tracking-[0.2em] text-void transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(212,175,55,0.25)]"
            >
              Отправить заявку
            </button>
          </form>
        )}

        <div className="mt-14 flex flex-col items-center gap-2 text-sm text-smoke md:flex-row md:justify-center md:gap-8">
          <span>ул. Грильная, 7 · ежедневно 11:00–23:00</span>
          <span aria-hidden className="hidden h-1 w-1 rounded-full bg-gold md:block" />
          <span>+7 (900) 000-00-00</span>
        </div>
      </motion.div>
    </section>
  )
}

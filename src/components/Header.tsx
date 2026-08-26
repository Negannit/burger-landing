'use client'

import { useEffect, useState } from 'react'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? 'bg-void/85 shadow-lg backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 md:h-20 md:px-12">
        <a href="#hero" className="font-display text-xl font-bold tracking-wide text-white">
          EL <span className="text-gold">FUEGO</span>
        </a>
        <nav className="hidden gap-8 md:flex" aria-label="Основная навигация">
          {[
            ['#story', 'О нас'],
            ['#kitchen', 'Кухня'],
            ['#menu', 'Меню'],
            ['#contacts', 'Контакты']
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="text-xs font-semibold uppercase tracking-[0.2em] text-smoke transition-colors hover:text-gold"
            >
              {label}
            </a>
          ))}
        </nav>
        <a
          href="#contacts"
          className="rounded-full bg-gold px-5 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-void transition-transform hover:-translate-y-0.5"
        >
          Заказать
        </a>
      </div>
    </header>
  )
}

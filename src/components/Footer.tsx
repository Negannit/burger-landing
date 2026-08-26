export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 px-4 md:flex-row md:px-12">
        <p className="font-display text-lg font-bold tracking-wide">
          EL <span className="text-gold">FUEGO</span>
        </p>
        <p className="text-xs uppercase tracking-wider text-smoke">
          © 2026 EL FUEGO · Сделано на живом огне
        </p>
      </div>
    </footer>
  )
}

import { Calendar, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { evento, img } from '../lib/evento'
import { EnlaceTaza } from './TransicionTaza'

const enlaces = [
  { id: 'conferencia', label: 'La conferencia' },
  { id: 'conferencista', label: 'Conferencista' },
  { id: 'evento', label: 'Evento' },
]

/**
 * Header fijo de la landing: transparente sobre la portada y, al hacer scroll,
 * se compacta con fondo rojo, muestra la fecha del evento y una barra de progreso.
 */
export function HeaderPegajoso() {
  const [compacto, setCompacto] = useState(false)
  const [progreso, setProgreso] = useState(0)
  const [activa, setActiva] = useState('')
  const [menuAbierto, setMenuAbierto] = useState(false)

  // Estado de scroll y barra de progreso
  useEffect(() => {
    let frame = 0
    const medir = () => {
      frame = 0
      const y = window.scrollY
      const total = document.documentElement.scrollHeight - window.innerHeight
      setCompacto(y > 40)
      setProgreso(total > 0 ? Math.min(1, y / total) : 0)

      // Sección activa: la última cuyo inicio ya pasó el 40% de la pantalla
      const linea = window.innerHeight * 0.4
      let actual = ''
      for (const e of enlaces) {
        const el = document.getElementById(e.id)
        if (el && el.getBoundingClientRect().top <= linea) actual = e.id
      }
      setActiva(actual)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(medir)
    }
    medir()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  // Cerrar menú con Escape
  useEffect(() => {
    if (!menuAbierto) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuAbierto(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuAbierto])

  const solido = compacto || menuAbierto

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,padding] duration-300 ${
        solido ? 'bg-rojo/95 shadow-[0_8px_30px_rgb(42_15_6/0.25)] backdrop-blur-md' : 'cursor-taza bg-transparent'
      }`}
    >
      <nav
        className={`mx-auto flex items-center justify-between px-6 transition-[padding] duration-300 md:px-20 ${
          compacto ? 'py-3' : 'py-5 md:py-8'
        }`}
      >
        <a href="#top" className="flex items-center gap-2.5 md:gap-4" aria-label="Cultural, ir al inicio">
          {compacto ? (
            <img src={img.wordmarkCrema} alt="" className="w-[52px] md:w-[58px]" />
          ) : (
            <>
              <img src={img.iconC} alt="" className="h-[31px] md:h-[39px]" />
              <span className="max-w-[110px] text-[11px] leading-tight font-semibold tracking-wider text-crema md:max-w-none md:text-sm">
                {evento.organiza} presenta
              </span>
            </>
          )}
        </a>

        <div className="hidden items-center gap-9 md:flex">
          {enlaces.map((e) => (
            <a
              key={e.id}
              href={`#${e.id}`}
              aria-current={activa === e.id ? 'true' : undefined}
              className={`relative py-1 text-[15px] transition-colors hover:text-white ${
                activa === e.id ? 'font-semibold text-white' : 'text-crema'
              }`}
            >
              {e.label}
              <span
                className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-naranja transition-transform duration-300 ${
                  activa === e.id ? 'scale-x-100' : 'scale-x-0'
                }`}
                aria-hidden="true"
              />
            </a>
          ))}
          <EnlaceTaza
            to="/reservar"
            className={`rounded-full border-[1.5px] border-crema px-[22px] py-3 text-[15px] font-bold transition-colors ${
              compacto ? 'bg-crema text-rojo hover:bg-white' : 'text-crema hover:bg-crema hover:text-rojo'
            }`}
          >
            Registrarme
          </EnlaceTaza>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          {compacto && !menuAbierto && (
            <EnlaceTaza to="/reservar" className="rounded-full bg-crema px-4 py-2.5 text-[13px] font-extrabold text-rojo">
              Reservar
            </EnlaceTaza>
          )}
          <button
            type="button"
            onClick={() => setMenuAbierto((v) => !v)}
            className="flex size-11 items-center justify-center rounded-full border-[1.5px] border-crema/40 text-crema"
            aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuAbierto}
            aria-controls="menu-movil"
          >
            {menuAbierto ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Menú móvil */}
      <div
        id="menu-movil"
        className={`grid overflow-hidden transition-[grid-template-rows] duration-300 md:hidden ${
          menuAbierto ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="min-h-0">
          <div className="flex flex-col gap-1 px-6 pb-5">
            {enlaces.map((e) => (
              <a
                key={e.id}
                href={`#${e.id}`}
                onClick={() => setMenuAbierto(false)}
                className={`rounded-xl px-4 py-3 font-semibold text-crema hover:bg-white/10 ${activa === e.id ? 'bg-white/10' : ''}`}
              >
                {e.label}
              </a>
            ))}
            <p className="flex items-center gap-2 px-4 py-2 text-[13px] font-semibold text-naranja">
              <Calendar size={15} aria-hidden="true" />
              {evento.fechaCorta} · {evento.hora} · {evento.lugar}
            </p>
            <EnlaceTaza
              to="/reservar"
              onClick={() => setMenuAbierto(false)}
              className="mt-1 rounded-xl bg-crema px-4 py-3 text-center font-extrabold text-rojo"
            >
              Registrarme
            </EnlaceTaza>
          </div>
        </div>
      </div>

      {/* Barra de progreso de lectura */}
      <div
        className={`absolute inset-x-0 bottom-0 h-[3px] origin-left bg-naranja transition-opacity duration-300 ${
          compacto ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ transform: `scaleX(${progreso})` }}
        aria-hidden="true"
      />
    </header>
  )
}

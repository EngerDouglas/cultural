import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { img } from '../lib/evento'

/** Duración del llenado de la taza antes de cambiar de pantalla (ms). Debe coincidir con index.css. */
const LLENADO_MS = 1100
/** Duración del desvanecido de salida (ms). */
const SALIDA_MS = 450

type Fase = 'oculta' | 'llenando' | 'saliendo'

const TransicionContext = createContext<(to: string) => void>(() => {})

export function useIrA() {
  return useContext(TransicionContext)
}

function prefiereMenosMovimiento() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function TransicionTazaProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [fase, setFase] = useState<Fase>('oculta')
  const timers = useRef<number[]>([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const irA = useCallback(
    (to: string) => {
      if (fase !== 'oculta') return
      const destino = to.split('#')[0] || '/'
      if (destino === pathname || prefiereMenosMovimiento()) {
        navigate(to)
        return
      }
      setFase('llenando')
      timers.current.push(
        window.setTimeout(() => {
          navigate(to)
          setFase('saliendo')
          timers.current.push(window.setTimeout(() => setFase('oculta'), SALIDA_MS))
        }, LLENADO_MS),
      )
    },
    [fase, navigate, pathname],
  )

  return (
    <TransicionContext.Provider value={irA}>
      {children}
      {fase !== 'oculta' && <PantallaTaza saliendo={fase === 'saliendo'} />}
    </TransicionContext.Provider>
  )
}

/** Ola de la superficie del café: periodo de 50 unidades para que el bucle sea continuo. */
const OLA = (() => {
  let d = 'M-100 70'
  for (let x = -100; x < 300; x += 50) d += ' q12.5 -7 25 0 q12.5 7 25 0'
  return `${d} V220 H-100 Z`
})()

const CUERPO = 'M40 58 H150 V118 Q150 166 95 166 Q40 166 40 118 Z'

function PantallaTaza({ saliendo }: { saliendo: boolean }) {
  return (
    <div
      role="status"
      aria-label="Cargando"
      className={`taza-overlay fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-rojo ${
        saliendo ? 'taza-overlay--saliendo' : ''
      }`}
    >
      <svg viewBox="0 0 200 190" className="w-[180px] md:w-[220px]" aria-hidden="true">
        <defs>
          <clipPath id="taza-interior">
            <path d={CUERPO} />
          </clipPath>
        </defs>
        {/* Plato */}
        <ellipse cx="95" cy="174" rx="78" ry="9" fill="var(--color-crema)" opacity="0.35" />
        {/* Asa */}
        <path
          d="M148 78 Q184 78 184 104 Q184 130 148 130"
          fill="none"
          stroke="var(--color-crema)"
          strokeWidth="11"
          strokeLinecap="round"
        />
        {/* Taza */}
        <path d={CUERPO} fill="var(--color-crema)" />
        {/* Café llenándose */}
        <g clipPath="url(#taza-interior)">
          <g className="taza-liquido">
            <path className="taza-ola" d={OLA} fill="var(--color-cafe)" />
          </g>
        </g>
        {/* Borde superior */}
        <rect x="36" y="52" width="118" height="9" rx="4.5" fill="var(--color-crema)" />
      </svg>
      <img src={img.wordmarkCrema} alt="" className="w-[110px] opacity-90" />
    </div>
  )
}

interface EnlaceTazaProps {
  to: string
  className?: string
  children: ReactNode
  'aria-label'?: string
  onClick?: () => void
}

/** Enlace interno que cambia de pantalla con la animación de la taza. */
export function EnlaceTaza({ to, className, children, onClick, ...rest }: EnlaceTazaProps) {
  const irA = useIrA()
  function manejar(e: MouseEvent<HTMLAnchorElement>) {
    // Respetar abrir en pestaña nueva (cmd/ctrl/clic medio)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    onClick?.()
    irA(to)
  }
  return (
    <a href={to} onClick={manejar} className={className} {...rest}>
      {children}
    </a>
  )
}

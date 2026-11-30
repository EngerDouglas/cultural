import type { CSSProperties } from 'react'

interface GranoProps {
  className?: string
  /** Rotación en grados */
  rotate?: number
  color?: 'cafe' | 'naranja'
}

/** Grano de café plano, mismo trazo que en el diseño (posicionado absoluto). */
export function Grano({ className = '', rotate = 0, color = 'cafe' }: GranoProps) {
  // Desfase según el giro para que no floten todos sincronizados
  const desfase = `${-((Math.abs(rotate) % 7) * 0.6).toFixed(1)}s`
  return (
    <div className={`pointer-events-none absolute h-10 w-7 ${className}`} aria-hidden="true">
      <GranoSvg
        color={color}
        className="grano-flota block h-10 w-7"
        style={{ '--r': `${rotate}deg`, animationDelay: desfase } as CSSProperties}
      />
    </div>
  )
}

interface GranoSvgProps {
  className?: string
  color?: 'cafe' | 'naranja'
  style?: CSSProperties
}

/** SVG del grano sin posición, para usarlo dentro de animaciones. */
export function GranoSvg({ className = '', color = 'cafe', style }: GranoSvgProps) {
  const fill = color === 'cafe' ? 'var(--color-cafe)' : 'var(--color-naranja)'
  const surco = color === 'cafe' ? 'var(--color-cafe-oscuro)' : '#9c6430'
  return (
    <svg viewBox="0 0 28 40" aria-hidden="true" className={className} style={style}>
      <ellipse cx="14" cy="20" rx="14" ry="20" fill={fill} />
      <path
        d="M14 4 C 9 13, 19 26, 14 36"
        fill="none"
        stroke={surco}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

interface ArcoCProps {
  className?: string
  /** Lado donde queda la abertura de la C */
  abertura?: 'derecha' | 'izquierda'
  color?: string
}

/** Anillo en forma de "C" translúcido usado como fondo decorativo. */
export function ArcoC({ className = '', abertura = 'derecha', color = 'rgb(240 231 197 / 0.08)' }: ArcoCProps) {
  // innerRadius 0.52 del diseño → grosor 24% del diámetro
  const r = 38
  const circ = 2 * Math.PI * r
  const arco = (290 / 360) * circ
  const giro = abertura === 'derecha' ? 35 : 215
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      <circle
        cx="50"
        cy="50"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="24"
        strokeDasharray={`${arco} ${circ}`}
        transform={`rotate(${giro} 50 50)`}
      />
    </svg>
  )
}

interface LogoCafeProps {
  className?: string
}

/**
 * Logo oficial de Café Santo Domingo, sin fondo. Lleva un borde crema recortado
 * al contorno de las letras para que se lea sobre los fondos rojo y café de la marca.
 */
export function LogoCafeSantoDomingo({ className = '' }: LogoCafeProps) {
  return <img src="/assets/logo-cafe-santo-domingo.png" alt="Café Santo Domingo" className={`w-auto object-contain ${className}`} />
}

import type { CSSProperties } from 'react'
import { GranoSvg } from './Deco'

interface GranoCayendo {
  /** Posición horizontal en % del ancho */
  x: number
  /** Escala del grano (profundidad) */
  escala: number
  /** Duración de la caída en segundos */
  dur: number
  /** Desfase inicial en segundos (negativo = ya va cayendo al cargar) */
  delay: number
  /** Giro inicial y final en grados */
  r0: number
  r1: number
  /** Posición vertical si el usuario prefiere menos movimiento (%) */
  yEstatico: number
  /** Solo en escritorio */
  soloEscritorio?: boolean
}

// Valores fijos (no aleatorios) para que el render sea estable entre visitas.
const granos: GranoCayendo[] = [
  { x: 4, escala: 0.9, dur: 9, delay: -1, r0: 20, r1: 200, yEstatico: 18 },
  { x: 11, escala: 0.6, dur: 13, delay: -7, r0: -40, r1: 140, yEstatico: 62, soloEscritorio: true },
  { x: 17, escala: 1.15, dur: 10, delay: -4, r0: 60, r1: 300, yEstatico: 40 },
  { x: 24, escala: 0.7, dur: 12, delay: -9, r0: 10, r1: -170, yEstatico: 80, soloEscritorio: true },
  { x: 31, escala: 0.55, dur: 14, delay: -2, r0: -20, r1: 160, yEstatico: 12, soloEscritorio: true },
  { x: 34, escala: 0.8, dur: 11, delay: -6, r0: 45, r1: 225, yEstatico: 70, soloEscritorio: true },
  { x: 66, escala: 0.6, dur: 14, delay: -8, r0: 0, r1: 180, yEstatico: 15, soloEscritorio: true },
  { x: 69, escala: 1.05, dur: 10, delay: -5, r0: -30, r1: 210, yEstatico: 55 },
  { x: 76, escala: 0.65, dur: 13, delay: -10, r0: 70, r1: 250, yEstatico: 32, soloEscritorio: true },
  { x: 83, escala: 0.95, dur: 9.5, delay: -2.5, r0: -15, r1: -195, yEstatico: 20 },
  { x: 90, escala: 0.7, dur: 12.5, delay: -6.5, r0: 40, r1: 220, yEstatico: 48 },
  { x: 96, escala: 1.1, dur: 11, delay: -9.5, r0: -50, r1: 130, yEstatico: 75, soloEscritorio: true },
  { x: 1, escala: 0.75, dur: 11.5, delay: -0.5, r0: 15, r1: 195, yEstatico: 5 },
  { x: 8, escala: 0.6, dur: 14.5, delay: -12, r0: -70, r1: 110, yEstatico: 92, soloEscritorio: true },
]

/** Granos de café cayendo en el fondo de la portada. */
export function LluviaGranos() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      {granos.map((g, i) => {
        const lejos = g.escala < 0.7
        const estilo = {
          left: `${g.x}%`,
          '--dur': `${g.dur}s`,
          '--delay': `${g.delay}s`,
          '--r0': `${g.r0}deg`,
          '--r1': `${g.r1}deg`,
          '--y-estatico': `${g.yEstatico}%`,
        } as CSSProperties
        return (
          <div key={i} className={`grano-cae absolute top-0 ${g.soloEscritorio ? 'hidden md:block' : ''}`} style={estilo}>
            <div className="grano-vaiven">
              <GranoSvg
                className="block h-10 w-7"
                style={{
                  transform: `scale(${g.escala})`,
                  opacity: lejos ? 0.55 : 0.95,
                  filter: lejos ? 'blur(1px)' : undefined,
                }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}

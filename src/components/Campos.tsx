import { Check, ChevronDown } from 'lucide-react'
import type { InputHTMLAttributes, ReactNode } from 'react'

const baseCampo =
  'h-[52px] w-full rounded-[14px] border-[1.5px] border-cafe/15 bg-white px-4 text-[15px] text-cafe placeholder:text-cafe/40 outline-none transition-colors focus:border-2 focus:border-rojo'

interface CampoProps extends InputHTMLAttributes<HTMLInputElement> {
  etiqueta: string
  error?: string
  prefijo?: string
}

export function Campo({ etiqueta, error, prefijo, id, className = '', ...rest }: CampoProps) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="text-sm font-bold">
        {etiqueta}
      </label>
      <div className="relative">
        {prefijo && (
          <span className="absolute top-1/2 left-4 -translate-y-1/2 text-[15px] font-bold">{prefijo}</span>
        )}
        <input
          id={id}
          className={`${baseCampo} ${prefijo ? 'pl-11' : ''} ${error ? 'border-rojo!' : ''}`}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          {...rest}
        />
      </div>
      {error && (
        <p id={`${id}-error`} className="text-[13px] font-semibold text-rojo">
          {error}
        </p>
      )}
    </div>
  )
}

interface SelectorProps {
  id: string
  etiqueta: string
  valor: string
  opciones: string[]
  placeholder?: string
  onChange: (v: string) => void
  className?: string
}

export function Selector({ id, etiqueta, valor, opciones, placeholder, onChange, className = '' }: SelectorProps) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="text-sm font-bold">
        {etiqueta}
      </label>
      <div className="relative">
        <select
          id={id}
          value={valor}
          onChange={(e) => onChange(e.target.value)}
          className={`${baseCampo} appearance-none pr-11 ${valor ? '' : 'text-cafe/40!'}`}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {opciones.map((o) => (
            <option key={o} value={o} className="text-cafe">
              {o}
            </option>
          ))}
        </select>
        <ChevronDown size={18} className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2" aria-hidden="true" />
      </div>
    </div>
  )
}

interface PildorasProps<T extends string> {
  nombre: string
  opciones: { valor: T; label: string; icono?: ReactNode }[]
  valor: T | ''
  onChange: (v: T) => void
  className?: string
  /** Las píldoras ocupan todo el ancho en columna (móvil) */
  apiladas?: boolean
}

export function Pildoras<T extends string>({ nombre, opciones, valor, onChange, className = '', apiladas }: PildorasProps<T>) {
  return (
    <div role="radiogroup" aria-label={nombre} className={`flex gap-2 ${apiladas ? 'flex-col md:flex-row md:flex-wrap md:gap-3' : 'flex-wrap md:gap-3'} ${className}`}>
      {opciones.map((o) => {
        const activa = valor === o.valor
        return (
          <button
            key={o.valor}
            type="button"
            role="radio"
            aria-checked={activa}
            onClick={() => onChange(o.valor)}
            className={`flex items-center justify-center gap-2 rounded-full px-[18px] py-3 text-sm transition-colors md:px-[22px] md:py-3.5 md:text-[15px] ${
              activa
                ? 'bg-cafe font-bold text-crema'
                : 'border-[1.5px] border-cafe/20 font-semibold text-cafe hover:border-cafe/50'
            } ${apiladas ? 'w-full md:w-auto' : ''}`}
          >
            {activa && (o.icono ?? <Check size={16} className="text-naranja" aria-hidden="true" />)}
            {o.label}
          </button>
        )
      })}
    </div>
  )
}

interface PildorasMultiplesProps {
  nombre: string
  opciones: string[]
  valores: string[]
  onChange: (v: string[]) => void
  /** Opción que, al marcarse, desmarca las demás (p. ej. "Nada") */
  exclusiva?: string
}

export function PildorasMultiples({ nombre, opciones, valores, onChange, exclusiva }: PildorasMultiplesProps) {
  function alternar(o: string) {
    if (valores.includes(o)) return onChange(valores.filter((v) => v !== o))
    if (o === exclusiva) return onChange([o])
    onChange([...valores.filter((v) => v !== exclusiva), o])
  }
  return (
    <div role="group" aria-label={nombre} className="flex flex-wrap gap-2 md:gap-3">
      {opciones.map((o) => {
        const activa = valores.includes(o)
        return (
          <button
            key={o}
            type="button"
            role="checkbox"
            aria-checked={activa}
            onClick={() => alternar(o)}
            className={`flex items-center justify-center gap-2 rounded-full px-[18px] py-3 text-sm transition-colors md:px-[22px] md:py-3.5 md:text-[15px] ${
              activa
                ? 'bg-cafe font-bold text-crema'
                : 'border-[1.5px] border-cafe/20 font-semibold text-cafe hover:border-cafe/50'
            }`}
          >
            {activa && <Check size={16} className="text-naranja" aria-hidden="true" />}
            {o}
          </button>
        )
      })}
    </div>
  )
}

interface CasillaProps {
  marcada: boolean
  onChange: (v: boolean) => void
  children: ReactNode
}

export function Casilla({ marcada, onChange, children }: CasillaProps) {
  return (
    <label className="flex cursor-pointer items-start gap-2.5 text-[13px] leading-snug md:items-center md:text-sm">
      <input type="checkbox" className="peer sr-only" checked={marcada} onChange={(e) => onChange(e.target.checked)} />
      <span
        className={`mt-px flex size-[22px] shrink-0 items-center justify-center rounded-md border-[1.5px] transition-colors peer-focus-visible:outline-3 peer-focus-visible:outline-naranja md:mt-0 ${
          marcada ? 'border-rojo bg-rojo' : 'border-cafe/30 bg-white'
        }`}
        aria-hidden="true"
      >
        {marcada && <Check size={14} className="text-crema" />}
      </span>
      <span>{children}</span>
    </label>
  )
}

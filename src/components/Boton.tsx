import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { EnlaceTaza } from './TransicionTaza'

type Variante = 'crema' | 'rojo'

const variantes: Record<Variante, string> = {
  crema: 'bg-crema text-rojo hover:bg-white',
  rojo: 'bg-rojo text-crema hover:bg-[#9a1f1d]',
}

interface BotonProps {
  children: ReactNode
  variante?: Variante
  to?: string
  type?: 'button' | 'submit'
  className?: string
  icono?: ReactNode
  disabled?: boolean
}

export function Boton({
  children,
  variante = 'rojo',
  to,
  type = 'button',
  className = '',
  icono = <ArrowRight size={18} aria-hidden="true" />,
  disabled,
}: BotonProps) {
  const clases = `inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-[18px] text-base font-extrabold transition-colors disabled:opacity-60 ${variantes[variante]} ${className}`
  if (to) {
    return (
      <EnlaceTaza to={to} className={clases}>
        {children}
        {icono}
      </EnlaceTaza>
    )
  }
  return (
    <button type={type} className={clases} disabled={disabled}>
      {children}
      {icono}
    </button>
  )
}

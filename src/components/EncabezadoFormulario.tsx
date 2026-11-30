import { ArrowLeft } from 'lucide-react'
import { EnlaceTaza } from './TransicionTaza'
import { img } from '../lib/evento'

/** Barra roja superior de las páginas de reservación y encuesta (escritorio). */
export function BarraSuperior() {
  return (
    <header className="hidden items-center justify-between bg-rojo px-20 py-6 md:flex">
      <EnlaceTaza to="/" className="flex items-center">
        <img src={img.wordmarkCrema} alt="Cultural" className="w-[62px]" />
      </EnlaceTaza>
      <EnlaceTaza to="/" className="text-[15px] font-semibold text-crema hover:text-white">
        ← Volver a la conferencia
      </EnlaceTaza>
    </header>
  )
}

/** Navegación superior de las páginas de formulario en móvil. */
export function NavMovil() {
  return (
    <div className="flex items-center justify-between md:hidden">
      <EnlaceTaza to="/" aria-label="Volver a la conferencia" className="text-crema">
        <ArrowLeft size={24} />
      </EnlaceTaza>
      <img src={img.wordmarkCrema} alt="Cultural" className="w-14" />
      <span className="size-6" aria-hidden="true" />
    </div>
  )
}

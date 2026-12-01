import { CalendarCheck, CalendarX, CircleCheck } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Boton } from '../components/Boton'
import { ArcoC, Grano } from '../components/Deco'
import { BarraSuperior, NavMovil } from '../components/EncabezadoFormulario'
import { endpoints, enviarFormulario } from '../lib/enviar'
import { evento, img } from '../lib/evento'

type Respuesta = 'Sí' | 'No'

function OpcionAsistencia({
  activa,
  onClick,
  titulo,
  detalle,
  icono,
}: {
  activa: boolean
  onClick: () => void
  titulo: string
  detalle: string
  icono: ReactNode
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={activa}
      onClick={onClick}
      className={`flex flex-1 items-center gap-4 rounded-2xl p-5 text-left transition-colors md:p-6 ${
        activa ? 'bg-cafe text-crema' : 'border-[1.5px] border-cafe/20 bg-white text-cafe hover:border-cafe/50'
      }`}
    >
      <span className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${activa ? 'bg-crema/15 text-naranja' : 'bg-arena text-rojo'}`}>
        {icono}
      </span>
      <span className="flex flex-col gap-0.5">
        <span className="text-lg font-extrabold">{titulo}</span>
        <span className={`text-sm ${activa ? 'text-crema/75' : 'text-cafe/60'}`}>{detalle}</span>
      </span>
    </button>
  )
}

export function Asistencia() {
  const [asistira, setAsistira] = useState<Respuesta | ''>('')
  const [enviando, setEnviando] = useState(false)
  const [errorEnvio, setErrorEnvio] = useState('')
  const [listo, setListo] = useState(false)

  async function responder(r: Respuesta) {
    if (enviando) return
    setAsistira(r)
    setEnviando(true)
    setErrorEnvio('')
    try {
      await enviarFormulario(endpoints.asistencia, { asistira: r })
      setListo(true)
      window.scrollTo({ top: 0 })
    } catch (err) {
      setErrorEnvio(err instanceof Error ? err.message : 'No pudimos enviar tu respuesta.')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="min-h-svh bg-crema">
      <header className="relative overflow-hidden bg-rojo px-6 pt-5 pb-[90px] text-center md:px-20 md:pt-0 md:pb-8">
        <ArcoC className="-top-[100px] -left-[140px] size-[320px] md:-top-[160px] md:-left-[200px] md:size-[520px]" />
        <ArcoC abertura="izquierda" className="top-10 -right-[80px] hidden size-[440px] md:block" />
        <img
          src={img.taza}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute top-[262px] -right-[30px] w-[150px] -rotate-12 md:top-[200px] md:right-[10px] md:w-[300px]"
        />
        <Grano rotate={30} className="top-[250px] left-[30px] scale-75 md:top-[300px] md:left-[200px] md:scale-100" />
        <Grano rotate={-25} className="hidden md:block top-[250px] left-[290px] scale-75" />

        <div className="-mx-20 hidden md:block">
          <BarraSuperior />
        </div>
        <div className="relative flex flex-col items-center gap-3 md:gap-5">
          <div className="w-full">
            <NavMovil />
          </div>
          <h1 className="text-[28px] font-extrabold tracking-tight text-crema md:text-5xl">¿Vas a asistir?</h1>
          <p className="max-w-[620px] text-[15px] leading-normal text-crema/80 md:text-lg">
            Confírmanos tu asistencia a {evento.nombre}. Así preparamos todo para recibirte.
          </p>
        </div>
      </header>

      <div className="relative px-4 pb-12 md:px-0 md:pb-24">
        <div className="absolute inset-x-0 top-0 h-[70px] bg-rojo md:h-[110px]" aria-hidden="true" />

        <div className="relative mx-auto -mt-px max-w-[720px] rounded-[22px] bg-papel shadow-[0_24px_60px_rgb(73_30_13/0.15)] md:rounded-[28px]">
          {listo ? (
            <div className="flex flex-col items-center gap-5 px-6 py-16 text-center md:px-16">
              <CircleCheck size={64} className="text-rojo" aria-hidden="true" />
              <h2 className="text-[28px] font-extrabold tracking-tight md:text-4xl">
                {asistira === 'Sí' ? '¡Te esperamos!' : 'Gracias por avisarnos'}
              </h2>
              <p className="max-w-[460px] text-base leading-relaxed text-cafe/80">
                {asistira === 'Sí'
                  ? `Nos vemos el ${evento.fecha} a las ${evento.hora} en ${evento.lugar}.`
                  : `Lamentamos que no puedas acompañarnos. Esperamos verte en el próximo evento de ${evento.organiza}.`}
              </p>
              <Boton to="/">Volver a la conferencia</Boton>
            </div>
          ) : (
            <div>
              <div className="flex flex-col gap-1 border-b border-cafe/10 px-5 py-5 text-sm font-semibold md:flex-row md:justify-between md:px-10 md:py-6">
                <span className="text-cafe/60">
                  {evento.nombre} · {evento.fechaCorta} · {evento.hora}
                </span>
                <span className="text-rojo">{evento.lugar}</span>
              </div>

              <div className="flex flex-col gap-3 px-5 py-8 md:px-10 md:py-10">
                <div role="radiogroup" aria-label="¿Asistirás a la conferencia?" className="flex flex-col gap-3 md:flex-row">
                  <OpcionAsistencia
                    activa={asistira === 'Sí'}
                    onClick={() => responder('Sí')}
                    titulo={enviando && asistira === 'Sí' ? 'Enviando…' : 'Sí'}
                    detalle="Asistiré"
                    icono={<CalendarCheck size={24} aria-hidden="true" />}
                  />
                  <OpcionAsistencia
                    activa={asistira === 'No'}
                    onClick={() => responder('No')}
                    titulo={enviando && asistira === 'No' ? 'Enviando…' : 'No'}
                    detalle="No podré asistir"
                    icono={<CalendarX size={24} aria-hidden="true" />}
                  />
                </div>
                {errorEnvio && (
                  <p role="alert" className="text-[13px] font-semibold text-rojo">
                    {errorEnvio}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

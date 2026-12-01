import { CalendarCheck, CalendarX, CircleCheck, Send } from 'lucide-react'
import { useState, type FormEvent, type ReactNode } from 'react'
import { Boton } from '../components/Boton'
import { Campo } from '../components/Campos'
import { ArcoC, Grano } from '../components/Deco'
import { BarraSuperior, NavMovil } from '../components/EncabezadoFormulario'
import { endpoints, enviarFormulario } from '../lib/enviar'
import { evento, img } from '../lib/evento'

type Respuesta = 'Sí' | 'No'

interface Errores {
  nombre?: string
  correo?: string
  asistira?: string
}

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
  const [nombre, setNombre] = useState('')
  const [correo, setCorreo] = useState('')
  const [asistira, setAsistira] = useState<Respuesta | ''>('')
  const [errores, setErrores] = useState<Errores>({})
  const [enviando, setEnviando] = useState(false)
  const [errorEnvio, setErrorEnvio] = useState('')
  const [listo, setListo] = useState(false)

  function validar(): Errores {
    const e: Errores = {}
    if (nombre.trim().length < 3) e.nombre = 'Escribe tu nombre completo.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim())) e.correo = 'Escribe un correo válido.'
    if (!asistira) e.asistira = 'Elige una opción.'
    return e
  }

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault()
    const e = validar()
    setErrores(e)
    if (Object.keys(e).length > 0) return
    setEnviando(true)
    setErrorEnvio('')
    try {
      await enviarFormulario(endpoints.asistencia, {
        nombre: nombre.trim(),
        correo: correo.trim(),
        asistira,
      })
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
            <form noValidate onSubmit={onSubmit}>
              <div className="flex flex-col gap-1 border-b border-cafe/10 px-5 py-5 text-sm font-semibold md:flex-row md:justify-between md:px-10 md:py-6">
                <span className="text-cafe/60">
                  {evento.nombre} · {evento.fechaCorta} · {evento.hora}
                </span>
                <span className="text-rojo">{evento.lugar}</span>
              </div>

              <div className="flex flex-col gap-7 px-5 pt-6 pb-8 md:gap-8 md:px-10 md:pt-10 md:pb-10">
                <div className="flex flex-col gap-5 md:flex-row md:gap-4">
                  <Campo
                    id="as-nombre"
                    etiqueta="Nombre completo"
                    placeholder="Tu nombre y apellido"
                    autoComplete="name"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    error={errores.nombre}
                    className="flex-1"
                  />
                  <Campo
                    id="as-correo"
                    type="email"
                    etiqueta="Correo electrónico"
                    placeholder="nombre@correo.com"
                    autoComplete="email"
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}
                    error={errores.correo}
                    className="flex-1"
                  />
                </div>

                <fieldset className="flex flex-col gap-3">
                  <legend className="mb-3 text-[17px] font-extrabold md:text-[19px]">¿Asistirás a la conferencia?</legend>
                  <div role="radiogroup" aria-label="¿Asistirás a la conferencia?" className="flex flex-col gap-3 md:flex-row">
                    <OpcionAsistencia
                      activa={asistira === 'Sí'}
                      onClick={() => setAsistira('Sí')}
                      titulo="Sí, asistiré"
                      detalle="Cuenten conmigo"
                      icono={<CalendarCheck size={24} aria-hidden="true" />}
                    />
                    <OpcionAsistencia
                      activa={asistira === 'No'}
                      onClick={() => setAsistira('No')}
                      titulo="No podré asistir"
                      detalle="Esta vez no me es posible"
                      icono={<CalendarX size={24} aria-hidden="true" />}
                    />
                  </div>
                  {errores.asistira && <p className="text-[13px] font-semibold text-rojo">{errores.asistira}</p>}
                </fieldset>
              </div>

              <div className="flex rounded-b-[22px] bg-arena px-5 py-6 md:justify-end md:rounded-b-[28px] md:px-10 md:py-6">
                <div className="flex w-full flex-col gap-2 md:w-auto">
                  <Boton type="submit" disabled={enviando} className="w-full md:w-auto" icono={<Send size={18} aria-hidden="true" />}>
                    {enviando ? 'Enviando…' : 'Confirmar'}
                  </Boton>
                  {errorEnvio && (
                    <p role="alert" className="text-[13px] font-semibold text-rojo">
                      {errorEnvio}
                    </p>
                  )}
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

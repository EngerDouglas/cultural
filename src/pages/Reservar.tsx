import { Calendar, CircleCheck, Clock4, GraduationCap, MapPin, Mic, Minus, Plus, Ticket } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Boton } from '../components/Boton'
import { Campo, Casilla, Pildoras, Selector } from '../components/Campos'
import { BarraSuperior, NavMovil } from '../components/EncabezadoFormulario'
import { endpoints, enviarFormulario } from '../lib/enviar'
import { evento, img } from '../lib/evento'

type Perfil = 'estudiante' | 'profesional' | 'otro'

const MAX_CUPOS = 5
const comoSeEntero = ['Redes sociales', 'Por un amigo o compañero', 'En mi universidad', 'Correo o WhatsApp', 'Otro']

function ResumenEvento() {
  const c = evento.conferencista
  return (
    <aside className="relative flex flex-col gap-3 overflow-hidden rounded-[20px] bg-cafe p-5 md:h-full md:w-[480px] md:shrink-0 md:justify-between md:gap-8 md:rounded-[28px] md:p-10">
      <div className="absolute inset-0 bg-cover bg-center opacity-[0.12]" style={{ backgroundImage: `url(${img.textura})` }} aria-hidden="true" />
      <img
        src={img.taza}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-[70px] -right-[20px] w-[120px] -rotate-12 md:-top-[100px] md:-right-[90px] md:w-[230px]"
      />

      <div className="relative flex flex-col gap-3 md:gap-4">
        <p className="text-[11px] font-bold tracking-[0.25em] text-naranja uppercase md:text-[13px]">Conferencia Cultural</p>
        <img src={img.wordmarkCrema} alt="Cultural" className="hidden w-[180px] md:block" />
        <p className="max-w-[230px] text-[19px] leading-tight font-extrabold text-crema md:max-w-none md:text-[30px] md:leading-[1.12]">
          {evento.tema}
        </p>
        <p className="hidden font-semibold text-naranja md:block">{evento.marca}</p>
      </div>

      {/* Móvil: lista compacta */}
      <ul className="relative flex flex-col gap-2 text-[13px] font-semibold text-crema md:hidden">
        <li className="flex items-center gap-2">
          <Calendar size={16} className="text-naranja" aria-hidden="true" />
          {evento.fecha} · {evento.hora}
        </li>
        <li className="flex items-center gap-2">
          <MapPin size={16} className="text-naranja" aria-hidden="true" />
          {evento.lugar}
        </li>
        <li className="flex items-center gap-2">
          <Mic size={16} className="text-naranja" aria-hidden="true" />
          Con {c.nombre}
        </li>
      </ul>

      {/* Escritorio */}
      <ul className="relative hidden flex-col gap-4 md:flex">
        {[
          { icono: Calendar, texto: evento.fecha },
          { icono: Clock4, texto: evento.hora },
          { icono: MapPin, texto: evento.lugar },
        ].map(({ icono: Icono, texto }) => (
          <li key={texto} className="flex items-center gap-3 font-bold text-crema">
            <span className="flex size-10 items-center justify-center rounded-xl bg-crema/10">
              <Icono size={20} className="text-naranja" aria-hidden="true" />
            </span>
            {texto}
          </li>
        ))}
      </ul>

      <div className="relative hidden items-center gap-4 rounded-[18px] bg-crema/10 p-4 md:flex">
        <div className="relative size-14 shrink-0 overflow-hidden rounded-full bg-naranja">
          <img src={c.foto} alt="" className="absolute top-0.5 left-1.5 w-11" />
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="font-extrabold text-crema">{c.nombre}</span>
          <span className="text-[13px] text-crema/70">Conferencista · Periodista y locutora</span>
        </div>
      </div>
    </aside>
  )
}

interface Errores {
  nombre?: string
  correo?: string
  telefono?: string
  acepta?: string
}

export function Reservar() {
  const [nombre, setNombre] = useState('')
  const [correo, setCorreo] = useState('')
  const [telefono, setTelefono] = useState('')
  const [institucion, setInstitucion] = useState('')
  const [perfil, setPerfil] = useState<Perfil>('estudiante')
  const [cupos, setCupos] = useState(1)
  const [comoSeEnteroValor, setComoSeEntero] = useState('')
  const [acepta, setAcepta] = useState(false)
  const [errores, setErrores] = useState<Errores>({})
  const [enviando, setEnviando] = useState(false)
  const [errorEnvio, setErrorEnvio] = useState('')
  const [listo, setListo] = useState(false)

  function validar(): Errores {
    const e: Errores = {}
    if (nombre.trim().length < 3) e.nombre = 'Escribe tu nombre completo.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim())) e.correo = 'Escribe un correo válido.'
    if (telefono.replace(/\D/g, '').length < 10) e.telefono = 'Escribe un teléfono de 10 dígitos.'
    if (!acepta) e.acepta = 'Necesitamos tu permiso para enviarte la confirmación.'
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
      await enviarFormulario(endpoints.reservas, {
        nombre: nombre.trim(),
        correo: correo.trim(),
        telefono: telefono.trim(),
        institucion: institucion.trim(),
        perfil,
        cupos,
        comoSeEntero: comoSeEnteroValor,
        aceptaAvisos: acepta,
      })
      setListo(true)
      window.scrollTo({ top: 0 })
    } catch (err) {
      setErrorEnvio(err instanceof Error ? err.message : 'No pudimos enviar tus datos.')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="min-h-svh bg-crema md:flex md:flex-col">
      <BarraSuperior />

      {/* Cabecera roja móvil */}
      <div className="relative flex flex-col gap-5 overflow-hidden bg-rojo px-5 pt-5 pb-7 md:hidden">
        <NavMovil />
        <h1 className="text-[30px] font-extrabold tracking-tight text-crema">Reserva tu lugar</h1>
        <ResumenEvento />
      </div>

      <main className="md:flex md:flex-1 md:gap-10 md:px-[120px] md:py-14">
        <div className="hidden md:block">
          <ResumenEvento />
        </div>

        {listo ? (
          <Confirmacion nombre={nombre} cupos={cupos} />
        ) : (
          <form
            noValidate
            onSubmit={onSubmit}
            className="flex flex-col gap-5 px-5 pt-6 pb-40 md:flex-1 md:gap-5 md:rounded-[28px] md:bg-papel md:px-10 md:py-10 md:shadow-[0_20px_50px_rgb(73_30_13/0.12)]"
          >
            <div className="hidden items-start justify-between md:flex">
              <div className="flex flex-col gap-2">
                <h1 className="text-[34px] font-extrabold tracking-tight">Reserva tu lugar</h1>
                <p className="text-[15px] text-cafe/70">Completa tus datos. Te enviaremos la confirmación por correo.</p>
              </div>
              <span className="flex items-center gap-2 rounded-full bg-rojo/10 px-3.5 py-2 text-[13px] font-bold text-rojo">
                <Ticket size={16} aria-hidden="true" />
                Cupos limitados
              </span>
            </div>
            <p className="text-sm leading-normal text-cafe/70 md:hidden">
              Completa tus datos. Te enviaremos la confirmación por correo.
            </p>

            <div className="flex flex-col gap-5 md:flex-row md:gap-4">
              <Campo
                id="nombre"
                etiqueta="Nombre completo"
                placeholder="Tu nombre y apellido"
                autoComplete="name"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                error={errores.nombre}
                className="flex-1"
              />
              <Campo
                id="correo"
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

            <div className="flex flex-col gap-5 md:flex-row md:gap-4">
              <Campo
                id="telefono"
                type="tel"
                etiqueta="Teléfono / WhatsApp"
                prefijo="+1"
                placeholder="(809) 000-0000"
                autoComplete="tel-national"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                error={errores.telefono}
                className="flex-1"
              />
              <Campo
                id="institucion"
                etiqueta="Universidad o institución"
                placeholder="Opcional"
                autoComplete="organization"
                value={institucion}
                onChange={(e) => setInstitucion(e.target.value)}
                className="flex-1"
              />
            </div>

            <div className="flex flex-col gap-5 md:flex-row md:items-end md:gap-4">
              <div className="flex flex-1 flex-col gap-2">
                <span className="text-sm font-bold">Participas como</span>
                <Pildoras<Perfil>
                  nombre="Participas como"
                  valor={perfil}
                  onChange={setPerfil}
                  opciones={[
                    { valor: 'estudiante', label: 'Estudiante', icono: <GraduationCap size={16} className="text-naranja" aria-hidden="true" /> },
                    { valor: 'profesional', label: 'Profesional' },
                    { valor: 'otro', label: 'Otro' },
                  ]}
                />
              </div>
              <div className="flex flex-col gap-2 md:w-[200px]">
                <span className="hidden text-sm font-bold md:block">Cupos</span>
                <div className="flex h-[62px] items-center justify-between rounded-[14px] border-[1.5px] border-cafe/15 bg-white pr-3 pl-4 md:h-[52px] md:px-1.5">
                  <span className="text-[15px] font-bold md:hidden">Cupos</span>
                  <div className="flex items-center gap-4 md:w-full md:justify-between">
                    <button
                      type="button"
                      onClick={() => setCupos((c) => Math.max(1, c - 1))}
                      disabled={cupos <= 1}
                      className="flex size-[38px] items-center justify-center rounded-[10px] bg-arena disabled:opacity-50 md:size-10"
                      aria-label="Quitar un cupo"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="text-[17px] font-extrabold" aria-live="polite">
                      {cupos}
                    </span>
                    <button
                      type="button"
                      onClick={() => setCupos((c) => Math.min(MAX_CUPOS, c + 1))}
                      disabled={cupos >= MAX_CUPOS}
                      className="flex size-[38px] items-center justify-center rounded-[10px] bg-rojo text-crema disabled:opacity-50 md:size-10"
                      aria-label="Agregar un cupo"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <Selector
              id="como"
              etiqueta="¿Cómo te enteraste de la conferencia?"
              valor={comoSeEnteroValor}
              opciones={comoSeEntero}
              placeholder="Selecciona una opción"
              onChange={setComoSeEntero}
            />

            <div className="md:flex-1" />

            {/* Pie: casilla + botón (fijo abajo en móvil) */}
            <div className="flex flex-col gap-2">
              <Casilla marcada={acepta} onChange={setAcepta}>
                Acepto recibir la confirmación y avisos del evento por correo o WhatsApp.
              </Casilla>
              {errores.acepta && <p className="text-[13px] font-semibold text-rojo">{errores.acepta}</p>}
            </div>

            <div className="fixed inset-x-0 bottom-0 z-20 flex flex-col gap-2 border-t border-cafe/10 bg-papel px-5 pt-4 pb-7 md:static md:flex-row md:items-center md:justify-between md:border-t md:bg-transparent md:px-0 md:pt-5 md:pb-0">
              {errorEnvio ? (
                <p role="alert" className="text-center text-[13px] font-semibold text-rojo md:text-left">
                  {errorEnvio}
                </p>
              ) : (
                <p className="text-center text-xs font-semibold text-cafe/60 md:text-left md:text-[13px]">
                  Cupos limitados · Entrada con registro previo
                </p>
              )}
              <Boton type="submit" disabled={enviando} className="order-first w-full md:order-none md:w-auto">
                {enviando ? 'Enviando…' : 'Confirmar reservación'}
              </Boton>
            </div>
          </form>
        )}
      </main>
    </div>
  )
}

function Confirmacion({ nombre, cupos }: { nombre: string; cupos: number }) {
  const primerNombre = nombre.trim().split(/\s+/)[0]
  return (
    <section className="flex flex-col items-center gap-5 px-6 py-14 text-center md:flex-1 md:justify-center md:rounded-[28px] md:bg-papel md:px-16 md:shadow-[0_20px_50px_rgb(73_30_13/0.12)]">
      <CircleCheck size={64} className="text-rojo" aria-hidden="true" />
      <h1 className="text-[30px] leading-tight font-extrabold tracking-tight md:text-[40px]">
        ¡Gracias, {primerNombre}! Recibimos tu reservación.
      </h1>
      <p className="max-w-[480px] text-base leading-relaxed text-cafe/80">
        Reservaste {cupos === 1 ? '1 cupo' : `${cupos} cupos`} para Conferencia Cultural. Te enviaremos la confirmación
        por correo.
      </p>
      <ul className="flex flex-col gap-2 rounded-2xl bg-arena px-6 py-5 text-left text-[15px] font-semibold">
        <li className="flex items-center gap-2.5">
          <Calendar size={18} className="text-rojo" aria-hidden="true" />
          {evento.fecha} · {evento.hora}
        </li>
        <li className="flex items-center gap-2.5">
          <MapPin size={18} className="text-rojo" aria-hidden="true" />
          {evento.lugar}
        </li>
      </ul>
      <Boton to="/" variante="rojo">
        Volver a la conferencia
      </Boton>
    </section>
  )
}

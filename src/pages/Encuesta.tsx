import { CircleCheck, Coffee, Send } from 'lucide-react'
import { useState, type FormEvent, type ReactNode } from 'react'
import { Boton } from '../components/Boton'
import { Campo, Casilla, Pildoras } from '../components/Campos'
import { ArcoC, Grano } from '../components/Deco'
import { BarraSuperior, NavMovil } from '../components/EncabezadoFormulario'
import { endpoints, enviarFormulario } from '../lib/enviar'
import { evento, img } from '../lib/evento'

function Pregunta({ titulo, children, error }: { titulo: string; children: ReactNode; error?: boolean }) {
  return (
    <fieldset className="flex flex-col gap-4">
      <legend className="mb-4 text-[17px] leading-snug font-extrabold md:text-[19px]">{titulo}</legend>
      {children}
      {error && <p className="-mt-1 text-[13px] font-semibold text-rojo">Elige una opción.</p>}
    </fieldset>
  )
}

function Tazas({ nombre, valor, onChange }: { nombre: string; valor: number; onChange: (v: number) => void }) {
  return (
    <div role="radiogroup" aria-label={nombre} className="flex gap-2.5 md:gap-3">
      {[1, 2, 3, 4, 5].map((n) => {
        const llena = n <= valor
        return (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={n === valor}
            aria-label={`${n} de 5`}
            onClick={() => onChange(n)}
            className={`flex size-[54px] items-center justify-center rounded-2xl transition-colors md:size-16 ${
              llena ? 'bg-rojo text-crema' : 'border border-cafe/15 bg-arena text-cafe/35 hover:text-cafe/60'
            }`}
          >
            <Coffee size={28} aria-hidden="true" />
          </button>
        )
      })}
    </div>
  )
}

function Escala({ valor, onChange }: { valor: number | null; onChange: (v: number) => void }) {
  const boton = (n: number) => (
    <button
      key={n}
      type="button"
      role="radio"
      aria-checked={valor === n}
      onClick={() => onChange(n)}
      className={`flex h-12 flex-1 items-center justify-center rounded-xl text-base transition-colors md:h-[52px] ${
        valor === n ? 'bg-rojo font-extrabold text-crema' : 'bg-arena font-bold text-cafe hover:bg-[#efe3c6]'
      }`}
    >
      {n}
    </button>
  )
  const numeros = Array.from({ length: 11 }, (_, i) => i)
  return (
    <div role="radiogroup" aria-label="Del 0 al 10" className="flex flex-col gap-2">
      {/* Móvil: dos filas */}
      <div className="flex gap-2 md:hidden">{numeros.slice(0, 6).map(boton)}</div>
      <div className="flex gap-2 md:hidden">{numeros.slice(6).map(boton)}</div>
      {/* Escritorio: una fila */}
      <div className="hidden gap-2 md:flex">{numeros.map(boton)}</div>
      <div className="flex justify-between text-[13px] text-cafe/60">
        <span>Nada probable</span>
        <span>Muy probable</span>
      </div>
    </div>
  )
}

type Claridad = 'mucho' | 'en-parte' | 'poco'
type Organizacion = 'excelente' | 'buena' | 'regular' | 'por-mejorar'
type SiNo = 'si' | 'no'

const areaTexto =
  'h-[120px] w-full resize-none rounded-2xl border-[1.5px] border-cafe/15 bg-white px-5 py-4 text-[15px] text-cafe placeholder:text-cafe/40 outline-none focus:border-2 focus:border-rojo'

export function Encuesta() {
  const [satisfaccion, setSatisfaccion] = useState(0)
  const [conferencista, setConferencista] = useState(0)
  const [claridad, setClaridad] = useState<Claridad | ''>('')
  const [organizacion, setOrganizacion] = useState<Organizacion | ''>('')
  const [recomendacion, setRecomendacion] = useState<number | null>(null)
  const [gusto, setGusto] = useState('')
  const [mejorar, setMejorar] = useState('')
  const [nombre, setNombre] = useState('')
  const [correo, setCorreo] = useState('')
  const [estudiante, setEstudiante] = useState<SiNo | ''>('')
  const [avisos, setAvisos] = useState(false)
  const [faltan, setFaltan] = useState<string[]>([])
  const [enviando, setEnviando] = useState(false)
  const [errorEnvio, setErrorEnvio] = useState('')
  const [listo, setListo] = useState(false)

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault()
    const f: string[] = []
    if (!satisfaccion) f.push('satisfaccion')
    if (!conferencista) f.push('conferencista')
    if (!claridad) f.push('claridad')
    if (!organizacion) f.push('organizacion')
    if (recomendacion === null) f.push('recomendacion')
    setFaltan(f)
    if (f.length) return

    setEnviando(true)
    setErrorEnvio('')
    try {
      await enviarFormulario(endpoints.encuesta, {
        satisfaccion,
        conferencista,
        claridad,
        organizacion,
        recomendacion,
        gusto: gusto.trim(),
        mejorar: mejorar.trim(),
        nombre: nombre.trim(),
        correo: correo.trim(),
        estudiante,
        avisos,
      })
      setListo(true)
      window.scrollTo({ top: 0 })
    } catch (err) {
      setErrorEnvio(err instanceof Error ? err.message : 'No pudimos enviar la encuesta.')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="min-h-svh bg-crema">
      {/* Encabezado */}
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
        <Grano rotate={60} className="hidden md:block top-[120px] right-[369px] scale-75" />

        <div className="-mx-20 hidden md:block">
          <BarraSuperior />
        </div>
        <div className="relative flex flex-col items-center gap-3 md:gap-5">
          <div className="w-full">
            <NavMovil />
          </div>
          <img src={img.wordmarkCrema} alt="Cultural" className="w-[120px] md:w-[170px]" />
          <h1 className="text-[28px] font-extrabold tracking-tight text-crema md:text-5xl">Encuesta de satisfacción</h1>
          <p className="max-w-[620px] text-[15px] leading-normal text-crema/80 md:text-lg">
            Gracias por acompañarnos. Tu opinión nos ayuda a mejorar las próximas ediciones.
          </p>
        </div>
      </header>

      <div className="relative px-4 pb-12 md:px-0 md:pb-24">
        <div className="absolute inset-x-0 top-0 h-[70px] bg-rojo md:h-[110px]" aria-hidden="true" />

        <div className="relative mx-auto -mt-px max-w-[820px] rounded-[22px] bg-papel shadow-[0_24px_60px_rgb(73_30_13/0.15)] md:rounded-[28px]">
          {listo ? (
            <div className="flex flex-col items-center gap-5 px-6 py-16 text-center md:px-16">
              <CircleCheck size={64} className="text-rojo" aria-hidden="true" />
              <h2 className="text-[28px] font-extrabold tracking-tight md:text-4xl">¡Gracias por tu opinión!</h2>
              <p className="max-w-[460px] text-base leading-relaxed text-cafe/80">
                Recibimos tus respuestas. Nos ayudan a preparar las próximas ediciones de {evento.nombre}.
              </p>
              <Boton to="/">Volver a la conferencia</Boton>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit}>
              <div className="flex flex-col gap-1 border-b border-cafe/10 px-5 py-5 text-sm font-semibold md:flex-row md:justify-between md:px-10 md:py-6">
                <span className="text-cafe/60">
                  {evento.nombre} · {evento.fechaCorta} · APEC
                </span>
                <span className="text-rojo">Toma menos de 2 minutos</span>
              </div>

              <div className="flex flex-col gap-8 px-5 pt-6 pb-8 md:gap-10 md:px-10 md:pt-10 md:pb-12">
                <Pregunta titulo="1. ¿Qué tan satisfecho(a) quedaste con la conferencia?" error={faltan.includes('satisfaccion')}>
                  <Tazas nombre="Satisfacción con la conferencia" valor={satisfaccion} onChange={setSatisfaccion} />
                  <div className="flex w-[310px] justify-between text-[13px] text-cafe/60 md:w-[368px]">
                    <span>Nada satisfecho</span>
                    <span>Muy satisfecho</span>
                  </div>
                </Pregunta>

                <Pregunta
                  titulo={`2. ¿Cómo calificas la presentación de ${evento.conferencista.nombre}?`}
                  error={faltan.includes('conferencista')}
                >
                  <Tazas nombre="Calificación de la conferencista" valor={conferencista} onChange={setConferencista} />
                </Pregunta>

                <Pregunta
                  titulo="3. ¿El tema “La marca como participante cultural” te resultó claro y útil?"
                  error={faltan.includes('claridad')}
                >
                  <Pildoras<Claridad>
                    nombre="Claridad del tema"
                    valor={claridad}
                    onChange={setClaridad}
                    opciones={[
                      { valor: 'mucho', label: 'Sí, mucho' },
                      { valor: 'en-parte', label: 'En parte' },
                      { valor: 'poco', label: 'Poco' },
                    ]}
                  />
                </Pregunta>

                <Pregunta titulo="4. ¿Cómo calificas la organización del evento?" error={faltan.includes('organizacion')}>
                  <Pildoras<Organizacion>
                    nombre="Organización del evento"
                    valor={organizacion}
                    onChange={setOrganizacion}
                    apiladas
                    opciones={[
                      { valor: 'excelente', label: 'Excelente' },
                      { valor: 'buena', label: 'Buena' },
                      { valor: 'regular', label: 'Regular' },
                      { valor: 'por-mejorar', label: 'Por mejorar' },
                    ]}
                  />
                </Pregunta>

                <Pregunta
                  titulo="5. Del 0 al 10, ¿qué tan probable es que recomiendes esta conferencia?"
                  error={faltan.includes('recomendacion')}
                >
                  <Escala valor={recomendacion} onChange={setRecomendacion} />
                </Pregunta>

                <div className="flex flex-col gap-4">
                  <label htmlFor="gusto" className="text-[17px] font-extrabold md:text-[19px]">
                    6. ¿Qué fue lo que más te gustó?
                  </label>
                  <textarea
                    id="gusto"
                    value={gusto}
                    onChange={(e) => setGusto(e.target.value)}
                    placeholder="Cuéntanos (opcional)"
                    className={areaTexto}
                  />
                </div>

                <div className="flex flex-col gap-4">
                  <label htmlFor="mejorar" className="text-[17px] font-extrabold md:text-[19px]">
                    7. ¿Qué podemos mejorar para la próxima edición?
                  </label>
                  <textarea
                    id="mejorar"
                    value={mejorar}
                    onChange={(e) => setMejorar(e.target.value)}
                    placeholder="Escribe tu sugerencia (opcional)"
                    className={areaTexto}
                  />
                </div>

                <div className="flex flex-col gap-4 border-t border-cafe/10 pt-7">
                  <p className="flex items-center gap-2.5">
                    <span className="text-[17px] font-extrabold md:text-[19px]">Sobre ti</span>
                    <span className="text-sm text-cafe/50">(opcional)</span>
                  </p>
                  <div className="flex flex-col gap-4 md:flex-row">
                    <Campo
                      id="enc-nombre"
                      etiqueta="Nombre"
                      placeholder="Tu nombre"
                      autoComplete="name"
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      className="flex-1"
                    />
                    <Campo
                      id="enc-correo"
                      type="email"
                      etiqueta="Correo electrónico"
                      placeholder="nombre@correo.com"
                      autoComplete="email"
                      value={correo}
                      onChange={(e) => setCorreo(e.target.value)}
                      className="flex-1"
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold">¿Eres estudiante?</span>
                    <Pildoras<SiNo>
                      nombre="¿Eres estudiante?"
                      valor={estudiante}
                      onChange={setEstudiante}
                      opciones={[
                        { valor: 'si', label: 'Sí' },
                        { valor: 'no', label: 'No' },
                      ]}
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-start gap-5 rounded-b-[22px] bg-arena px-5 py-6 md:flex-row md:items-center md:justify-between md:gap-6 md:rounded-b-[28px] md:px-10 md:py-6">
                <Casilla marcada={avisos} onChange={setAvisos}>
                  Quiero recibir información de próximos eventos de {evento.organiza}
                </Casilla>
                <div className="flex w-full flex-col gap-2 md:w-auto">
                  <Boton type="submit" disabled={enviando} className="w-full md:w-auto" icono={<Send size={18} aria-hidden="true" />}>
                    {enviando ? 'Enviando…' : 'Enviar encuesta'}
                  </Boton>
                  {faltan.length > 0 && (
                    <p role="alert" className="text-[13px] font-semibold text-rojo">
                      Responde las preguntas 1 a 5 para enviar.
                    </p>
                  )}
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

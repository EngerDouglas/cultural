import { CircleCheck, Send } from 'lucide-react'
import { useState, type FormEvent, type ReactNode } from 'react'
import { Boton } from '../components/Boton'
import { Campo, Casilla, Pildoras, PildorasMultiples } from '../components/Campos'
import { ArcoC, Grano } from '../components/Deco'
import { BarraSuperior, NavMovil } from '../components/EncabezadoFormulario'
import { endpoints, enviarFormulario } from '../lib/enviar'
import { evento, img } from '../lib/evento'

function Pregunta({ titulo, ayuda, children, error }: { titulo: string; ayuda?: string; children: ReactNode; error?: boolean }) {
  return (
    <fieldset className="flex flex-col gap-4">
      <legend className="mb-4 text-[17px] leading-snug font-extrabold md:text-[19px]">
        {titulo}
        {ayuda && <span className="mt-1 block text-sm font-semibold text-cafe/50">{ayuda}</span>}
      </legend>
      {children}
      {error && <p className="-mt-1 text-[13px] font-semibold text-rojo">Responde esta pregunta.</p>}
    </fieldset>
  )
}

type Def = { clave: string; titulo: string; opciones: string[]; multiple?: boolean; exclusiva?: string }

/** Preguntas en orden. La clave es el nombre del campo que se envía a la hoja. */
const preguntas: Def[] = [
  { clave: 'satisfaccion', titulo: '¿Qué tan satisfecho quedaste con la conferencia?', opciones: ['Muy satisfecho', 'Satisfecho', 'Neutral', 'Insatisfecho'] },
  { clave: 'presentacionOrganizacion', titulo: '¿Cómo calificas la presentación y organización del evento?', opciones: ['Excelente', 'Buena', 'Regular', 'Por mejorar'] },
  { clave: 'contenido', titulo: '¿Qué tan claro y útil fue el contenido presentado?', opciones: ['Muy claro y útil', 'Claro y útil', 'Poco claro', 'Nada útil'] },
  { clave: 'duracion', titulo: '¿Cómo evalúas la duración de la conferencia?', opciones: ['Muy corta', 'Adecuada', 'Muy larga'] },
  { clave: 'temasInteres', titulo: '¿Qué temas te resultaron más interesantes?', multiple: true, opciones: ['Identidad', 'Tradiciones', 'Cultura', 'El café como símbolo dominicano'] },
  { clave: 'mejoras', titulo: '¿Qué mejorarías para una próxima edición?', multiple: true, exclusiva: 'Nada, todo estuvo bien', opciones: ['Más interacción', 'Más ejemplos de marcas', 'Mejor sonido o espacio', 'Más tiempo para preguntas', 'Nada, todo estuvo bien'] },
  { clave: 'recomendaria', titulo: `¿Recomendarías la conferencia y asistirías a otro evento de ${evento.organiza}?`, opciones: ['Sí, ambas', 'Recomendaría la conferencia', 'Asistiría a otro evento', 'No'] },
  { clave: 'comoSeEntero', titulo: '¿Cómo te enteraste del evento?', opciones: ['Redes sociales', 'Universidad o institución', 'Amigos o colegas', 'Otro'] },
]

export function Encuesta() {
  const [respuestas, setRespuestas] = useState<Record<string, string>>({})
  const [seleccion, setSeleccion] = useState<Record<string, string[]>>({})
  const [nombre, setNombre] = useState('')
  const [correo, setCorreo] = useState('')
  const [avisos, setAvisos] = useState(false)
  const [faltan, setFaltan] = useState<string[]>([])
  const [enviando, setEnviando] = useState(false)
  const [errorEnvio, setErrorEnvio] = useState('')
  const [listo, setListo] = useState(false)

  const responder = (clave: string, v: string) => setRespuestas((r) => ({ ...r, [clave]: v }))
  const seleccionar = (clave: string, v: string[]) => setSeleccion((r) => ({ ...r, [clave]: v }))

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault()
    const f: string[] = [
      ...preguntas
        .filter((p) => (p.multiple ? !seleccion[p.clave]?.length : !respuestas[p.clave]))
        .map((p) => p.clave),
    ]
    setFaltan(f)
    if (f.length) {
      document.getElementById(`p-${f[0]}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }

    setEnviando(true)
    setErrorEnvio('')
    try {
      await enviarFormulario(endpoints.encuesta, {
        ...Object.fromEntries(preguntas.map((p) => [p.clave, p.multiple ? seleccion[p.clave] : respuestas[p.clave]])),
        nombre: nombre.trim(),
        correo: correo.trim(),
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
                {preguntas.map((p, i) => (
                  <div key={p.clave} id={`p-${p.clave}`}>
                    <Pregunta
                      titulo={`${i + 1}. ${p.titulo}`}
                      ayuda={p.multiple ? 'Puedes marcar varias.' : undefined}
                      error={faltan.includes(p.clave)}
                    >
                      {p.multiple ? (
                        <PildorasMultiples
                          nombre={p.titulo}
                          opciones={p.opciones}
                          valores={seleccion[p.clave] ?? []}
                          onChange={(v) => seleccionar(p.clave, v)}
                          exclusiva={p.exclusiva}
                        />
                      ) : (
                        <Pildoras
                          nombre={p.titulo}
                          valor={respuestas[p.clave] ?? ''}
                          onChange={(v) => responder(p.clave, v)}
                          apiladas={p.opciones.length > 3}
                          opciones={p.opciones.map((o) => ({ valor: o, label: o }))}
                        />
                      )}
                    </Pregunta>
                  </div>
                ))}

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
                      {faltan.length === 1 ? 'Falta 1 pregunta' : `Faltan ${faltan.length} preguntas`} por responder.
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

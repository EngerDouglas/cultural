import { Award, Calendar, Clock4, MapPin, Mic, Smartphone, Ticket } from 'lucide-react'
import { EnlaceTaza } from '../components/TransicionTaza'
import { Boton } from '../components/Boton'
import { ArcoC, Grano, LogoCafeSantoDomingo } from '../components/Deco'
import { evento, img } from '../lib/evento'

const pilares = [
  { titulo: 'Concepto', texto: 'La marca vista como un actor más de la cultura.' },
  { titulo: 'Propósito', texto: 'Compartir ideas que inspiren a construir marcas con raíz.' },
  { titulo: 'Referente', texto: 'Café Santo Domingo como caso y eje cultural.' },
]

export function SobreConferencia() {
  return (
    <section id="conferencia" className="bg-crema px-6 py-14 md:px-[120px] md:py-[120px]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-5 md:flex-row md:gap-24">
        <div className="flex flex-col gap-5 md:w-[500px] md:shrink-0 md:gap-7">
          <p className="eyebrow text-rojo">Sobre la conferencia</p>
          <h2 className="text-[28px] leading-[1.15] font-extrabold tracking-tight md:text-[42px] md:leading-[1.12]">
            Un espacio para entender qué hace que una marca se vuelva nuestra.
          </h2>
          <img
            src={img.manos}
            alt="Manos sosteniendo granos de café"
            loading="lazy"
            className="order-last mx-auto w-[220px] md:order-none md:mx-0 md:w-[300px]"
          />
        </div>
        <div className="flex flex-col gap-5 md:gap-9 md:pt-8">
          <p className="text-base leading-relaxed md:text-[19px]">
            Conferencia Cultural reúne a quienes construyen marcas, comunican y crean cultura para conversar sobre una
            idea: hay marcas que dejan de ser un producto y pasan a formar parte de la vida de un país.
          </p>
          <p className="text-base leading-relaxed text-cafe/80 md:text-[19px]">
            Café Santo Domingo es el punto de partida. Su presencia en la mesa, en las mañanas y en las conversaciones de
            los dominicanos lo convierte en un referente para entender cómo una marca se gana un lugar en la cultura.
          </p>
          <div className="flex flex-col gap-5 md:flex-row md:gap-5 md:pt-3">
            {pilares.map((p) => (
              <div key={p.titulo} className="flex flex-1 flex-col gap-2 border-t-2 border-naranja pt-4 md:gap-2.5 md:pt-5">
                <h3 className="text-base font-extrabold md:text-[17px]">{p.titulo}</h3>
                <p className="text-[15px] leading-normal text-cafe/70">{p.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function FranjaCafe() {
  return (
    <section
      className="relative flex h-[340px] flex-col items-center justify-center gap-4 bg-cover bg-center px-6 text-center md:h-[440px] md:gap-5"
      style={{ backgroundImage: `linear-gradient(rgb(42 15 6 / 0.72), rgb(42 15 6 / 0.72)), url(${img.cerezas})` }}
    >
      <LogoCafeSantoDomingo className="h-[70px] md:h-[88px]" />
      <h2 className="text-[38px] leading-[1.05] font-extrabold tracking-tight text-crema md:text-7xl">
        DEL GRANO A LA CULTURA
      </h2>
      <p className="max-w-[640px] text-[15px] leading-normal text-crema/80 md:text-[19px]">
        Una marca que nace de la tierra y termina siendo parte de la mesa, la conversación y la memoria de todos.
      </p>
    </section>
  )
}

const ejes = [
  { n: '01', titulo: 'Identidad', texto: 'La marca se convierte en una forma de reconocernos y de decir de dónde venimos.' },
  { n: '02', titulo: 'Tradiciones', texto: 'Está presente en los rituales de todos los días y pasa de una generación a otra.' },
  { n: '03', titulo: 'Cultura', texto: 'Deja de ser solo comercio y participa en la conversación cultural de su gente.' },
]

export function TemaCentral() {
  return (
    <section className="relative overflow-hidden bg-cafe px-6 py-14 md:px-[120px] md:py-[120px]">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: `url(${img.textura})` }}
        aria-hidden="true"
      />
      <ArcoC abertura="izquierda" className="-top-[140px] right-[-120px] hidden size-[520px] md:block" color="rgb(216 156 94 / 0.08)" />
      <Grano color="naranja" rotate={35} className="top-10 right-8 scale-75 md:top-auto md:right-[162px] md:bottom-[330px] md:scale-100" />
      <Grano color="naranja" rotate={-20} className="hidden md:block right-[82px] bottom-[400px] scale-75" />
      <Grano color="naranja" rotate={-35} className="hidden md:block top-[90px] left-[60px]" />

      <div className="relative mx-auto flex max-w-[1200px] flex-col gap-7 md:gap-16">
        <div className="flex flex-col gap-4 md:gap-5">
          <p className="eyebrow text-naranja">El tema central</p>
          <h2 className="max-w-[900px] text-[28px] leading-[1.15] font-extrabold tracking-tight text-crema md:text-5xl md:leading-[1.1]">
            Cuando una marca trasciende su producto, se vuelve parte de quiénes somos.
          </h2>
          <p className="max-w-[640px] text-base leading-relaxed text-crema/70 md:text-[19px]">
            La conferencia recorre cómo algunas marcas pasan de vender algo a acompañar costumbres, momentos y recuerdos
            compartidos.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3 md:gap-6">
          {ejes.map((e) => (
            <article key={e.n} className="flex flex-col gap-2.5 rounded-[18px] border border-crema/15 bg-crema/5 p-6 md:gap-4 md:rounded-[20px] md:p-10">
              <span className="text-[30px] font-extrabold text-naranja md:text-[40px]">{e.n}</span>
              <h3 className="text-xl font-extrabold text-crema md:text-2xl">{e.titulo}</h3>
              <p className="text-[15px] leading-normal text-crema/70 md:text-base">{e.texto}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const chips = [
  { icono: Mic, texto: 'Locución y conducción' },
  { icono: Smartphone, texto: 'Comunicación digital' },
  { icono: Award, texto: '+3 años de experiencia' },
]

export function Conferencista() {
  const c = evento.conferencista
  return (
    <section id="conferencista" className="bg-crema px-6 py-14 md:px-[120px] md:py-[120px]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-5 md:flex-row md:items-center md:gap-24">
        <p className="eyebrow text-rojo md:hidden">Conferencista</p>
        <div className="relative h-[400px] w-full shrink-0 overflow-hidden rounded-[22px] bg-naranja md:h-[560px] md:w-[460px] md:rounded-3xl">
          <ArcoC className="top-[210px] left-[170px] size-[260px] md:top-[350px] md:left-[180px] md:size-[380px]" color="rgb(73 30 13 / 0.08)" />
          <img
            src={c.foto}
            alt={`Foto de ${c.nombre}`}
            loading="lazy"
            className="absolute top-6 left-1/2 w-[190px] -translate-x-1/2 md:top-9 md:w-[336px]"
          />
        </div>
        <div className="flex flex-col gap-5 md:gap-6">
          <p className="eyebrow hidden text-rojo md:block">Conferencista</p>
          <h2 className="text-[32px] leading-[1.05] font-extrabold tracking-tight md:text-[52px]">{c.nombre}</h2>
          <p className="text-base leading-snug font-semibold text-naranja md:text-[19px]">{c.cargo}</p>
          <p className="text-base leading-relaxed text-cafe/80 md:text-lg">{c.bio}</p>
          <ul className="flex flex-col items-start gap-2 md:flex-row md:flex-wrap md:gap-2.5">
            {chips.map(({ icono: Icono, texto }) => (
              <li key={texto} className="flex items-center gap-2 rounded-full bg-cafe/5 px-3.5 py-2.5 text-[13px] font-bold md:px-4 md:text-sm">
                <Icono size={16} className="text-rojo" aria-hidden="true" />
                {texto}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

const datos = [
  { icono: Calendar, etiqueta: 'Fecha', valor: evento.fecha },
  { icono: Clock4, etiqueta: 'Hora', valor: evento.hora },
  { icono: MapPin, etiqueta: 'Ubicación', valor: evento.lugar },
  { icono: Ticket, etiqueta: 'Participación', valor: 'Con registro previo' },
]

export function InformacionEvento() {
  return (
    <section id="evento" className="relative overflow-hidden bg-rojo px-6 py-14 md:px-[120px] md:py-[120px]">
      <ArcoC className="top-[350px] -left-[200px] hidden size-[520px] md:block" color="rgb(240 231 197 / 0.07)" />
      <Grano rotate={40} className="top-6 right-8 md:top-[90px] md:right-[186px] md:scale-125" />
      <Grano rotate={-15} className="hidden md:block top-[150px] right-[102px]" />
      <Grano rotate={70} className="hidden md:block top-[180px] right-[240px] scale-75" />

      <div className="relative mx-auto flex max-w-[1200px] flex-col gap-6 md:gap-16">
        <div className="flex flex-col gap-4">
          <p className="eyebrow text-naranja">Información del evento</p>
          <h2 className="text-[32px] font-extrabold tracking-tight text-crema md:text-5xl">Reserva la fecha.</h2>
        </div>
        <div className="flex flex-col gap-4 md:flex-row md:gap-6">
          <div className="grid flex-1 grid-cols-2 gap-3 md:gap-6">
            {datos.map(({ icono: Icono, etiqueta, valor }) => (
              <div key={etiqueta} className="flex flex-col gap-2 rounded-2xl bg-crema/10 p-5 md:gap-4 md:rounded-[20px] md:p-8">
                <Icono className="size-[22px] text-naranja md:size-7" aria-hidden="true" />
                <span className="text-xs font-semibold text-crema/70 md:text-sm md:tracking-wide">{etiqueta}</span>
                <span className="text-[17px] leading-tight font-extrabold text-crema md:text-[26px]">{valor}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-col justify-between gap-6 rounded-[20px] bg-crema p-6 md:w-[440px] md:rounded-3xl md:p-10">
            <div className="flex flex-col gap-4">
              <h3 className="text-2xl font-extrabold md:text-[30px]">Registro</h3>
              <p className="text-[15px] leading-normal text-cafe/80 md:text-[17px]">
                Los cupos son limitados. Déjanos tus datos y te confirmamos tu participación.
              </p>
            </div>
            <Boton to="/reservar" className="w-full">
              Quiero registrarme
            </Boton>
          </div>
        </div>
      </div>
    </section>
  )
}

const misionVision = [
  {
    titulo: 'Misión',
    texto:
      'Crear, producir y organizar eventos y experiencias memorables que conecten personas, marcas y comunidades, a través de propuestas creativas, una planificación estratégica y una ejecución cuidada de cada detalle.',
  },
  {
    titulo: 'Visión',
    texto:
      'Ser una empresa referente en la creación y producción de eventos en República Dominicana, reconocida por su creatividad, innovación y capacidad de transformar ideas en experiencias que generan conexiones y aportan valor a la sociedad.',
  },
]

const valores = [
  { titulo: 'Creatividad', texto: 'Transformamos ideas en experiencias originales que despiertan emociones y dejan huella.' },
  { titulo: 'Compromiso', texto: 'Asumimos cada proyecto con responsabilidad, dedicación y pasión por alcanzar resultados de calidad.' },
  { titulo: 'Excelencia', texto: 'Cuidamos cada detalle para garantizar experiencias bien planificadas y ejecutadas.' },
  { titulo: 'Innovación', texto: 'Buscamos nuevas formas de crear, comunicar y conectar con las personas a través de los eventos.' },
  { titulo: 'Conexión', texto: 'Creemos en el poder de los eventos para unir personas, marcas y comunidades.' },
  { titulo: 'Identidad cultural', texto: 'Promovemos experiencias que valoran nuestra cultura, nuestras raíces y las expresiones que nos representan.' },
]

export function Organiza() {
  return (
    <section className="bg-hueso px-6 py-12 md:px-[120px] md:py-24">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 md:flex-row md:items-center md:gap-20">
        <div className="flex flex-col gap-4 md:w-[420px] md:shrink-0 md:gap-3">
          <p className="eyebrow text-rojo">Organiza</p>
          <h2 className="text-[30px] font-extrabold tracking-wide md:text-[40px]">{evento.organiza}</h2>
        </div>
        <div className="h-[3px] w-12 bg-naranja md:h-[120px] md:w-0.5" aria-hidden="true" />
        <p className="text-base leading-relaxed text-cafe/80 md:text-lg">
          CELABI EVENTOS es la empresa responsable de la producción y organización de Conferencia Cultural. Se encarga de
          que cada detalle de la experiencia esté a la altura de la conversación.
        </p>
      </div>

      <div className="mx-auto mt-10 flex max-w-[1200px] flex-col gap-10 md:mt-20 md:gap-16">
        <div className="grid gap-8 md:grid-cols-2 md:gap-20">
          {misionVision.map((m) => (
            <div key={m.titulo} className="flex flex-col gap-3 md:gap-4">
              <h3 className="text-2xl font-extrabold tracking-tight md:text-[30px]">{m.titulo}</h3>
              <p className="text-base leading-relaxed text-cafe/80 md:text-lg">{m.texto}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-6 md:gap-8">
          <h3 className="text-2xl font-extrabold tracking-tight md:text-[30px]">Valores</h3>
          <ul className="grid gap-6 md:grid-cols-3 md:gap-x-6 md:gap-y-10">
            {valores.map((v) => (
              <li key={v.titulo} className="flex flex-col gap-2 border-t-2 border-naranja pt-4 md:gap-2.5 md:pt-5">
                <h4 className="text-base font-extrabold md:text-[17px]">{v.titulo}</h4>
                <p className="text-[15px] leading-normal text-cafe/80">{v.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function Cierre() {
  return (
    <section className="relative overflow-hidden bg-naranja px-6 pt-14 pb-[230px] text-center md:px-[120px] md:pt-[120px] md:pb-28">
      <ArcoC className="-top-[110px] -left-[180px] hidden size-[520px] md:block" color="rgb(73 30 13 / 0.07)" />
      <ArcoC abertura="izquierda" className="top-[310px] right-[-140px] hidden size-[460px] md:block" color="rgb(73 30 13 / 0.07)" />
      <img
        src={img.taza}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute bottom-[-70px] -left-[70px] w-[260px] rotate-12 md:top-[330px] md:bottom-auto md:-left-[140px] md:w-[460px]"
      />
      <Grano rotate={25} className="right-6 bottom-[150px] md:top-[110px] md:right-[226px] md:bottom-auto md:scale-125" />
      <Grano rotate={-35} className="right-[110px] bottom-[100px] scale-75 md:top-[190px] md:right-[142px] md:bottom-auto md:scale-100" />
      <Grano rotate={60} className="top-10 right-8 scale-75 md:top-[250px] md:right-[262px]" />

      <div className="relative mx-auto flex max-w-[800px] flex-col items-center gap-5 md:gap-8">
        <img src={img.wordmarkCafe} alt="Cultural" className="w-[200px] md:w-[300px]" />
        <h2 className="text-[30px] leading-[1.1] font-extrabold tracking-tight md:text-[52px] md:leading-[1.08]">
          Sé parte de esta experiencia cultural.
        </h2>
        <p className="max-w-[600px] text-base leading-normal text-cafe/80 md:text-[19px]">
          Te esperamos para conversar sobre las marcas que nos representan, con un café de por medio.
        </p>
        <Boton to="/reservar" className="w-full md:w-auto">
          Reservar mi lugar
        </Boton>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="bg-cafe px-6 py-8 md:px-[120px]">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-3 text-center text-[13px] text-crema/70 md:flex-row md:justify-between md:text-left md:text-sm">
        <div className="flex flex-col items-center gap-3 md:flex-row md:gap-4">
          <img src={img.wordmarkCrema} alt="Cultural" className="w-20 md:w-16" />
          <span>Conferencia Cultural · Café Santo Domingo</span>
        </div>
        <LogoCafeSantoDomingo className="h-[52px]" />
        <div className="flex flex-col items-center gap-1 md:items-end">
          <span>Producción y organización: CELABI EVENTOS</span>
          <EnlaceTaza to="/encuesta" className="font-semibold text-naranja hover:underline">
            Encuesta de satisfacción
          </EnlaceTaza>
        </div>
      </div>
    </footer>
  )
}

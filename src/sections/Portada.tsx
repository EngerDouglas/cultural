import { Boton } from '../components/Boton'
import { ArcoC, LogoCafeSantoDomingo } from '../components/Deco'
import { LluviaGranos } from '../components/LluviaGranos'
import { evento, img } from '../lib/evento'

export function Portada() {
  return (
    <section
      id="top"
      className="cursor-taza relative flex min-h-svh flex-col overflow-hidden bg-rojo px-6 pt-[84px] pb-24 md:px-20 md:pt-[104px] md:pb-16"
    >
      {/* Decoración */}
      <ArcoC className="-top-[90px] -left-[150px] size-[340px] md:-top-[180px] md:-left-[260px] md:size-[620px]" />
      <ArcoC abertura="izquierda" className="top-[300px] -right-[120px] size-[260px] md:-top-[60px] md:-right-[180px] md:size-[560px]" />
      <ArcoC className="hidden md:block top-[560px] left-[420px] size-[600px]" color="rgb(240 231 197 / 0.06)" />
      <ArcoC className="hidden md:block top-[620px] left-[180px] size-[110px]" color="rgb(240 231 197 / 0.1)" />
      <LluviaGranos />
      <img
        src={img.taza}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-[55px] -bottom-[90px] w-[210px] -rotate-12 md:-right-[80px] md:-bottom-[70px] md:w-[420px]"
      />

      {/* Contenido: grupos con poco espacio interno y más espacio entre grupos */}
      <div className="relative z-10 mx-auto flex w-full max-w-[880px] flex-1 flex-col items-center justify-center gap-8 py-6 text-center md:gap-10">
        {/* 1 · Marca del evento */}
        <div className="flex flex-col items-center gap-4">
          <p className="eyebrow text-naranja md:text-base md:tracking-[0.35em]">Conferencia Cultural</p>
          <h1>
            <img src={img.wordmarkCrema} alt="Cultural" className="w-[220px] md:w-[340px]" />
          </h1>
        </div>

        {/* 2 · Mensaje */}
        <div className="flex flex-col items-center gap-4">
          <p className="text-[32px] leading-[1.1] font-extrabold tracking-tight text-crema md:text-[56px] md:leading-[1.05]">
            {evento.tema}
          </p>
          <p className="max-w-[600px] text-base leading-relaxed text-crema/80 md:text-lg">
            Una conversación alrededor de {evento.marca} y del lugar que ocupa en nuestra identidad.
          </p>
        </div>

        {/* 3 · Acción */}
        <div className="flex w-full flex-col items-center gap-4 md:w-auto md:flex-row md:gap-6">
          <Boton to="/reservar" variante="crema" className="w-full md:w-auto">
            Reservar mi lugar
          </Boton>
          <p className="text-sm leading-normal font-semibold text-naranja md:text-[15px]">
            {evento.fechaCorta} · {evento.hora}
            <br className="md:hidden" />
            <span className="hidden md:inline"> · </span>
            {evento.lugar}
          </p>
        </div>

        {/* 4 · Marca protagonista */}
        <LogoCafeSantoDomingo className="h-14 md:h-16" />
      </div>
    </section>
  )
}

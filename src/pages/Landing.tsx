import { HeaderPegajoso } from '../components/HeaderPegajoso'
import { Portada } from '../sections/Portada'
import {
  Cierre,
  Conferencista,
  FranjaCafe,
  Footer,
  InformacionEvento,
  Organiza,
  SobreConferencia,
  TemaCentral,
} from '../sections/Secciones'

export function Landing() {
  return (
    <>
      <HeaderPegajoso />
      <main>
        <Portada />
        <SobreConferencia />
        <FranjaCafe />
        <TemaCentral />
        <Conferencista />
        <InformacionEvento />
        <Organiza />
        <Cierre />
      </main>
      <Footer />
    </>
  )
}

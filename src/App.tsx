import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { TransicionTazaProvider } from './components/TransicionTaza'
import { Asistencia } from './pages/Asistencia'
import { Encuesta } from './pages/Encuesta'
import { Landing } from './pages/Landing'
import { Reservar } from './pages/Reservar'

function SubirAlCambiarDePagina() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])
  return null
}

export function App() {
  return (
    <TransicionTazaProvider>
      <SubirAlCambiarDePagina />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/reservar" element={<Reservar />} />
        <Route path="/encuesta" element={<Encuesta />} />
        <Route path="/asistencia" element={<Asistencia />} />
        <Route path="*" element={<Landing />} />
      </Routes>
    </TransicionTazaProvider>
  )
}

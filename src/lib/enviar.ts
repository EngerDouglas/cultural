/** Error devuelto por el servidor; `campo` indica qué dato rechazó (p. ej. correo repetido). */
export class ErrorEnvio extends Error {
  campo?: string
  constructor(mensaje: string, campo?: string) {
    super(mensaje)
    this.campo = campo
  }
}

/**
 * Envía un formulario como JSON al endpoint configurado en las variables de entorno.
 *
 *   VITE_RESERVAS_URL  → reservaciones
 *   VITE_ENCUESTA_URL  → encuesta de satisfacción
 *   VITE_ASISTENCIA_URL → confirmación de asistencia
 *
 * Mientras no haya endpoint configurado, en desarrollo se registra en consola y se
 * simula la respuesta; en producción se lanza un error para no confirmar algo que no se guardó.
 */
export async function enviarFormulario(url: string | undefined, datos: unknown): Promise<void> {
  if (!url) {
    if (import.meta.env.DEV) {
      console.info('[sin endpoint configurado] datos del formulario:', datos)
      await new Promise((r) => setTimeout(r, 600))
      return
    }
    throw new Error('El formulario no está conectado todavía. Intenta más tarde.')
  }

  // Google Apps Script no responde al preflight CORS: con text/plain el navegador
  // no lo envía y el script igual recibe el JSON en e.postData.contents.
  const esAppsScript = url.includes('script.google.com')
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': esAppsScript ? 'text/plain;charset=utf-8' : 'application/json' },
    body: JSON.stringify(datos),
  })
  if (!res.ok) throw new Error('No pudimos enviar tus datos. Intenta de nuevo.')
  if (esAppsScript) {
    const r = await res.json().catch(() => null)
    if (!r?.ok) throw new ErrorEnvio(r?.mensaje || 'No pudimos enviar tus datos. Intenta de nuevo.', r?.campo)
  }
}

export const endpoints = {
  reservas: import.meta.env.VITE_RESERVAS_URL as string | undefined,
  encuesta: import.meta.env.VITE_ENCUESTA_URL as string | undefined,
  asistencia: import.meta.env.VITE_ASISTENCIA_URL as string | undefined,
}

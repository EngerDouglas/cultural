/**
 * Envía un formulario como JSON al endpoint configurado en las variables de entorno.
 *
 *   VITE_RESERVAS_URL  → reservaciones
 *   VITE_ENCUESTA_URL  → encuesta de satisfacción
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

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos),
  })
  if (!res.ok) throw new Error('No pudimos enviar tus datos. Intenta de nuevo.')
}

export const endpoints = {
  reservas: import.meta.env.VITE_RESERVAS_URL as string | undefined,
  encuesta: import.meta.env.VITE_ENCUESTA_URL as string | undefined,
}

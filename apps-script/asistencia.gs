/**
 * Recibe la confirmación de asistencia (POST desde /asistencia) y la guarda en la hoja.
 * Si el mismo correo responde de nuevo, se actualiza su fila (la gente cambia de opinión).
 *
 * Instalación: Implementar → Nueva implementación → Aplicación web
 *   (Ejecutar como: Yo · Acceso: Cualquier persona). La URL /exec va en VITE_ASISTENCIA_URL.
 */

const HOJA = 'Asistencia'

// Solo si el script NO se creó desde la hoja (Extensiones → Apps Script):
// pega aquí el ID de la Sheet (lo que va entre /d/ y /edit en su URL).
const ID_LIBRO = ''

const ENCABEZADOS = ['Fecha', 'Nombre', 'Correo', 'Asistirá']

function doPost(e) {
  const lock = LockService.getScriptLock()
  lock.waitLock(10000)
  try {
    const datos = JSON.parse(e.postData.contents)
    const libro = ID_LIBRO ? SpreadsheetApp.openById(ID_LIBRO) : SpreadsheetApp.getActiveSpreadsheet()
    const hoja = libro.getSheetByName(HOJA) || libro.insertSheet(HOJA)

    if (hoja.getLastRow() === 0) {
      hoja.appendRow(ENCABEZADOS)
      hoja.setFrozenRows(1)
      hoja.getRange(1, 1, 1, ENCABEZADOS.length).setFontWeight('bold')
    }

    const asistira = datos.asistira === 'Sí' ? 'Sí' : datos.asistira === 'No' ? 'No' : ''
    const correo = String(datos.correo || '').trim().toLowerCase()
    if (!correo || !asistira) return respuesta({ ok: false, mensaje: 'Faltan datos.' })

    // Prefijo ' para que Sheets no interprete textos con "=" o "+" como fórmulas
    const fila = [new Date(), "'" + String(datos.nombre || '').slice(0, 200), "'" + correo, asistira]

    // Si el correo ya respondió, actualizar su fila
    if (hoja.getLastRow() > 1) {
      const correos = hoja.getRange(2, 3, hoja.getLastRow() - 1, 1).getDisplayValues()
      const i = correos.findIndex((c) => String(c[0]).trim().toLowerCase() === correo)
      if (i >= 0) {
        hoja.getRange(i + 2, 1, 1, fila.length).setValues([fila])
        return respuesta({ ok: true, actualizado: true })
      }
    }

    hoja.appendRow(fila)
    return respuesta({ ok: true })
  } catch (err) {
    return respuesta({ ok: false, error: String(err) })
  } finally {
    lock.releaseLock()
  }
}

function respuesta(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON)
}

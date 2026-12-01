/**
 * Recibe la confirmación de asistencia (POST desde /asistencia) y la guarda en la hoja.
 *
 * Instalación: Implementar → Nueva implementación → Aplicación web
 *   (Ejecutar como: Yo · Acceso: Cualquier persona). La URL /exec va en VITE_ASISTENCIA_URL.
 */

const HOJA = 'Asistencia'

// Solo si el script NO se creó desde la hoja (Extensiones → Apps Script):
// pega aquí el ID de la Sheet (lo que va entre /d/ y /edit en su URL).
const ID_LIBRO = ''

const ENCABEZADOS = ['Fecha', 'Asistirá']

function doPost(e) {
  const lock = LockService.getScriptLock()
  lock.waitLock(10000)
  try {
    const datos = JSON.parse(e.postData.contents)
    const asistira = datos.asistira === 'Sí' ? 'Sí' : datos.asistira === 'No' ? 'No' : ''
    if (!asistira) return respuesta({ ok: false, mensaje: 'Elige Sí o No.' })

    const libro = ID_LIBRO ? SpreadsheetApp.openById(ID_LIBRO) : SpreadsheetApp.getActiveSpreadsheet()
    const hoja = libro.getSheetByName(HOJA) || libro.insertSheet(HOJA)

    if (hoja.getLastRow() === 0) {
      hoja.appendRow(ENCABEZADOS)
      hoja.setFrozenRows(1)
      hoja.getRange(1, 1, 1, ENCABEZADOS.length).setFontWeight('bold')
    }

    hoja.appendRow([new Date(), asistira])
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

/**
 * Recibe la encuesta de satisfacción (POST desde la landing) y agrega una fila a la hoja.
 *
 * Instalación:
 *   1. En la Google Sheet: Extensiones → Apps Script, pega este archivo y guarda.
 *   2. Implementar → Nueva implementación → tipo "Aplicación web"
 *        Ejecutar como: Yo   ·   Quién tiene acceso: Cualquier persona
 *   3. Copia la URL que termina en /exec y ponla en VITE_ENCUESTA_URL.
 *   Si cambias este código: Implementar → Gestionar implementaciones → editar → "Nueva versión"
 *   (así la URL no cambia).
 */

const HOJA = 'Encuesta'

// Solo si el script NO se creó desde la hoja (Extensiones → Apps Script):
// pega aquí el ID de la Sheet (lo que va entre /d/ y /edit en su URL).
const ID_LIBRO = ''

// [clave que envía el formulario, encabezado de la columna]
const COLUMNAS = [
  ['satisfaccion', '1. Satisfacción con la conferencia'],
  ['conferencista', '2. Presentación de Yasmin Mercedes'],
  ['organizacion', '3. Organización del evento'],
  ['claridad', '4. Claridad del tema'],
  ['utilidadCaso', '5. Utilidad del caso Café Santo Domingo'],
  ['duracion', '6. Duración'],
  ['recomendacion', '7. Probabilidad de recomendar'],
  ['comoSeEntero', '8. Cómo se enteró'],
  ['temasInteres', '9. Temas más interesantes'],
  ['mejoras', '10. Qué mejoraría'],
  ['cambioVisionMarcas', '11. Cambió su forma de ver las marcas'],
  ['marcaParteCultura', '12. Una marca puede ser parte de la cultura'],
  ['ejemplosAyudaron', '13. Los ejemplos ayudaron'],
  ['asistiriaOtro', '14. Asistiría a otro evento de CELABI'],
  ['estudiante', '15. Es estudiante'],
  ['nombre', 'Nombre'],
  ['correo', 'Correo'],
  ['avisos', 'Quiere recibir avisos'],
]

function doPost(e) {
  const lock = LockService.getScriptLock()
  lock.waitLock(10000)
  try {
    const datos = JSON.parse(e.postData.contents)
    const libro = ID_LIBRO ? SpreadsheetApp.openById(ID_LIBRO) : SpreadsheetApp.getActiveSpreadsheet()
    const hoja = libro.getSheetByName(HOJA) || libro.insertSheet(HOJA)

    if (hoja.getLastRow() === 0) {
      hoja.appendRow(['Fecha'].concat(COLUMNAS.map((c) => c[1])))
      hoja.setFrozenRows(1)
      hoja.getRange(1, 1, 1, COLUMNAS.length + 1).setFontWeight('bold')
    }

    const fila = [new Date()].concat(
      COLUMNAS.map(([clave]) => {
        const v = datos[clave]
        if (Array.isArray(v)) return v.join(', ')
        if (typeof v === 'boolean') return v ? 'Sí' : 'No'
        return v == null ? '' : String(v).slice(0, 500)
      }),
    )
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

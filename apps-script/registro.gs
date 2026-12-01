/**
 * Recibe las reservaciones (POST desde /reservar) y agrega una fila a la hoja.
 *
 * Instalación: igual que encuesta.gs → Implementar → Nueva implementación → Aplicación web
 *   (Ejecutar como: Yo · Acceso: Cualquier persona). La URL /exec va en VITE_RESERVAS_URL.
 * Si cambias el código: Gestionar implementaciones → editar → "Nueva versión".
 */

const HOJA = 'Registro'

// Solo si el script NO se creó desde la hoja (Extensiones → Apps Script):
// pega aquí el ID de la Sheet (lo que va entre /d/ y /edit en su URL).
const ID_LIBRO = ''

const PERFILES = { estudiante: 'Estudiante', profesional: 'Profesional', otro: 'Otro' }

// [clave que envía el formulario, encabezado de la columna]
const COLUMNAS = [
  ['nombre', 'Nombre'],
  ['correo', 'Correo'],
  ['telefono', 'Teléfono'],
  ['institucion', 'Institución'],
  ['perfil', 'Perfil'],
  ['comoSeEntero', 'Cómo se enteró'],
  ['aceptaAvisos', 'Acepta avisos'],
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

    // No permitir correo ni teléfono repetidos
    const correo = normalizarCorreo(datos.correo)
    const telefono = normalizarTelefono(datos.telefono)
    if (hoja.getLastRow() > 1) {
      const filas = hoja.getRange(2, 1, hoja.getLastRow() - 1, COLUMNAS.length + 1).getDisplayValues()
      const iCorreo = 1 + COLUMNAS.findIndex((c) => c[0] === 'correo')
      const iTelefono = 1 + COLUMNAS.findIndex((c) => c[0] === 'telefono')
      if (correo && filas.some((f) => normalizarCorreo(f[iCorreo]) === correo)) {
        return respuesta({ ok: false, campo: 'correo', mensaje: 'Este correo ya tiene una reservación.' })
      }
      if (telefono && filas.some((f) => normalizarTelefono(f[iTelefono]) === telefono)) {
        return respuesta({ ok: false, campo: 'telefono', mensaje: 'Este teléfono ya tiene una reservación.' })
      }
    }

    const fila = [new Date()].concat(
      COLUMNAS.map(([clave]) => {
        const v = datos[clave]
        if (clave === 'perfil') return PERFILES[v] || ''
        if (typeof v === 'boolean') return v ? 'Sí' : 'No'
        // Prefijo ' para que Sheets no convierta teléfonos ni textos con "=" o "+"
        return v == null ? '' : "'" + String(v).slice(0, 200)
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

function normalizarCorreo(v) {
  return String(v || '').trim().toLowerCase()
}

// Solo dígitos y los últimos 10: "+1 (809) 555-1234" y "8095551234" cuentan como el mismo
function normalizarTelefono(v) {
  return String(v || '').replace(/\D/g, '').slice(-10)
}

function respuesta(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON)
}

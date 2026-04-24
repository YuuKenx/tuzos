import { getSession, setSession, clearSession } from '@/lib/twilio/session'
import { saveLead } from '@/lib/twilio/leads'
import { MESSAGES } from '@/lib/twilio/responses'

export const dynamic = 'force-dynamic'

// Twilio expects TwiML XML in response
function twiml(message: string): Response {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<Response>\n  <Message>${escapeXml(message)}</Message>\n</Response>`
  return new Response(xml, {
    headers: { 'Content-Type': 'text/xml; charset=utf-8' },
  })
}
 
function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

// Removes accents and lowercases for keyword matching
function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .trim()
}

function getCategoria(edad: number): string | null {
  if (edad >= 4 && edad <= 6) return 'Iniciación (4-6 años)'
  if (edad >= 7 && edad <= 8) return 'Pinta (7-8 años)'
  if (edad >= 9 && edad <= 10) return 'Pre-mini (9-10 años)'
  if (edad >= 11 && edad <= 12) return 'Mini (11-12 años)'
  if (edad >= 13 && edad <= 14) return 'Infantil (13-14 años)'
  if (edad >= 15 && edad <= 16) return 'Pre-juvenil (15-16 años)'
  if (edad >= 17 && edad <= 18) return 'Juvenil (17-18 años)'
  return null
}

export async function POST(request: Request) {
  const formData = await request.formData()
  // WhatsApp numbers arrive as "whatsapp:+521234567890" — strip the prefix for storage
  const from = ((formData.get('From') as string) ?? '').replace('whatsapp:', '')
  const rawBody = ((formData.get('Body') as string) ?? '').trim()
  const body = normalize(rawBody)

  // Global keywords — work at any step of the conversation
  if (body === 'cancelar' || body === 'reiniciar' || body === 'hola' || body === 'inicio') {
    clearSession(from)
    return twiml(MESSAGES.cancelado)
  }
  if (body.includes('precio') || body.includes('costo') || body.includes('cuanto cuesta')) {
    return twiml(MESSAGES.precio)
  }
  if (body.includes('horario')) {
    return twiml(MESSAGES.horario)
  }
  if (
    body.includes('direccion') ||
    body.includes('donde') ||
    body.includes('ubicacion') ||
    body.includes('como llego')
  ) {
    return twiml(MESSAGES.ubicacion)
  }

  const session = getSession(from)

  // ── Step: inicio ──────────────────────────────────────────────────────────
  if (session.step === 'inicio') {
    if (body === '1' || body.includes('inscripcion') || body.includes('inscribir')) {
      setSession(from, { step: 'nombre', interes: 'Inscripción' })
      return twiml(MESSAGES.pedirNombre('Inscripción'))
    }
    if (body === '2' || body.includes('visoria')) {
      setSession(from, { step: 'nombre', interes: 'Visoria' })
      return twiml(MESSAGES.pedirNombre('Visoria'))
    }
    if (body === '3' || body.includes('informacion') || body.includes('info')) {
      return twiml(MESSAGES.infoGeneral)
    }
    // Any other message (first contact, "hola", etc.)
    return twiml(MESSAGES.bienvenida)
  }

  // ── Step: nombre (waiting for parent's name) ──────────────────────────────
  if (session.step === 'nombre') {
    setSession(from, { ...session, step: 'hijo', nombre: rawBody })
    return twiml(MESSAGES.pedirNombreHijo(rawBody))
  }

  // ── Step: hijo (waiting for child's name) ─────────────────────────────────
  if (session.step === 'hijo') {
    setSession(from, { ...session, step: 'edad', nombreHijo: rawBody })
    return twiml(MESSAGES.pedirEdad(rawBody))
  }

  // ── Step: edad (waiting for child's age) ──────────────────────────────────
  if (session.step === 'edad') {
    const edad = parseInt(body, 10)
    if (isNaN(edad) || edad < 1 || edad > 99) {
      return twiml(MESSAGES.edadInvalida)
    }
    const categoria = getCategoria(edad)
    if (!categoria) {
      return twiml(MESSAGES.edadFueraRango(session.nombreHijo!, edad))
    }
    saveLead({
      telefono: from,
      nombre: session.nombre!,
      nombreHijo: session.nombreHijo!,
      edadHijo: edad,
      categoria,
      interes: session.interes!,
    })
    clearSession(from)
    return twiml(
      MESSAGES.confirmacion({
        nombre: session.nombre!,
        nombreHijo: session.nombreHijo!,
        edad,
        categoria,
        interes: session.interes!,
      })
    )
  }

  return twiml(MESSAGES.noEntiendo)
}

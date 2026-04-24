export type Step = 'inicio' | 'nombre' | 'hijo' | 'edad'
export type Interes = 'Inscripción' | 'Visoria'

export interface Session {
  step: Step
  interes?: Interes
  nombre?: string
  nombreHijo?: string
  updatedAt: number
}

// In-memory store — sessions survive process lifetime, reset on restart.
// Acceptable for small volume; replace with Redis for multi-instance deployments.
const store = new Map<string, Session>()

const TTL_MS = 30 * 60 * 1000 // 30 minutes of inactivity resets the conversation

export function getSession(phone: string): Session {
  const existing = store.get(phone)
  if (!existing || Date.now() - existing.updatedAt > TTL_MS) {
    return { step: 'inicio', updatedAt: Date.now() }
  }
  return existing
}

export function setSession(phone: string, session: Omit<Session, 'updatedAt'>) {
  store.set(phone, { ...session, updatedAt: Date.now() })
}

export function clearSession(phone: string) {
  store.delete(phone)
}

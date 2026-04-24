import { writeFileSync, readFileSync, existsSync, mkdirSync } from 'fs'
import path from 'path'

export interface Lead {
  id: string
  telefono: string
  nombre: string
  nombreHijo: string
  edadHijo: number
  categoria: string
  interes: string
  fecha: string
}

const DATA_DIR = path.join(process.cwd(), 'data')
const LEADS_FILE = path.join(DATA_DIR, 'leads.json')

function readAll(): Lead[] {
  if (!existsSync(LEADS_FILE)) return []
  try {
    return JSON.parse(readFileSync(LEADS_FILE, 'utf-8')) as Lead[]
  } catch {
    return []
  }
}

export function saveLead(lead: Omit<Lead, 'id' | 'fecha'>): Lead {
  const leads = readAll()
  const newLead: Lead = {
    ...lead,
    id: `lead_${Date.now()}`,
    fecha: new Date().toISOString(),
  }
  leads.push(newLead)
  if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR, { recursive: true })
  writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2), 'utf-8')
  return newLead
}

export function getLeads(): Lead[] {
  return readAll()
}

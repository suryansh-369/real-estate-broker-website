import { NextResponse } from 'next/server'
import { promises as fs } from 'node:fs'
import path from 'node:path'

export const runtime = 'nodejs'
const dataFile = path.join(process.cwd(), '.data', 'enquiries.json')
type Enquiry = { id: string; name: string; property: string; phone: string; email: string; contact: string; message: string; createdAt: string; status: string }

async function readEnquiries(): Promise<Enquiry[]> {
  try { return JSON.parse(await fs.readFile(dataFile, 'utf8')) as Enquiry[] }
  catch (error) { if ((error as NodeJS.ErrnoException).code === 'ENOENT') return []; throw error }
}
async function writeEnquiries(items: Enquiry[]) {
  await fs.mkdir(path.dirname(dataFile), { recursive: true })
  await fs.writeFile(dataFile, JSON.stringify(items, null, 2), 'utf8')
}

export async function GET() {
  try { return NextResponse.json(await readEnquiries()) }
  catch { return NextResponse.json({ error: 'Could not load enquiries.' }, { status: 500 }) }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    if (!body.name || !body.phone || !body.property || !body.message) return NextResponse.json({ error: 'Please complete the required fields.' }, { status: 400 })
    const items = await readEnquiries()
    const enquiry: Enquiry = { id: crypto.randomUUID(), name: String(body.name), property: String(body.property), phone: String(body.phone), email: String(body.email || ''), contact: String(body.contact || 'Phone call'), message: String(body.message), createdAt: new Date().toISOString(), status: 'New' }
    items.unshift(enquiry)
    await writeEnquiries(items)
    return NextResponse.json(enquiry, { status: 201 })
  } catch { return NextResponse.json({ error: 'Could not save the enquiry.' }, { status: 500 }) }
}

export async function PATCH(request: Request) {
  try {
    const { id, status } = await request.json()
    const items = await readEnquiries()
    const enquiry = items.find(item => item.id === id)
    if (!enquiry) return NextResponse.json({ error: 'Enquiry not found.' }, { status: 404 })
    enquiry.status = String(status)
    await writeEnquiries(items)
    return NextResponse.json(enquiry)
  } catch { return NextResponse.json({ error: 'Could not update the enquiry.' }, { status: 500 }) }
}

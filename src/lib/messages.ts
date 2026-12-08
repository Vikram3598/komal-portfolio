import fs from 'fs/promises'
import path from 'path'

export type ContactMessage = {
  id: string
  receivedAt: string
  name: string
  email: string
  subject: string
  message: string
}

const DATA_FILE = path.join(process.cwd(), 'data', 'messages.json')

export async function readMessages(): Promise<ContactMessage[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf8')
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export async function appendMessage(msg: ContactMessage): Promise<void> {
  const messages = await readMessages()
  messages.push(msg)
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true })
  await fs.writeFile(DATA_FILE, JSON.stringify(messages, null, 2), 'utf8')
}

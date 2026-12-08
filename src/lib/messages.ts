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

/**
 * Dual backend:
 * - Cloud (Upstash Redis via REST) when env vars are present — required on
 *   serverless hosts like Vercel where the filesystem is read-only.
 * - Local JSON file otherwise (dev machine), so `npm run dev` keeps working
 *   with zero configuration.
 */
const REDIS_URL =
  process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || ''
const REDIS_TOKEN =
  process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || ''
const REDIS_KEY = 'komal:contact:messages'

const LOCAL_FILE = path.join(process.cwd(), 'data', 'messages.json')

export function hasCloudStorage(): boolean {
  return Boolean(REDIS_URL && REDIS_TOKEN)
}

async function redisCmd(...cmd: (string | number)[]): Promise<any> {
  const res = await fetch(REDIS_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${REDIS_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(cmd),
    cache: 'no-store',
  })
  if (!res.ok) {
    const detail = await res.text().catch(() => '')
    throw new Error(`Upstash REST ${res.status}: ${detail}`)
  }
  const data = await res.json()
  return data?.result
}

export async function readMessages(): Promise<ContactMessage[]> {
  if (hasCloudStorage()) {
    try {
      const raw = await redisCmd('LRANGE', REDIS_KEY, 0, -1)
      const list = Array.isArray(raw) ? raw : []
      return list
        .map((s: string) => {
          try {
            return JSON.parse(s) as ContactMessage
          } catch {
            return null
          }
        })
        .filter((m: ContactMessage | null): m is ContactMessage => m !== null)
    } catch (err) {
      console.error('readMessages (cloud) failed:', err)
      return []
    }
  }
  try {
    const raw = await fs.readFile(LOCAL_FILE, 'utf8')
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export async function appendMessage(msg: ContactMessage): Promise<void> {
  if (hasCloudStorage()) {
    await redisCmd('RPUSH', REDIS_KEY, JSON.stringify(msg))
    return
  }
  const messages = await readMessages()
  messages.push(msg)
  await fs.mkdir(path.dirname(LOCAL_FILE), { recursive: true })
  await fs.writeFile(LOCAL_FILE, JSON.stringify(messages, null, 2), 'utf8')
}

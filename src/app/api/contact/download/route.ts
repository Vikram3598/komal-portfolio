import { NextResponse } from 'next/server'
import { readMessages } from '@/lib/messages'
import { buildXlsx } from '@/lib/xlsx'

export const dynamic = 'force-dynamic'

export async function GET() {
  const messages = await readMessages()
  const rows = [
    ['#', 'Received', 'Name', 'Email', 'Subject', 'Message'],
    ...messages.map((m, i) => [
      String(i + 1),
      m.receivedAt.slice(0, 16).replace('T', ' '),
      m.name,
      m.email,
      m.subject,
      m.message,
    ]),
  ]

  const xlsx = buildXlsx(rows)
  return new NextResponse(new Uint8Array(xlsx), {
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'Content-Disposition': 'attachment; filename="komal-contact-messages.xlsx"',
      'Cache-Control': 'no-store',
    },
  })
}

import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { getPayload } from 'payload'
import config from '@payload-config'
import { rateLimited } from '@/lib/rateLimit'

type Source = 'contact-page' | 'contact-me' | 'team-profile'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const SOURCES = new Set<Source>(['contact-page', 'contact-me', 'team-profile'])
const MAX_BODY_BYTES = 32 * 1024

function clean(value: unknown, max: number, multiline = false): string {
  if (typeof value !== 'string') return ''
  const input = value.normalize('NFKC')
  const normalized = multiline
    ? input.replace(/[\u0000-\u001f\u007f]/g, (char) => char === '\n' || char === '\r' || char === '\t' ? char : '')
    : input.replace(/[\u0000-\u001f\u007f]/g, '')
  return (multiline ? normalized.replace(/\r\n?/g, '\n').trim() : normalized.replace(/\s+/g, ' ').trim()).slice(0, max)
}

function emailConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASSWORD && process.env.SMTP_FROM)
}

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (rateLimited(`enquiry:${ip}`, 5)) {
    return NextResponse.json({ error: 'Too many attempts. Please try again in a few minutes.' }, { status: 429 })
  }

  let input: Record<string, unknown>
  try {
    const body = await request.text()
    if (new TextEncoder().encode(body).byteLength > MAX_BODY_BYTES) {
      return NextResponse.json({ error: 'The message is too large.' }, { status: 413 })
    }
    input = JSON.parse(body) as Record<string, unknown>
  } catch {
    return NextResponse.json({ error: 'Invalid submission.' }, { status: 400 })
  }
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return NextResponse.json({ error: 'Invalid submission.' }, { status: 400 })
  }
  // Quietly accept bot submissions without storing or mailing them.
  if (clean(input.fax, 200)) return NextResponse.json({ ok: true, emailSent: false })

  const source = input.source
  const name = clean(input.name, 120)
  const email = clean(input.email, 254).toLowerCase()
  const message = clean(input.message, 5000, true)
  const website = clean(input.website, 500)
  const company = clean(input.company, 160)
  const teamMember = clean(input.teamMember, 120)
  const budget = clean(input.budget, 100)
  const exactBudget = clean(input.exactBudget, 100)
  const timeline = clean(input.timeline, 160)
  const allowedInterests = new Set(['Branding', 'Design Concept', 'App Design', 'Android Development', 'iOS Development', 'Web Design', 'Logo'])
  const interests = Array.isArray(input.interests)
    ? [...new Set(input.interests.filter((item): item is string => typeof item === 'string' && allowedInterests.has(item)))]
    : []

  if (typeof source !== 'string' || !SOURCES.has(source as Source)
    || !name || !email || !EMAIL_RE.test(email) || message.length < 10
    || (source === 'team-profile' && !teamMember)
    || (source === 'contact-me' && (!interests.length || !budget))) {
    return NextResponse.json({ error: 'Please check your name, email, and message, then try again.' }, { status: 400 })
  }

  let enquiry: { id: string | number }
  try {
    const payload = await getPayload({ config })
    enquiry = await payload.create({
      collection: 'enquiries',
      data: {
        source: source as Source,
        teamMember,
        name,
        email,
        company,
        website,
        interests: interests.join(', '),
        budget,
        exactBudget,
        timeline,
        message,
        status: 'new',
      },
      overrideAccess: true,
    })
  } catch (error) {
    console.error('Enquiry save failed:', error instanceof Error ? error.message : 'unknown error')
    return NextResponse.json({ error: 'We could not save your message. Please try again.' }, { status: 500 })
  }

  let emailSent = false
  if (emailConfigured()) {
    try {
      const port = Number(process.env.SMTP_PORT || 587)
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port,
        secure: port === 465,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD },
      })
      const details = [
        `Enquiry #${enquiry.id}`,
        `Source: ${source}${teamMember ? ` (${teamMember})` : ''}`,
        `Name: ${name}`,
        `Email: ${email}`,
        company && `Company: ${company}`,
        website && `Website: ${website}`,
        interests.length > 0 && `Interests: ${interests.join(', ')}`,
        budget && `Budget: ${budget}`,
        exactBudget && `Exact budget: ${exactBudget}`,
        timeline && `Timeline: ${timeline}`,
        '',
        message,
      ].filter((line) => line !== false && line !== undefined).join('\n')
      await transporter.sendMail({
        from: process.env.SMTP_FROM,
        to: process.env.ENQUIRY_ALERT_TO || 'info@crescitasoftware.com',
        replyTo: email,
        subject: `New website enquiry from ${name}`,
        text: details,
      })
      emailSent = true
    } catch (error) {
      console.error('Enquiry email alert failed:', error instanceof Error ? error.message : 'unknown error')
    }
  }

  return NextResponse.json({ ok: true, emailSent })
}

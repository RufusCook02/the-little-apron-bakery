const FORMS = {
  contact: 'New contact form message',
  order: 'New custom cake enquiry',
  workshop: 'New workshop interest registration',
  // The enquiry form on each /signature/<slug> page. Its `cake` field names
  // the cake, and is appended to the subject below.
  cake: 'Signature cake enquiry',
  // The order pop-up on /cupcakes, which reuses the same enquiry form. Its
  // `size` field (the box the customer settled on) is appended below.
  cupcakes: 'Cupcake order enquiry',
}

// Which field names the item, per form, so the inbox shows it at a glance:
// "Signature cake enquiry: Unicorn", "Cupcake order enquiry: Box of 12".
const SUBJECT_FIELD = { cake: 'cake', cupcakes: 'size' }

function subjectFor(form, fields) {
  const key = SUBJECT_FIELD[form]
  const value = key ? fields[key] : undefined
  const detail = typeof value === 'string' ? value.trim() : ''
  return detail ? `${FORMS[form]}: ${detail.slice(0, 80)}` : FORMS[form]
}

const MAX_ATTACHMENTS = 5
const MAX_BODY_BYTES = 5 * 1024 * 1024 // ~5MB defensive cap; Vercel's own limit is 4.5MB by default
const ALLOWED_ATTACHMENT_EXTENSIONS = [
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.heic',
  '.heif',
]
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const contentLength =
    Number(req.headers['content-length'] || 0) ||
    Buffer.byteLength(JSON.stringify(req.body || {}))
  if (contentLength > MAX_BODY_BYTES) {
    return res.status(413).json({ error: 'Request body too large' })
  }

  const { form, fields, meta, attachments } = req.body || {}

  if (!FORMS[form] || !fields || typeof fields !== 'object') {
    return res.status(400).json({ error: 'Invalid request' })
  }

  // Lightweight spam mitigation: a filled-in honeypot field, or a submission
  // faster than a human could plausibly complete the form, are both strong
  // bot signals. Respond exactly as if the email sent so bots (and the
  // frontend UX) don't learn they were blocked, but skip Brevo entirely.
  const MIN_SUBMIT_MS = 1500
  const honeypot =
    typeof meta?.honeypot === 'string' ? meta.honeypot.trim() : ''
  const elapsedMs = typeof meta?.elapsedMs === 'number' ? meta.elapsedMs : null

  if (honeypot !== '' || (elapsedMs !== null && elapsedMs < MIN_SUBMIT_MS)) {
    return res.status(200).json({ ok: true })
  }

  let validAttachments
  if (attachments !== undefined) {
    const isValid =
      Array.isArray(attachments) &&
      attachments.length <= MAX_ATTACHMENTS &&
      attachments.every(
        (a) =>
          a &&
          typeof a === 'object' &&
          typeof a.name === 'string' &&
          typeof a.content === 'string' &&
          ALLOWED_ATTACHMENT_EXTENSIONS.some((ext) =>
            a.name.toLowerCase().endsWith(ext),
          ),
      )
    if (!isValid) {
      return res.status(400).json({ error: 'Invalid attachments' })
    }
    validAttachments = attachments
  }

  const apiKey = process.env.BREVO_API_KEY
  const toEmail = process.env.CONTACT_TO_EMAIL
  const fromEmail = process.env.CONTACT_FROM_EMAIL

  if (!apiKey || !toEmail || !fromEmail) {
    console.error(
      'Missing BREVO_API_KEY, CONTACT_TO_EMAIL, or CONTACT_FROM_EMAIL env vars',
    )
    return res.status(500).json({ error: 'Email is not configured' })
  }

  const rows = Object.entries(fields)
    .filter(([, value]) => String(value ?? '').trim() !== '')
    .map(
      ([key, value]) =>
        `<tr><td style="padding:4px 12px 4px 0;color:#5e6d67;font-weight:600;vertical-align:top;">${escapeHtml(key)}</td><td style="padding:4px 0;color:#2f3b37;">${escapeHtml(String(value))}</td></tr>`,
    )
    .join('')

  try {
    const brevoRes = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'api-key': apiKey,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        sender: { email: fromEmail, name: 'The Little Apron website' },
        to: [{ email: toEmail }],
        replyTo:
          typeof fields.email === 'string' && EMAIL_RE.test(fields.email.trim())
            ? { email: fields.email.trim() }
            : undefined,
        subject: subjectFor(form, fields),
        htmlContent: `<table>${rows}</table>`,
        ...(validAttachments && validAttachments.length
          ? {
              attachment: validAttachments.map((a) => ({
                name: a.name,
                content: a.content,
              })),
            }
          : {}),
      }),
    })

    if (!brevoRes.ok) {
      const detail = await brevoRes.text()
      console.error('Brevo API error', brevoRes.status, detail)
      return res.status(502).json({ error: 'Failed to send email' })
    }

    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error('Failed to send email', err)
    return res.status(500).json({ error: 'Failed to send email' })
  }
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

require('dotenv').config()
const express = require('express')
const cors = require('cors')
const nodemailer = require('nodemailer')

const app = express()
const PORT = process.env.MAIL_PORT || 5000

app.use(cors())
app.use(express.json())

const escapeHtml = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_EMAIL,
    pass: process.env.SMTP_PASSWORD,
  },
})

const buildEmailHtml = ({ name, email, message }) => {
  const safeName = escapeHtml(name)
  const safeEmail = escapeHtml(email)
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br/>')
  const timestamp = new Date().toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })

  return `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body style="margin:0;padding:0;background-color:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1f2937;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f3f4f6;padding:32px 16px;">
          <tr>
            <td align="center">
              <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 16px rgba(0,0,0,0.08);">
                <!-- Header -->
                <tr>
                  <td style="background:linear-gradient(135deg,#6372ff 0%,#5ca9fb 100%);background-color:#6372ff;padding:28px 32px;text-align:left;">
                    <p style="margin:0 0 6px 0;font-size:12px;letter-spacing:1.2px;text-transform:uppercase;color:rgba(255,255,255,0.85);font-weight:600;">
                      Akash Kushwaha Portfolio
                    </p>
                    <h1 style="margin:0;font-size:22px;line-height:1.3;color:#ffffff;font-weight:700;">
                      New Contact Inquiry
                    </h1>
                  </td>
                </tr>

                <!-- Sender Details -->
                <tr>
                  <td style="padding:28px 32px 16px 32px;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;">
                      <tr>
                        <td style="padding:16px 20px;">
                          <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                            <tr>
                              <td style="padding:4px 0;font-size:13px;color:#6b7280;width:90px;">From</td>
                              <td style="padding:4px 0;font-size:14px;color:#111827;font-weight:600;">${safeName}</td>
                            </tr>
                            <tr>
                              <td style="padding:4px 0;font-size:13px;color:#6b7280;">Email</td>
                              <td style="padding:4px 0;font-size:14px;">
                                <a href="mailto:${safeEmail}" style="color:#4f46e5;text-decoration:none;font-weight:500;">${safeEmail}</a>
                              </td>
                            </tr>
                            <tr>
                              <td style="padding:4px 0;font-size:13px;color:#6b7280;">Received</td>
                              <td style="padding:4px 0;font-size:13px;color:#4b5563;">${escapeHtml(timestamp)}</td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Message Body -->
                <tr>
                  <td style="padding:8px 32px 24px 32px;">
                    <p style="margin:0 0 10px 0;font-size:12px;letter-spacing:0.8px;text-transform:uppercase;color:#6b7280;font-weight:600;">
                      Message
                    </p>
                    <div style="background-color:#ffffff;border-left:4px solid #6372ff;padding:14px 18px;font-size:15px;line-height:1.6;color:#1f2937;">
                      ${safeMessage}
                    </div>
                  </td>
                </tr>

                <!-- Reply CTA -->
                <tr>
                  <td style="padding:0 32px 32px 32px;">
                    <a href="mailto:${safeEmail}?subject=${encodeURIComponent(`Re: Portfolio Contact`)}" style="display:inline-block;background-color:#6372ff;color:#ffffff;text-decoration:none;font-size:14px;font-weight:600;padding:12px 24px;border-radius:6px;">
                      Reply to ${safeName}
                    </a>
                  </td>
                </tr>

                <!-- Footer -->
                <tr>
                  <td style="background-color:#f9fafb;border-top:1px solid #e5e7eb;padding:16px 32px;text-align:center;">
                    <p style="margin:0;font-size:12px;color:#9ca3af;">
                      Sent from your portfolio contact form
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `
}

app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body || {}

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' })
  }

  try {
    await transporter.sendMail({
      from: `"${name}" <${process.env.SMTP_EMAIL}>`,
      to: process.env.SMTP_EMAIL,
      replyTo: email,
      subject: `Portfolio Contact from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: buildEmailHtml({ name, email, message }),
    })

    res.json({ success: true, message: 'Message sent successfully!' })
  } catch (err) {
    console.error('SMTP error:', err)
    res.status(500).json({ error: 'Failed to send email. Please try again later.' })
  }
})

app.listen(PORT, () => {
  console.log(`Mail server running on http://localhost:${PORT}`)
})

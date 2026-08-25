const router  = require('express').Router()
const { body, validationResult } = require('express-validator')
const Contact  = require('../models/Contact')
const nodemailer = require('nodemailer')

const validate = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
  body('service').trim().notEmpty().withMessage('Project type is required'),
  body('message').trim().notEmpty().isLength({ min: 10 }).withMessage('Message must be at least 10 characters'),
]

// ── Fire-and-forget email — never throws to the caller ─────────────
async function sendNotificationEmail(data) {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) return

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
    })
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to:   process.env.EMAIL_USER,
      subject: `New Inquiry: ${data.name} — ${data.service}`,
      html: `
        <h2 style="color:#1a73e8">New Project Inquiry — Nexaura IT Solutions</h2>
        <table cellpadding="6" style="font-family:sans-serif;font-size:14px">
          <tr><td><b>Name</b></td><td>${data.name}</td></tr>
          <tr><td><b>Email</b></td><td>${data.email}</td></tr>
          <tr><td><b>Company</b></td><td>${data.company || '—'}</td></tr>
          <tr><td><b>Project Type</b></td><td>${data.service}</td></tr>
          <tr><td><b>Budget</b></td><td>${data.budget || 'Not specified'}</td></tr>
          <tr><td><b>Message</b></td><td>${data.message}</td></tr>
        </table>
      `,
    })
    console.log(`✅ Email notification sent for ${data.email}`)
  } catch (err) {
    // Log but DO NOT rethrow — email failure must not break the form
    console.warn(`⚠️  Email notification failed (non-fatal): ${err.message}`)
  }
}

// ── POST /api/contact ───────────────────────────────────────────────
router.post('/', validate, async (req, res) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() })
  }

  try {
    // 1. Save to database — this is the critical step
    const contact = await Contact.create({
      name:    req.body.name,
      email:   req.body.email,
      company: req.body.company || '',
      service: req.body.service,
      budget:  req.body.budget  || '',
      message: req.body.message || '',
    })

    // 2. Send email in the background — failure is non-fatal
    sendNotificationEmail(req.body)  // intentionally NOT awaited

    // 3. Respond immediately with success
    return res.status(201).json({
      success: true,
      message: 'Message received! We will contact you within 24 hours.',
      id: contact._id,
    })
  } catch (err) {
    console.error('Contact save error:', err.message)
    return res.status(500).json({ error: 'Failed to submit. Please try again.' })
  }
})

// ── GET /api/contact (admin view) ───────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 }).limit(100)
    res.json(contacts)
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch contacts' })
  }
})

module.exports = router

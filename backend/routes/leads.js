const router = require('express').Router();
const Contact = require('../models/Contact');

// GET /api/leads — get all leads with stats
router.get('/', async (req, res) => {
  try {
    const leads = await Contact.find().sort({ createdAt: -1 });
    const stats = {
      total: leads.length,
      new: leads.filter(l => l.status === 'new').length,
      contacted: leads.filter(l => l.status === 'contacted').length,
      converted: leads.filter(l => l.status === 'converted').length,
    };
    res.json({ stats, leads });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch leads' });
  }
});

// PATCH /api/leads/:id — update lead status
router.patch('/:id', async (req, res) => {
  try {
    const lead = await Contact.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    res.json(lead);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update lead' });
  }
});

module.exports = router;

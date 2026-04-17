const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  name:    { type: String, required: true, trim: true },
  phone:   { type: String, required: true, trim: true },
  email:   { type: String, required: true, trim: true, lowercase: true },
  service: { type: String, required: true },
  budget:  { type: String, default: '' },
  message: { type: String, default: '' },
  status:  { type: String, enum: ['new', 'contacted', 'converted', 'closed'], default: 'new' },
}, { timestamps: true });

module.exports = mongoose.model('Contact', contactSchema);

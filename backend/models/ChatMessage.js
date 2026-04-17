const mongoose = require('mongoose');

const chatSchema = new mongoose.Schema({
  sessionId: { type: String, required: true },
  role:      { type: String, enum: ['user', 'bot'], required: true },
  message:   { type: String, required: true },
  intent:    { type: String, default: 'general' },
}, { timestamps: true });

module.exports = mongoose.model('ChatMessage', chatSchema);

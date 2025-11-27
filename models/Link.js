const mongoose = require('mongoose');

const linkSchema = new mongoose.Schema({
  dayId: { type: mongoose.Schema.Types.ObjectId, ref: 'Day', required: true },
  type: { type: String, enum: ['recording','notes'], default: 'recording' },
  title: { type: String },
  url: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Link', linkSchema);

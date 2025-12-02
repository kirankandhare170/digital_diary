const mongoose = require('mongoose');

const EntrySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  body: { type: String, required: true },
  mood: { type: String }, // optional
  tags: [{ type: String }],
  date: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Entry', EntrySchema);

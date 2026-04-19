const mongoose = require('mongoose');

const extinctSpeciesSchema = new mongoose.Schema({
  speciesName: { type: String, required: true, unique: true },
  commonName: String,
  description: { type: String, required: true },
  imageUrl: String,
  lastSeenYear: Number,
  submittedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  isAIGenerated: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('ExtinctSpecies', extinctSpeciesSchema);

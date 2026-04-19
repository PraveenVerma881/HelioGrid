const mongoose = require('mongoose');

const sightingSchema = new mongoose.Schema({
  speciesName: { type: String, required: true },
  commonName: String,
  description: { type: String, required: true },
  type: { type: String, enum: ['plant', 'animal', 'insect', 'concern', 'success_story'], required: true },
  location: {
    type: { type: String, default: 'Point' },
    coordinates: { type: [Number], required: true } // [longitude, latitude]
  },
  imageUrl: String,
  submittedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' }
}, { timestamps: true });

sightingSchema.index({ location: '2dsphere' }); // For geospatial queries
module.exports = mongoose.model('Sighting', sightingSchema);

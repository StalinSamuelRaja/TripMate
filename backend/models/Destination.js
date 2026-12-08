const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    image: { type: String, required: true },
    gallery: [{ type: String }],
    description: { type: String, required: true },
    shortDescription: { type: String, required: true },
    category: {
      type: String,
      required: true,
      enum: ['Hill Station', 'Beach', 'Historical', 'Adventure', 'Nature', 'Religious'],
    },
    estimatedBudget: {
      min: { type: Number, required: true },
      max: { type: Number, required: true },
      currency: { type: String, default: 'INR' },
    },
    bestTimeToVisit: { type: String, required: true },
    attractions: [{ type: String }],
    travelTips: [{ type: String }],
    featured: { type: Boolean, default: false },
    rating: { type: Number, default: 4.0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

destinationSchema.index({ name: 'text', state: 'text', location: 'text', category: 'text' });

module.exports = mongoose.model('Destination', destinationSchema);

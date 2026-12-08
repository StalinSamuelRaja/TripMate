const mongoose = require('mongoose');

const packageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    destination: { type: String, required: true },
    destinationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Destination' },
    image: { type: String, required: true },
    duration: { type: String, required: true },
    estimatedCost: { type: Number, required: true },
    includes: [{ type: String }],
    highlights: [{ type: String }],
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Package', packageSchema);

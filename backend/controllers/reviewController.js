const Review = require('../models/Review');

// GET /api/reviews
const getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ featured: true }).limit(6);
    res.json({ success: true, data: reviews });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getAllReviews };

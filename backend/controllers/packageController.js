const Package = require('../models/Package');

// GET /api/packages
const getAllPackages = async (req, res) => {
  try {
    const packages = await Package.find({ featured: true }).limit(6);
    res.json({ success: true, data: packages });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getAllPackages };

const Destination = require('../models/Destination');

// GET /api/destinations
const getAllDestinations = async (req, res) => {
  try {
    const { category, state, sort, search, page = 1, limit = 12 } = req.query;
    const filter = {};

    if (category && category !== 'all') filter.category = category;
    if (state) filter.state = state;
    if (search) filter.$text = { $search: search };

    let sortOption = { createdAt: -1 };
    if (sort === 'name_asc') sortOption = { name: 1 };
    else if (sort === 'name_desc') sortOption = { name: -1 };
    else if (sort === 'budget_asc') sortOption = { 'estimatedBudget.min': 1 };
    else if (sort === 'budget_desc') sortOption = { 'estimatedBudget.min': -1 };

    const skip = (Number(page) - 1) * Number(limit);
    const total = await Destination.countDocuments(filter);
    const destinations = await Destination.find(filter)
      .sort(sortOption)
      .skip(skip)
      .limit(Number(limit));

    res.json({
      success: true,
      data: destinations,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/destinations/featured
const getFeaturedDestinations = async (req, res) => {
  try {
    const destinations = await Destination.find({ featured: true }).limit(8);
    res.json({ success: true, data: destinations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/destinations/search
const searchDestinations = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) return res.json({ success: true, data: [] });

    const destinations = await Destination.find({
      $or: [
        { name: { $regex: q, $options: 'i' } },
        { state: { $regex: q, $options: 'i' } },
        { category: { $regex: q, $options: 'i' } },
        { location: { $regex: q, $options: 'i' } },
      ],
    }).limit(10);

    res.json({ success: true, data: destinations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/destinations/:id
const getDestinationById = async (req, res) => {
  try {
    const destination = await Destination.findById(req.params.id);
    if (!destination) {
      return res.status(404).json({ success: false, message: 'Destination not found' });
    }
    res.json({ success: true, data: destination });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getAllDestinations,
  getFeaturedDestinations,
  searchDestinations,
  getDestinationById,
};

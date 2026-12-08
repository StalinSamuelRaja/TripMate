const express = require('express');
const router = express.Router();
const {
  getAllDestinations,
  getFeaturedDestinations,
  searchDestinations,
  getDestinationById,
} = require('../controllers/destinationController');

router.get('/featured', getFeaturedDestinations);
router.get('/search', searchDestinations);
router.get('/', getAllDestinations);
router.get('/:id', getDestinationById);

module.exports = router;

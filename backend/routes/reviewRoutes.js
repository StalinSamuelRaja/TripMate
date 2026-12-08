const express = require('express');
const router = express.Router();
const { getAllReviews } = require('../controllers/reviewController');

router.get('/', getAllReviews);

module.exports = router;

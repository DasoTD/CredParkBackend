const express = require('express');
const { createReview, getSpaceReviews } = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/space/:spaceId', getSpaceReviews);
router.post('/', protect, createReview);

module.exports = router;

const express = require('express');
const { getEarnings, getOwnerDashboard } = require('../controllers/ownerController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);
router.use(authorize('owner', 'admin'));

router.get('/earnings', getEarnings);
router.get('/dashboard', getOwnerDashboard);

module.exports = router;

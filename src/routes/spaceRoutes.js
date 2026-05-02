const express = require('express');
const { createSpace, getSpaces, getSpaceById, updateSpace, deleteSpace } = require('../controllers/spaceController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getSpaces);
router.get('/:id', getSpaceById);
router.post('/', protect, authorize('owner', 'admin'), createSpace);
router.put('/:id', protect, authorize('owner', 'admin'), updateSpace);
router.delete('/:id', protect, authorize('owner', 'admin'), deleteSpace);

module.exports = router;

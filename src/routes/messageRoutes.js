const express = require('express');
const { sendMessage, getMessages, getConversation } = require('../controllers/messageController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router.post('/', sendMessage);
router.get('/', getMessages);
router.get('/:otherUserId', getConversation);

module.exports = router;

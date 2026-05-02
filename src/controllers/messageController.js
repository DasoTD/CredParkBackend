const { Message, User } = require('../models');
const { Op } = require('sequelize');

exports.sendMessage = async (req, res) => {
  try {
    const { receiverId, content } = req.body;
    const message = await Message.create({
      senderId: req.user.id,
      receiverId,
      content,
    });
    res.status(201).json(message);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMessages = async (req, res) => {
  try {
    const messages = await Message.findAll({
      where: {
        [Op.or]: [
          { senderId: req.user.id },
          { receiverId: req.user.id },
        ],
      },
      include: [
        { model: User, as: 'sender', attributes: ['username'] },
        { model: User, as: 'receiver', attributes: ['username'] },
      ],
      order: [['createdAt', 'ASC']],
    });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getConversation = async (req, res) => {
  try {
    const { otherUserId } = req.params;
    const messages = await Message.findAll({
      where: {
        [Op.or]: [
          { senderId: req.user.id, receiverId: otherUserId },
          { senderId: otherUserId, receiverId: req.user.id },
        ],
      },
      include: [
        { model: User, as: 'sender', attributes: ['username'] },
        { model: User, as: 'receiver', attributes: ['username'] },
      ],
      order: [['createdAt', 'ASC']],
    });
    
    // Mark as read
    await Message.update({ isRead: true }, {
      where: {
        senderId: otherUserId,
        receiverId: req.user.id,
        isRead: false,
      }
    });

    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

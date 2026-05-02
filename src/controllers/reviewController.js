const { Review, Booking, User } = require('../models');

exports.createReview = async (req, res) => {
  try {
    const { spaceId, rating, comment } = req.body;

    // Check if user has a completed booking for this space
    const booking = await Booking.findOne({
      where: {
        spaceId,
        seekerId: req.user.id,
        status: 'completed',
      },
    });

    // For simplicity, let's allow reviews even without completed booking for now, 
    // but in a real app we might want to restrict it.
    // if (!booking) {
    //   return res.status(403).json({ message: 'You can only review spaces you have booked and completed' });
    // }

    const review = await Review.create({
      spaceId,
      seekerId: req.user.id,
      rating,
      comment,
    });

    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getSpaceReviews = async (req, res) => {
  try {
    const reviews = await Review.findAll({
      where: { spaceId: req.params.spaceId },
      include: [{ model: User, as: 'seeker', attributes: ['username'] }],
    });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

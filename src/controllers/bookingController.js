const { Booking, ParkingSpace, Payment } = require('../models');

exports.createBooking = async (req, res) => {
  try {
    const { spaceId, startTime, endTime, vehicleType, licensePlate } = req.body;
    const space = await ParkingSpace.findByPk(spaceId);
    if (!space) {
      return res.status(404).json({ message: 'Parking space not found' });
    }

    // Calculate total amount
    const start = new Date(startTime);
    const end = new Date(endTime);
    const hours = Math.ceil((end - start) / (1000 * 60 * 60));
    const totalAmount = hours * space.pricePerHour;

    const booking = await Booking.create({
      spaceId,
      seekerId: req.user.id,
      startTime,
      endTime,
      totalAmount,
      vehicleType,
      licensePlate,
    });

    // Create a pending payment
    await Payment.create({
      bookingId: booking.id,
      amount: totalAmount,
    });

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.findAll({
      where: { seekerId: req.user.id },
      include: [{ model: ParkingSpace, as: 'space' }],
    });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findByPk(req.params.id, {
      include: [{ model: ParkingSpace, as: 'space' }],
    });

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Only owner of the space or admin can confirm/cancel
    if (booking.space.ownerId !== req.user.id && req.user.role !== 'admin' && booking.seekerId !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await booking.update({ status });
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

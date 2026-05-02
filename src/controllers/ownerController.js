const { Booking, ParkingSpace, Payment } = require('../models');
const { Op } = require('sequelize');

exports.getEarnings = async (req, res) => {
  try {
    const spaces = await ParkingSpace.findAll({
      where: { ownerId: req.user.id },
      attributes: ['id'],
    });
    
    const spaceIds = spaces.map(s => s.id);
    
    const bookings = await Booking.findAll({
      where: {
        spaceId: { [Op.in]: spaceIds },
        status: 'completed',
      },
      include: [
        { model: Payment, as: 'payment' }
      ]
    });
    
    const totalEarnings = bookings.reduce((sum, b) => sum + (b.payment ? b.payment.amount : 0), 0);
    
    res.json({
      totalEarnings,
      bookingCount: bookings.length,
      bookings,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getOwnerDashboard = async (req, res) => {
    try {
      const spaces = await ParkingSpace.findAll({
        where: { ownerId: req.user.id },
        include: [{ model: Booking, as: 'bookings' }]
      });
      
      const pendingBookings = await Booking.findAll({
        where: {
          status: 'pending',
        },
        include: [{ 
            model: ParkingSpace, 
            as: 'space',
            where: { ownerId: req.user.id }
        }]
      });
  
      res.json({
        spaces,
        pendingBookings,
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };

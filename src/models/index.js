const sequelize = require('../config/database');
const User = require('./User');
const ParkingSpace = require('./ParkingSpace');
const Booking = require('./Booking');
const Review = require('./Review');
const Payment = require('./Payment');
const Message = require('./Message');

// Associations
User.hasMany(ParkingSpace, { foreignKey: 'ownerId', as: 'ownedSpaces' });
ParkingSpace.belongsTo(User, { foreignKey: 'ownerId', as: 'owner' });

User.hasMany(Booking, { foreignKey: 'seekerId', as: 'bookings' });
Booking.belongsTo(User, { foreignKey: 'seekerId', as: 'seeker' });

ParkingSpace.hasMany(Booking, { foreignKey: 'spaceId', as: 'bookings' });
Booking.belongsTo(ParkingSpace, { foreignKey: 'spaceId', as: 'space' });

ParkingSpace.hasMany(Review, { foreignKey: 'spaceId', as: 'reviews' });
Review.belongsTo(ParkingSpace, { foreignKey: 'spaceId', as: 'space' });

User.hasMany(Review, { foreignKey: 'seekerId', as: 'reviews' });
Review.belongsTo(User, { foreignKey: 'seekerId', as: 'seeker' });

Booking.hasOne(Payment, { foreignKey: 'bookingId', as: 'payment' });
Payment.belongsTo(Booking, { foreignKey: 'bookingId', as: 'booking' });

User.hasMany(Message, { foreignKey: 'senderId', as: 'sentMessages' });
Message.belongsTo(User, { foreignKey: 'senderId', as: 'sender' });

User.hasMany(Message, { foreignKey: 'receiverId', as: 'receivedMessages' });
Message.belongsTo(User, { foreignKey: 'receiverId', as: 'receiver' });

module.exports = {
  sequelize,
  User,
  ParkingSpace,
  Booking,
  Review,
  Payment,
  Message,
};

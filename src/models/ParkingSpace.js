const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ParkingSpace = sequelize.define('ParkingSpace', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  ownerId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
  },
  address: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  latitude: {
    type: DataTypes.FLOAT,
  },
  longitude: {
    type: DataTypes.FLOAT,
  },
  pricePerHour: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  pricePerDay: {
    type: DataTypes.FLOAT,
  },
  amenities: {
    type: DataTypes.TEXT, // Store as JSON string
    get() {
      const rawValue = this.getDataValue('amenities');
      return rawValue ? JSON.parse(rawValue) : [];
    },
    set(value) {
      this.setDataValue('amenities', JSON.stringify(value));
    },
  },
  instantBooking: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
  images: {
    type: DataTypes.TEXT, // Store as JSON string
    get() {
      const rawValue = this.getDataValue('images');
      return rawValue ? JSON.parse(rawValue) : [];
    },
    set(value) {
      this.setDataValue('images', JSON.stringify(value));
    },
  },
  availability: {
    type: DataTypes.TEXT, // Store as JSON string
    get() {
      const rawValue = this.getDataValue('availability');
      return rawValue ? JSON.parse(rawValue) : {};
    },
    set(value) {
      this.setDataValue('availability', JSON.stringify(value));
    },
  },
});

module.exports = ParkingSpace;

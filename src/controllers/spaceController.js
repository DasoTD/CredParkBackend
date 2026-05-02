const { ParkingSpace, User, Review } = require('../models');
const { Op } = require('sequelize');

exports.createSpace = async (req, res) => {
  try {
    const { title, description, address, latitude, longitude, pricePerHour, pricePerDay, images, availability, amenities, instantBooking } = req.body;
    const space = await ParkingSpace.create({
      ownerId: req.user.id,
      title,
      description,
      address,
      latitude,
      longitude,
      pricePerHour,
      pricePerDay,
      images,
      availability,
      amenities,
      instantBooking,
    });
    res.status(201).json(space);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getSpaces = async (req, res) => {
  try {
    const { search, minPrice, maxPrice } = req.query;
    let where = {};

    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { address: { [Op.like]: `%${search}%` } },
      ];
    }

    if (minPrice || maxPrice) {
      where.pricePerHour = {};
      if (minPrice) where.pricePerHour[Op.gte] = minPrice;
      if (maxPrice) where.pricePerHour[Op.lte] = maxPrice;
    }

    const spaces = await ParkingSpace.findAll({
      where,
      include: [
        { model: User, as: 'owner', attributes: ['username'] },
        { model: Review, as: 'reviews' },
      ],
    });
    res.json(spaces);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getSpaceById = async (req, res) => {
  try {
    const space = await ParkingSpace.findByPk(req.params.id, {
      include: [
        { model: User, as: 'owner', attributes: ['username'] },
        { model: Review, as: 'reviews', include: [{ model: User, as: 'seeker', attributes: ['username'] }] },
      ],
    });
    if (!space) {
      return res.status(404).json({ message: 'Parking space not found' });
    }
    res.json(space);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateSpace = async (req, res) => {
  try {
    const space = await ParkingSpace.findByPk(req.params.id);
    if (!space) {
      return res.status(404).json({ message: 'Parking space not found' });
    }
    if (space.ownerId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }
    await space.update(req.body);
    res.json(space);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteSpace = async (req, res) => {
  try {
    const space = await ParkingSpace.findByPk(req.params.id);
    if (!space) {
      return res.status(404).json({ message: 'Parking space not found' });
    }
    if (space.ownerId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }
    await space.destroy();
    res.json({ message: 'Parking space deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

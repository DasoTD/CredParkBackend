const { ParkingSpace, User, Review, sequelize } = require('./src/models');

async function test() {
  try {
    await sequelize.authenticate();
    console.log('Connection has been established successfully.');
    
    const spaces = await ParkingSpace.findAll({
      include: [
        { model: User, as: 'owner', attributes: ['username'] },
        { model: Review, as: 'reviews' },
      ],
    });
    console.log('Fetched spaces:', spaces.length);
    process.exit(0);
  } catch (error) {
    console.error('Unable to fetch spaces:', error);
    process.exit(1);
  }
}

test();

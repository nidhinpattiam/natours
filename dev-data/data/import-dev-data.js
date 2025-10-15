const fs = require('fs');

const mongoose = require('mongoose');
const dotenv = require('dotenv');

const Tour = require('../../models/tourModel');
const Review = require('../../models/reviewModel');
const User = require('../../models/userModel');

dotenv.config({ path: './config.env' });

const DB = process.env.DATABASE;

(async () => {
  try {
    await mongoose.connect(DB);
    console.log('DB connected successfully');

    const arg = process.argv[2];
    if (arg === '--import') {
      const tours = JSON.parse(
        fs.readFileSync(`${__dirname}/tours.json`, 'utf-8')
      );
      const users = JSON.parse(
        fs.readFileSync(`${__dirname}/users.json`, 'utf-8')
      );
      const reviews = JSON.parse(
        fs.readFileSync(`${__dirname}/reviews.json`, 'utf-8')
      );
      await Tour.create(tours);
      await User.create(users, { validateBeforeSave: false });
      await Review.create(reviews);

      console.log('Data successfully loaded');
    } else if (arg === '--delete') {
      await Tour.deleteMany();
      await User.deleteMany();
      await Review.deleteMany();
      console.log('Data deleted successfully');
    } else {
      console.log('Use --import or --delete');
    }
  } catch (err) {
    console.error(err);
  } finally {
    await mongoose.connection.close();
    console.log('DB connection closed');
    process.exit(0);
  }
})();

const mongoose = require('mongoose');
const dotenv = require('dotenv');

process.on('uncaughtException', err => {
  console.log(err.name, err.message);
  console.log(err);
  console.log('UNHANDLED EXCEPTION SHUTTING DOWN 💥');
  process.exit(1);
});

dotenv.config({ path: './config.env' });
const app = require('./app');

const DB = process.env.DATABASE;
mongoose.connect(DB).then(() => {
  console.log('DB connected successfully');
});

// const testTour = new Tour({
//   name: 'The forest hiker',
//   rating: 4.7,
//   price: 497,
// });

// testTour
//   .save()
//   // eslint-disable-next-line no-console
//   .then(data => console.log(data))
//   .catch(err => console.log(`ERROR:${  err}`));

const server = app.listen(process.env.PORT || 3000, () => {
  // eslint-disable-next-line no-console
  console.log(`server started at port: ${process.env.PORT}`);
});

process.on('unhandledRejection', err => {
  console.log(err.name, err.message);
  console.log('UNHANDLED REJECTION SHUTTING DOWN 💥');
  server.close(() => {
    process.exit(1);
  });
});

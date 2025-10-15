const express = require('express');

const authController = require('../controllers/authController');
const viewsController = require('../controllers/viewsController');
const bookingController = require('../controllers/bookingController');

const router = express.Router();

// This middleware is used for all routes below this.

router.get(
  '/',
  bookingController.createBookingCheckout,
  authController.isLoggedin,
  viewsController.getOverview
);
router.get('/tour/:slug', authController.isLoggedin, viewsController.getTour);
router.get('/login', authController.isLoggedin, viewsController.getLoginPage);
router.get('/me', authController.protect, viewsController.getMyProfile);
router.get('/my-tours', authController.protect, viewsController.getMyTours);

router.post(
  '/submit-user-data',
  authController.protect,
  viewsController.updateUserData
);

module.exports = router;

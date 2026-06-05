const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/booking.controller.js');
const { verifyToken } = require('../common/middlewares/auth.middelware');

router.post('/', verifyToken, bookingController.createBooking);

module.exports = router;
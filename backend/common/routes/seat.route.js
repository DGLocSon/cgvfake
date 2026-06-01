const express = require('express');
const router = express.Router();
const seatController = require('../controllers/seat.controller.js');

router.get('/showtime/:showtimeId', seatController.getSeatMap);

module.exports = router;
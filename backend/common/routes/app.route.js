const express = require('express');
const router = express.Router();
const RouteMovie = require('./movie.route');
const RouteAuth = require('./auth.route');
const RouteShowtime = require('./showtime.route.js');
const RouteSeat = require('./seat.route.js');
const RouteBooking = require('./booking.route.js');

router.use('/seats', RouteSeat);
router.use('/showtimes', RouteShowtime);
router.use('/movies', RouteMovie);
router.use('/auth', RouteAuth);
router.use('/bookings', RouteBooking);

module.exports = router;
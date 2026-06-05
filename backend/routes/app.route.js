const express = require('express');
const router = express.Router();
const RouteMovie = require('./movie.route');
const RouteAuth = require('./auth.route');
const RouteShowtime = require('./showtime.route.js');
const RouteSeat = require('./seat.route.js');
const RouteBooking = require('./booking.route.js');
const RouteRoom = require('./room.route.js');
const RouteGenre = require('./genre.route.js');
const RouteCountry = require('./country.route.js');


router.use('/seats', RouteSeat);
router.use('/showtimes', RouteShowtime);
router.use('/movies', RouteMovie);
router.use('/auth', RouteAuth);
router.use('/bookings', RouteBooking);
router.use('/rooms', RouteRoom);
router.use('/genres', RouteGenre);
router.use('/countries', RouteCountry);

module.exports = router;
const express = require('express');
const router = express.Router();
const RouteMovie = require('./movie.route');
const RouteAuth = require('./auth.route');
const RouteRoom = require('./room.route');
const RouteSeat = require('./seat.route');

router.use('/movies', RouteMovie);
router.use('/auth', RouteAuth);
router.use('/rooms', RouteRoom);
router.use('/seats', RouteSeat);
module.exports = router;
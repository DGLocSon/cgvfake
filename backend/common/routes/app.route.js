const express = require('express');
const router = express.Router();
const RouteMovie = require('./movie.route');
const RouteAuth = require('./auth.route');

router.use('/movies', RouteMovie);
router.use('/auth', RouteAuth);

module.exports = router;
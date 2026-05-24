const express = require('express');
const router = express.Router();
const RouteMovie = require('./movie.route');

router.use('/movies', RouteMovie);


module.exports = router;
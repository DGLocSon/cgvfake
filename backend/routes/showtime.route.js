const express = require('express');
const router = express.Router();
const showtimeController = require('../controllers/showtime.controller.js');
const { verifyToken, isAdmin } = require('../common/middlewares/auth.middelware');

router.get('/movie/:movieId', showtimeController.getShowtimesByMovie);
router.post('/', verifyToken, isAdmin, showtimeController.createShowtime);

module.exports = router;
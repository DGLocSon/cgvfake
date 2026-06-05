const express = require('express');
const router = express.Router();
const { verifyToken, isAdmin } = require('../common/middlewares/auth.middelware');
const genreController = require('../controllers/genre.controller');

router.get('/', genreController.getGenres);
router.post('/', verifyToken, isAdmin, genreController.createGenre);
router.get('/:id', genreController.getGenreById);

module.exports = router;

const express = require('express');
const router = express.Router();
const { verifyToken, isAdmin } = require('../common/middlewares/auth.middelware');
const movieController = require('../controllers/movie.controller');

router.get('/',movieController.getMovies);
router.post('/', verifyToken, isAdmin, movieController.createMovie);
router.get('/genre/:genreId', movieController.getMoviesByGenre);
router.get('/country/:countryId', movieController.getMoviesByCountry);
router.get('/:id',movieController.getMovieById);
router.put('/:id', verifyToken, isAdmin, movieController.updateMovie);
router.delete('/:id', verifyToken, isAdmin, movieController.deleteMovie);

router.get('/testLogin', verifyToken,movieController.getMovies);
module.exports = router;
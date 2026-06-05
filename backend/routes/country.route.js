const express = require('express');
const router = express.Router();
const { verifyToken, isAdmin } = require('../common/middlewares/auth.middelware');
const countryController = require('../controllers/country.controller');

router.get('/', countryController.getCountries);
router.post('/', verifyToken, isAdmin, countryController.createCountry);
router.get('/:id', countryController.getCountryById);

module.exports = router;

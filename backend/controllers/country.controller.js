const countryService = require('../services/country.service.js');
const { AppError, ErrorList } = require('../common/errorlist/error.js');

const getCountries = async (req, res) => {
    try {
        const countries = await countryService.getAllCountries();
        res.status(200).json({ data: countries });
    } catch (error) {
        res.status(error.status || 500).json({
            code: error.code || 'INTERNAL_SERVER_ERROR',
            message: error.message || 'Lỗi máy chủ'
        });
    }
};

const getCountryById = async (req, res) => {
    try {
        const { id } = req.params;
        const country = await countryService.getCountryById(id);
        res.status(200).json(country);
    } catch (error) {
        res.status(error.status || 500).json({ code: error.code || 'INTERNAL_SERVER_ERROR', message: error.message });
    }
};

const createCountry = async (req, res) => {
    try {
        const { name } = req.body;
        if (!name) {
            throw new AppError(ErrorList.INVALID_INPUT);
        }
        const newCountry = await countryService.createCountry({ name });
        res.status(201).json({ message: "Thêm quốc gia thành công!", data: newCountry });
    } catch (error) {
        res.status(error.status || 500).json({ code: error.code || 'INTERNAL_SERVER_ERROR', message: error.message });
    }
};

module.exports = { getCountries, getCountryById, createCountry };

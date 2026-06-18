const { BadRequestError } = require('../common/helpers/exception.helper.js');
const { statusCodes } = require('../common/helpers/status-code.helper.js');
const genreService = require('../services/genre.service.js');


const getGenres = async (req, res) => {
    try {
        const genres = await genreService.getAllGenres();
        res.status(200).json({ data: genres });
    } catch (error) {
        res.status(error.status || 500).json({
            code: error.code || 'INTERNAL_SERVER_ERROR',
            message: error.message || 'Lỗi máy chủ'
        });
    }
};

const getGenreById = async (req, res) => {
    try {
        const { id } = req.params;
        const genre = await genreService.getGenreById(id);
        res.status(200).json(genre);
    } catch (error) {
        res.status(error.status || 500).json({ code: error.code || 'INTERNAL_SERVER_ERROR', message: error.message });
    }
};

const createGenre = async (req, res) => {
    try {
        const { name } = req.body;
        if (!name) {
            throw new BadRequestError(statusCodes.BAD_REQUEST);
        }
        const newGenre = await genreService.createGenre({ name });
        res.status(201).json({ message: "Thêm thể loại thành công!", data: newGenre });
    } catch (error) {
        res.status(error.status || 500).json({ code: error.code || 'INTERNAL_SERVER_ERROR', message: error.message });
    }
};

module.exports = { getGenres, getGenreById, createGenre };

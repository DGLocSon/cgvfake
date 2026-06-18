const { BadRequestError } = require('../common/helpers/exception.helper.js');
const { statusCodes } = require('../common/helpers/status-code.helper.js');
const movieService = require('../services/movie.service.js');


const getMovies = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        if (page < 1 || limit < 1) {
            throw new BadRequestError(statusCodes.BAD_REQUEST);
        }
        const result = await movieService.getAllMovies(page, limit);
        res.status(200).json(result);

    } catch (error) {
        res.status(error.status || 500).json({
            code: error.code || 'INTERNAL_SERVER_ERROR',
            message: error.message || 'Lỗi máy chủ'
        });
    }
};

const getMovieById = async (req, res) => {
    try {
        const { id } = req.params;
        const movie = await movieService.getMovieById(id);
        res.status(200).json(movie);
    } catch (error) {
        res.status(error.status || 500).json({ code: error.code || 'INTERNAL_SERVER_ERROR', message: error.message });
    }
};

const createMovie = async (req, res) => {
    try {
        const { title, thumbnail, video_path, description, release_year, status, language, duration, ticket_price } = req.body;
        if (!title) {
            throw new BadRequestError(statusCodes.BAD_REQUEST);
        }

        const newMovie = await movieService.createMovie({
            title, thumbnail, video_path, description, 
            release_year: parseInt(release_year), 
            status, language, duration, 
            ticket_price: parseFloat(ticket_price) || 50000
        });

        res.status(201).json({ message: "Thêm phim thành công!", data: newMovie });
    } catch (error) {
        res.status(error.status || 500).json({ code: error.code || 'INTERNAL_SERVER_ERROR', message: error.message });
    }
};

const updateMovie = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;

        if (updateData.release_year) updateData.release_year = parseInt(updateData.release_year);
        if (updateData.ticket_price) updateData.ticket_price = parseFloat(updateData.ticket_price);

        const updatedMovie = await movieService.updateMovie(id, updateData);
        res.status(200).json({ message: "Cập nhật thành công!", data: updatedMovie });
    } catch (error) {
        res.status(error.status || 500).json({ code: error.code || 'INTERNAL_SERVER_ERROR', message: error.message });
    }
};

const deleteMovie = async (req, res) => {
    try {
        const { id } = req.params;
        await movieService.deleteMovie(id);
        res.status(200).json({ message: "Xóa phim thành công!" });
    } catch (error) {
        res.status(error.status || 500).json({ code: error.code || 'INTERNAL_SERVER_ERROR', message: error.message });
    }
};

const getMoviesByGenre = async (req, res) => {
    try {
        const { genreId } = req.params;
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        
        if (page < 1 || limit < 1) {
            throw new BadRequestError(statusCodes.BAD_GATEWAY);
        }

        const result = await movieService.getMoviesByGenre(genreId, page, limit);
        res.status(200).json(result);
    } catch (error) {
        res.status(error.status || 500).json({ code: error.code || 'INTERNAL_SERVER_ERROR', message: error.message });
    }
};

const getMoviesByCountry = async (req, res) => {
    try {
        const { countryId } = req.params;
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        
        if (page < 1 || limit < 1) {
            throw new BadRequestError(statusCodes.BAD_REQUEST);
        }

        const result = await movieService.getMoviesByCountry(countryId, page, limit);
        res.status(200).json(result);
    } catch (error) {
        res.status(error.status || 500).json({ code: error.code || 'INTERNAL_SERVER_ERROR', message: error.message });
    }
};

module.exports = { getMovies, getMovieById, createMovie, updateMovie, deleteMovie, getMoviesByGenre, getMoviesByCountry };
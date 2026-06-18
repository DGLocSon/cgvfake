const showtimeService = require('../services/showtime.service.js');
const { BadRequestError } = require('../common/helpers/exception.helper.js');
const { statusCodes } = require('../common/helpers/status-code.helper.js');

const getShowtimesByMovie = async (req, res) => {
    try {
        const { movieId } = req.params;
        if (!movieId) throw new BadRequestError(statusCodes.BAD_REQUEST);

        const data = await showtimeService.getShowtimesByMovie(movieId);
        res.status(200).json({ message: "Lấy danh sách suất chiếu thành công", data });
    } catch (error) {
        res.status(error.status || 500).json({ code: error.code || 'INTERNAL_SERVER_ERROR', message: error.message });
    }
};

const createShowtime = async (req, res) => {
    try {
        const { movie_id, room_id, date, time } = req.body;
        
        if (!movie_id || !room_id || !date || !time) {
            throw new BadRequestError(statusCodes.BAD_REQUEST);
        }

        const data = await showtimeService.createShowtime({ movie_id, room_id, date, time });
        res.status(201).json({ message: "Thêm suất chiếu thành công", data });
    } catch (error) {
        res.status(error.status || 500).json({ code: error.code || 'INTERNAL_SERVER_ERROR', message: error.message });
    }
};

module.exports = { getShowtimesByMovie, createShowtime };
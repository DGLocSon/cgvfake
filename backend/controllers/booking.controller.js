const bookingService = require('../services/booking.service.js');
const { BadRequestError } = require('../common/helpers/exception.helper.js');
const { statusCodes } = require('../common/helpers/status-code.helper.js');

const createBooking = async (req, res) => {
    try {
        const userId = req.user.userId; 
        
        const { showtimeId, seatIds, services } = req.body;
        if (!showtimeId || !seatIds || !Array.isArray(seatIds) || seatIds.length === 0) {
            throw new BadRequestError(statusCodes.BAD_REQUEST);
        }
        const order = await bookingService.bookTickets(userId, showtimeId, seatIds, services);

        res.status(201).json({
            message: "Đặt vé thành công!",
            data: order
        });

    } catch (error) {
        res.status(error.status || 500).json({ 
            code: error.code || 'INTERNAL_SERVER_ERROR', 
            message: error.message 
        });
    }
};

module.exports = { createBooking };
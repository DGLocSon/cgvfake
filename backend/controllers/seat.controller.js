const { statusCodes } = require('../common/helpers/status-code.helper.js');
const seatService = require('../services/seat.service.js');


const getSeatMap = async (req, res) => {
    try {
        const { showtimeId } = req.params;
        
        if (!showtimeId) {
            throw new BadRequestError(statusCodes.BAD_REQUEST);
        }

        const data = await seatService.getSeatMap(showtimeId);
        
        res.status(200).json({ 
            message: "Lấy sơ đồ ghế thành công", 
            data 
        });
    } catch (error) {
        res.status(error.status || 500).json({ 
            code: error.code || 'INTERNAL_SERVER_ERROR', 
            message: error.message 
        });
    }
};

module.exports = { getSeatMap };
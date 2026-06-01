const seatService = require("../services/seat.service");

const getSeatsByRoom = async (req, res) => {
  try {
    const seats = await seatService.getSeatsByRoom(req.params.roomId);

    res.status(200).json(seats);
  } catch (error) {
    res.status(error.status || 500).json({
      code: error.code || "INTERNAL_SERVER_ERROR",
      message: error.message,
    });
  }
};

module.exports = {
  getSeatsByRoom,
};

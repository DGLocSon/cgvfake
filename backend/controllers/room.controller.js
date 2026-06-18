const { BadRequestError } = require("../common/helpers/exception.helper");
const { statusCodes } = require("../common/helpers/status-code.helper");
const roomService = require("../services/room.service");


const getRooms = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    if (page < 1 || limit < 1) {
      throw new BadRequestError(statusCodes.BAD_REQUEST);
    }

    const result = await roomService.getAllRooms(page, limit);

    res.status(200).json(result);
  } catch (error) {
    res.status(error.status || 500).json({
      code: error.code || "INTERNAL_SERVER_ERROR",
      message: error.message,
    });
  }
};

const getRoomById = async (req, res) => {
  try {
    const room = await roomService.getRoomById(req.params.id);
    res.status(200).json(room);
  } catch (error) {
    res.status(error.status || 500).json({
      code: error.code || "INTERNAL_SERVER_ERROR",
      message: error.message,
    });
  }
};

const createRoom = async (req, res) => {
  try {
    const { id_room, name, capacity, status } = req.body;

    const room = await roomService.createRoom({
      id_room,
      name,
      capacity: parseInt(capacity) || 50,
      status,
    });

    res.status(201).json({
      message: "Thêm phòng thành công",
      data: room,
    });
  } catch (error) {
    res.status(error.status || 500).json({
      code: error.code || "INTERNAL_SERVER_ERROR",
      message: error.message,
    });
  }
};

const updateRoom = async (req, res) => {
  try {
    const room = await roomService.updateRoom(req.params.id, req.body);

    res.status(200).json({
      message: "Cập nhật thành công",
      data: room,
    });
  } catch (error) {
    res.status(error.status || 500).json({
      code: error.code || "INTERNAL_SERVER_ERROR",
      message: error.message,
    });
  }
};

const deleteRoom = async (req, res) => {
  try {
    await roomService.deleteRoom(req.params.id);

    res.status(200).json({
      message: "Xóa phòng thành công",
    });
  } catch (error) {
    res.status(error.status || 500).json({
      code: error.code || "INTERNAL_SERVER_ERROR",
      message: error.message,
    });
  }
};

module.exports = {
  getRooms,
  getRoomById,
  createRoom,
  updateRoom,
  deleteRoom,
};

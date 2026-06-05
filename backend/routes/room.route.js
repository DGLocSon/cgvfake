const express = require("express");
const router = express.Router();

const roomController = require("../controllers/room.controller");

const { verifyToken, isAdmin } = require("../common/middlewares/auth.middelware");

router.get("/", roomController.getRooms);

router.get("/:id", roomController.getRoomById);

router.post("/", verifyToken, isAdmin, roomController.createRoom);

router.put("/:id", verifyToken, isAdmin, roomController.updateRoom);

router.delete("/:id", verifyToken, isAdmin, roomController.deleteRoom);

module.exports = router;

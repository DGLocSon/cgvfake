const express = require("express");

const router = express.Router();

const seatController = require("../controllers/seat.controller");

router.get("/room/:roomId", seatController.getSeatsByRoom);

module.exports = router;

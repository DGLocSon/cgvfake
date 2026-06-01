const prisma = require("../prisma");

const getSeatsByRoom = async (roomId) => {
  return await prisma.seats.findMany({
    where: {
      room_id: parseInt(roomId),
    },
    orderBy: {
      seat_number: "asc",
    },
  });
};

module.exports = {
  getSeatsByRoom,
};

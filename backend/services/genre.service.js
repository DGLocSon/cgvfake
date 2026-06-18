const { BadRequestError } = require('../common/helpers/exception.helper.js');
const { statusCodes } = require('../common/helpers/status-code.helper.js');
const prisma = require('../common/prisma/prisma.js');
const getAllGenres = async () => {
    const genres = await prisma.genres.findMany({
        orderBy: { name: 'asc' }
    });
    return genres;
};

const getGenreById = async (id) => {
    const genre = await prisma.genres.findUnique({
        where: { id: parseInt(id) }
    });
    
    if (!genre) {
        throw new BadRequestError(statusCodes.METHOD_NOT_ALLOWED);
    }
    return genre;
};

const createGenre = async (genreData) => {
    return await prisma.genres.create({
        data: genreData
    });
};

module.exports = { getAllGenres, getGenreById, createGenre };

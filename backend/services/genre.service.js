const prisma = require('../common/prisma/prisma.js');
const { AppError, ErrorList } = require('../common/errorlist/error.js');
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
        throw new AppError(ErrorList.INVALID_INPUT);
    }
    return genre;
};

const createGenre = async (genreData) => {
    return await prisma.genres.create({
        data: genreData
    });
};

module.exports = { getAllGenres, getGenreById, createGenre };

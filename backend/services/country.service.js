const prisma = require('../common/prisma/prisma.js');
const { AppError, ErrorList } = require('../common/errorlist/error.js');
const getAllCountries = async () => {
    const countries = await prisma.countries.findMany({
        orderBy: { name: 'asc' }
    });
    return countries;
};

const getCountryById = async (id) => {
    const country = await prisma.countries.findUnique({
        where: { id: parseInt(id) }
    });
    
    if (!country) {
        throw new AppError(ErrorList.INVALID_INPUT);
    }
    return country;
};

const createCountry = async (countryData) => {
    return await prisma.countries.create({
        data: countryData
    });
};

module.exports = { getAllCountries, getCountryById, createCountry };

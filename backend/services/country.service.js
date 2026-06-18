const { BadRequestError } = require('../common/helpers/exception.helper.js');
const { statusCodes } = require('../common/helpers/status-code.helper.js');
const prisma = require('../common/prisma/prisma.js');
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
        throw new BadRequestError(statusCodes.METHOD_NOT_ALLOWED);
    }
    return country;
};

const createCountry = async (countryData) => {
    return await prisma.countries.create({
        data: countryData
    });
};

module.exports = { getAllCountries, getCountryById, createCountry };

const { PrismaClient } = require('../generated/prisma');
const { PrismaMariaDb } = require('@prisma/adapter-mariadb');
require('dotenv').config(); 


const adapter = new PrismaMariaDb({
    host: 'localhost',
    port: 3306,
    user: 'root',
    password: '12345',
    database: 'webphimm',
    connectionLimit: 5
});


const prisma = new PrismaClient({ adapter });
module.exports = prisma;
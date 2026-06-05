const prisma = require('../common/prisma/prisma.js');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { AppError, ErrorList } = require('../common/errorlist/error.js');

const register = async (userData) => {
    const { username, email, password } = userData;

    const existingUser = await prisma.users.findFirst({
        where: {
            OR: [
                { email: email },
                { username: username }
            ]
        }
    });

    if (existingUser) {
        throw new AppError({
            status: 409,
            code: 'USER_EXISTS',
            message: 'Tên đăng nhập hoặc Email đã được sử dụng.'
        });
    }

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const newUser = await prisma.users.create({
        data: {
            username,
            email,
            password: hashedPassword,
            role: 'user'
        }
    });

    delete newUser.password;
    return newUser;
};

const login = async (email, password) => {
    const user = await prisma.users.findUnique({
        where: { email: email }
    });

    if (!user) {
        throw new AppError(ErrorList.USER_NOT_FOUND);
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        throw new AppError({
            status: 401,
            code: 'INVALID_CREDENTIALS',
            message: 'Mật khẩu không chính xác.'
        });
    }

    const payload = {
        userId: user.id,
        role: user.role
    };
    
    const token = jwt.sign(payload, process.env.SECRET_KEY, { expiresIn: '1d' });

    delete user.password;
    return {
        user,
        token
    };
};

module.exports = { register, login };
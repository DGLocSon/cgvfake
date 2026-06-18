const prisma = require('../common/prisma/prisma.js');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { signAccessToken, signRefreshToken, verifyAccessToken, verifyRefreshToken, } = require( "../common/helpers/jwt.helper.js");
const crypto = require( "crypto");
const { BadRequestError } = require('../common/helpers/exception.helper.js');

const register = async (req) => {
    const { username, email, password } = req.body;
    console.log(username, email, password);

    const existingUser = await prisma.users.findUnique({
      where: {
        email: email,
      },
    });

    const hashPassword = bcrypt.hashSync(password, 10);


    if (existingUser) {
      throw new BadRequestError(`Người dùng đã tồn tại, vui lòng đăng nhập`);
    }

    const newUser = await prisma.users.create({
      data: {
        email: email,
        password: hashPassword,
        username: username,
      },
    });

    return true;
};
//laays infor user
const getInfo = async (req) =>{
    return req.user;
};
//dang nhap
const login = async (req) => {
    const { email, password } = req.body;
    console.log(email, password);

    const existingUser = await prisma.users.findUnique({
      where: {
        email: email,
      },
      omit: {
        password: false,
      },
    });

    if (!existingUser) {
      throw new BadRequestError(`Người dùng không tồn tại, vui lòng đăng ký`);
    }

    const isPasswordValid = bcrypt.compareSync(password, existingUser.password); //true

    if (!isPasswordValid) {
      throw new BadRequestError(
        `Thông tin người dùng không đúng, vui lòng thử lại`,
      );
    }

    const payload = {
      userId: existingUser.id,
      email: existingUser.email,

    }
    const accessToken = signAccessToken(payload);
    
    const refreshToken = signRefreshToken(payload);
    const user = existingUser;
    const token = accessToken;
    return {
      user,
      token,
      accessToken,
      refreshToken,
    };
};

module.exports = { register, login, getInfo };
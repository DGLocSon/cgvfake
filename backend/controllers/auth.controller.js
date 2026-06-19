const { BadRequestError } = require('../common/helpers/exception.helper.js');
const { statusCodes } = require('../common/helpers/status-code.helper.js');
const authService = require('../services/auth.service.js');

const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "lax",
  secure: false,
  maxAge: 7 * 24 * 60 * 60 * 1000, //7 ngày

};

const register = async (req, res, next) => {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
        throw new BadRequestError(statusCodes.BAD_REQUEST);
    }
    const result = await authService.register(req);
    res.status(200).json("Đăng ký thành công!");
};

const login = async (req, res, next) =>{
    const { email, password } = req.body;
    if (!email || !password) {
        throw new BadRequestError(statusCodes.BAD_REQUEST);
    }
    const {accessToken, refreshToken, user} = await authService.login(req);
    res.cookie("refreshToken", refreshToken, COOKIE_OPTIONS);
    res.cookie("accessToken", accessToken, COOKIE_OPTIONS);
    res.status(200).json({
        message: "Đăng nhập thành công!",
        data: {
            token: accessToken,
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                role: user.role || 'user'
            }
        }
    });
};
const getInfo = async (req, res, next) => {
    const result = await authService.getInfo(req);
    res.status(200).json(`Get info successfully`);
};
module.exports = { register, login };
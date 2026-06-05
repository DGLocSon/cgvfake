const authService = require('../services/auth.service.js');
const { AppError, ErrorList } = require('../common/errorlist/error.js');

const register = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            throw new AppError(ErrorList.MISSING_PARAMETERS);
        }

        const newUser = await authService.register({ username, email, password });
        res.status(201).json({ message: "Đăng ký thành công!", data: newUser });
    } catch (error) {
        res.status(error.status || 500).json({ code: error.code || 'INTERNAL_SERVER_ERROR', message: error.message });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            throw new AppError(ErrorList.MISSING_PARAMETERS);
        }

        const result = await authService.login(email, password);
        res.status(200).json({ message: "Đăng nhập thành công!", data: result });
    } catch (error) {
        res.status(error.status || 500).json({ code: error.code || 'INTERNAL_SERVER_ERROR', message: error.message });
    }
};

module.exports = { register, login };
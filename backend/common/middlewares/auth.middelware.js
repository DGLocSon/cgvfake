const jwt = require('jsonwebtoken');
const { UnauthorizedError } = require('../helpers/exception.helper.js');

const verifyToken = (req, res, next) => {
    try {
        const authHeader = req.headers['authorization'];
        const token = authHeader && authHeader.split(' ')[1];

        if (!token) {
            throw new UnauthorizedError();
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        req.user = decoded; 
        
        next();
    } catch (error) {
        return res.status(401).json({ code: 'UNAUTHORIZED', message: 'Token không hợp lệ hoặc đã hết hạn.' });
    }
};

const isAdmin = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        return res.status(403).json({ code: 'FORBIDDEN', message: 'Chỉ Admin mới có quyền thực hiện hành động này.' });
    }
};

module.exports = { verifyToken, isAdmin };
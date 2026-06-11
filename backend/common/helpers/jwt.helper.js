const jwt = require("jsonwebtoken");
const { JWT_SECRET, JWT_REFRESH_SECRET } = require( "../constant/app.constant.js");

const signAccessToken = (payload) => {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: "1h" })
}

const verifyAccessToken = (token, option) => {
    return jwt.verify(token, JWT_SECRET, option)
}

const signRefreshToken = (payload) => {
    return jwt.sign(payload, JWT_REFRESH_SECRET, { expiresIn: "7d" })
}

const verifyRefreshToken = (token) => {
    return jwt.verify(token, JWT_REFRESH_SECRET)
}

module.exports = { signAccessToken, signRefreshToken, verifyAccessToken, verifyRefreshToken, };
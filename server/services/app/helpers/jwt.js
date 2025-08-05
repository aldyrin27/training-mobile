const jwt = require('jsonwebtoken')
// const JWT_SECRET = process.env.JWT_SECRET

const signToken = (payload) => {
    return jwt.sign(payload, "wadidaw")
}

const verifyToken = (token) => {
    return jwt.verify(token, "wadidaw")
}

module.exports = {
    signToken, verifyToken
}
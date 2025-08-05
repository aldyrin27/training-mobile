const { verifyToken } = require("../helpers/jwt");
const { User } = require("../models")

async function authentication(req, res, next) {
    try {
        let payload = verifyToken(req.headers.access_token)
        let user = await User.findByPk(payload.id)
        if (!user) {
            throw { name: "Unaunthenticated" }
        }
        req.user = { id: user.id, email: user.email, role: user.role }
        next()
    } catch (error) {
        next(error)
    }
}

module.exports = authentication
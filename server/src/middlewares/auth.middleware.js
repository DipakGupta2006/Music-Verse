const jwt = require("jsonwebtoken")
const userModel = require("../models/user.model")

const verifyJWT = (async (req, res, next) => {

    const token = req.cookies.token

    if(!token) {
        return res.status(401).json({ message: "Unauthorized (Please Login)" })
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        const user = await userModel.findById(decoded.id)

        if(!user) {
            return res.status(401).json({ message: "Unauthorized (Please Login)" })
        }

        if(user.isBlocked) {
            return res.status(403).json({ message: "User is blocked" })
        }

        req.user = user
        next()

    }
    catch (error) {
        return res.status(401).json({ message: "Unauthorized (Please Login)" })
    }

})


const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {

        if (!req.user) {
            return res.status(401).json({ message: "Please login first" })
        }

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ message: "Access denied" })
        }

        next()
    }
}


module.exports = { verifyJWT, authorizeRoles }
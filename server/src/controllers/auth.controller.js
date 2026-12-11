const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcryptjs")

const registerUser = (async (req, res) => {

    const { name, email, password, confirmPassword } = req.body

    if (!name || !email || !password || !confirmPassword) {
        return res.status(400).json({ message: "All fields are required" })
    }

    if (password !== confirmPassword) {
        return res.status(400).json({ message: "Passwords do not match" })
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
        return res.status(400).json({ message: "Invalid email format" })
    }

    // other validation
    if (password.length < 6) {
        return res.status(400).json({ message: "Password must be at least 6 characters long" })
    }

    if (password.length > 64) {
        return res.status(400).json({ message: "Password must be less than 64 characters long" })
    }

    if (name.length < 3) {
        return res.status(400).json({ message: "Name must be at least 3 characters long" })
    }

    if (name.length > 50) {
        return res.status(400).json({ message: "Name must be less than 50 characters long" })
    }

    try {

        const isUserAlreadyExist = await userModel.findOne({
            $or: [ { email } ]
        })

        if (isUserAlreadyExist) {
            return res.status(400).json({ message: "User already exists" })
        }

        const hash = await bcrypt.hash(password, 10)

        const newUser = await userModel.create({
            name,
            email,
            password: hash
        })

        const token = jwt.sign(
            {
                id: newUser._id
            },
            process.env.JWT_SECRET
        )

        res.cookie("token", token)

        return res.status(201).json({
            message: "User registered successfully",
            user: { 
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                role: newUser.role
            }
        })
    }
    catch (error) {
        return res.status(500).json({ message: "Internal server error" })
    }

})



module.exports = { registerUser }
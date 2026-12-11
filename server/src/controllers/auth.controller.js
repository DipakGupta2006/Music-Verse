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

        const isUserAlreadyExist = await userModel.findOne({ email })

        if (isUserAlreadyExist) {
            return res.status(409).json({ message: "User already exists" })
        }

        const hash = await bcrypt.hash(password, 10)

        const newUser = await userModel.create({
            name: name.trim(),
            email: email.trim().toLowerCase(),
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


const loginUser = (async (req, res) => {

    const { email, password } = req.body

    if (!email || !password) {
        return res.status(400).json({ message: "All fields are required" })
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
        return res.status(400).json({ message: "Invalid email format" })
    }

    if (password.length < 6) {
        return res.status(400).json({ message: "Password must be at least 6 characters long" })
    }

    if (password.length > 64) {
        return res.status(400).json({ message: "Password must be less than 64 characters long" })
    }

    try{

        const user = await userModel.findOne({ email: email.trim().toLowerCase() }).select("+password")

        if(!user){
            return res.status(400).json({ message: "Invalid email or password" })
        }

        const isPasswordMatch = await bcrypt.compare(password, user.password)

        if(!isPasswordMatch){
            return res.status(400).json({ message: "Invalid email or password" })
        }

        const isUserBlocked = user.isBlocked

        if(isUserBlocked){
            return res.status(403).json({ message: "User is blocked" })
        }

        const token = jwt.sign(
            {
                id: user._id
            },
            process.env.JWT_SECRET
        )

        res.cookie("token", token)

        return res.status(200).json({
            message: "User logged in successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        })
        
    }
    catch (error) {
        return res.status(500).json({ message: "Internal server error" })
    }

})


const logoutUser = (async (req, res) => {

    try {
        res.clearCookie("token")
        res.status(200).json({ message: "Logged out successfully" })
    }
    catch (error) {
        return res.status(500).json({ message: "Internal server error" })
    }

})



const getMe = (async (req, res) => {
    try {
        const user = await userModel.findById(req.user.id)
        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }
        res.status(200).json({ user })
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" })
    }
})

module.exports = { registerUser, loginUser, logoutUser, getMe }
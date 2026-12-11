const mongoose = require("mongoose")


const userSchema = new mongoose.Schema({

    name: {
        type: String,
        trim: true,
        required: true,
        minlength: 3,
        maxlength: 50
    },

    email: {
        type: String,
        trim: true,
        unique: true,
        lowercase: true,
        required: true
    },

    password: {
        type: String,
        select: false,
        required: true,
        minlength: 6,
        maxlength: 64
    },

    role: {
        type: String,
        enum: ["user", "artist", "admin"],
        default: "user"
    },

    isBlocked: {
        type: Boolean,
        default: false
    },

    created_at: {
        type: Date,
        default: Date.now
    }

})


const userModel = mongoose.model("user", userSchema)


module.exports = userModel
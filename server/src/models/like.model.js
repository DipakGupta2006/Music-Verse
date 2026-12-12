const mongoose = require("mongoose")

const likeSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "user",
            required: true
        },

        song: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "song",
            required: true
        }
    },
    { timestamps: true }
)

// ek user ek song ko sirf ek baar like kar sakta hai
likeSchema.index({ user: 1, song: 1 }, { unique: true })

const likeModel = mongoose.model("like", likeSchema)

module.exports = likeModel
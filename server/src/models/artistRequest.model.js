const mongoose = require("mongoose")

const artistRequestSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "user",
            required: true
        },

        message: {
            type: String,
            required: true,
            trim: true
        },

        genre: {
            type: String
        },

        status: {
            type: String,
            enum: ["pending", "approved", "rejected"],
            default: "pending"
        },

        reviewedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "user"
        },

        reviewedAt: {
            type: Date
        }
    },
    { timestamps: true }
)


const artistRequestModel = mongoose.model("artistRequest", artistRequestSchema)


module.exports = artistRequestModel
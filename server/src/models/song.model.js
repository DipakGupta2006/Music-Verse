const mongoose = require("mongoose")


const songSchema = new mongoose.Schema(
    {

        title: {
            type: String,
            trim: true,
            required: true
        },

        artist: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "user",
            required: true
        },

        genre: {
            type: String,
            required: true,
            default: ""
        },

        audioUrl: {
            type: String,
            required: true
        },

        audioFileId: {
            type: String,
            required: true
        },

        coverUrl: {
            type: String,
            // required: true
            default: ""
        },

        coverFileId: {
            type: String,
            // required: true
            dedault: ""
        },

        playCount: {
            type: Number,
            default: 0
        },

        status: {
            type: String,
            enum: ["published", "draft", "removed"],
            default: "published"
        }

    },

    { timestamps: true }

)


const songModel = mongoose.model("song", songSchema)


module.exports = songModel
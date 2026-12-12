const likeModel = require("../models/like.model")
const songModel = require("../models/song.model")


const toggleLike = async (req, res) => {

    try {
        const songId = req.params.id

        const song = await songModel.findById(songId)

        if (!song || song.status !== "published") {
            return res.status(404).json({ message: "Song not found" })
        }

        const existingLike = await likeModel.findOne({
            user: req.user._id,
            song: songId
        })

        let isLiked

        if (existingLike) {
            await likeModel.deleteOne({ _id: existingLike._id })
            isLiked = false
        } else {
            await likeModel.create({
                user: req.user._id,
                song: songId
            })
            isLiked = true
        }

        const likesCount = await likeModel.countDocuments({ song: songId })

        return res.status(200).json({ message: "Like status updated", isLiked, likesCount })
    }
    catch (error) {
        console.error(error)

        if (error.name === "CastError") {
            return res.status(400).json({ message: "Invalid song id" })
        }
        if (error.code === 11000) {
            return res.status(409).json({ message: "Already liked" })
        }

        return res.status(500).json({ message: "Error updating like status" })
    }
}


const getLikedSongs = async (req, res) => {

    try {
        const likes = await likeModel
            .find({ user: req.user._id })
            .sort({ createdAt: -1 })
            .populate({
                path: "song",
                match: { status: "published" },
                populate: { path: "artist", select: "name" }
            })

        // delete ya removed songs hata do, aur sirf song bhejo
        const songs = likes
            .filter((like) => like.song)
            .map((like) => like.song)

        return res.status(200).json({ message: "Liked songs fetched successfully", songs })
    }
    catch (error) {
        console.error(error)
        return res.status(500).json({ message: "Error fetching liked songs" })
    }
}


module.exports = { toggleLike, getLikedSongs }
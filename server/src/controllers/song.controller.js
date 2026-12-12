const songModel = require("../models/song.model")
const likeModel = require("../models/like.model")
const userModel = require("../models/user.model")
const { uploadSong, uploadCover, deleteFile } = require("../services/storage.service")


const createSong = async (req, res) => {
    const { title, genre } = req.body

    if (!title || !title.trim() || !genre) {
        return res.status(400).json({ message: "Title and genre are required" })
    }

    if (!req.files || !req.files.audio) {
        return res.status(400).json({ message: "Audio file is required" })
    }

    const audioFile = req.files.audio[0]
    const coverFile = req.files.cover ? req.files.cover[0] : null

    let audioResult = null
    let coverResult = null

    try {
        audioResult = await uploadSong(audioFile.buffer, audioFile.originalname)

        if (coverFile) {
            coverResult = await uploadCover(coverFile.buffer, coverFile.originalname)
        }

        const song = await songModel.create({
            title: title.trim(),
            artist: req.user._id,
            genre: genre,
            audioUrl: audioResult.url,
            audioFileId: audioResult.fileId,
            coverUrl: coverResult ? coverResult.url : "",
            coverFileId: coverResult ? coverResult.fileId : ""
        })

        return res.status(201).json({ message: "Song created successfully", song })
    } catch (error) {
        console.error(error)

        if (audioResult && audioResult.fileId) {
            await deleteFile(audioResult.fileId)
        }
        if (coverResult && coverResult.fileId) {
            await deleteFile(coverResult.fileId)
        }

        return res.status(500).json({ message: "Error creating song" })
    }
}


const getAllSongs = (async (req, res) => {

    try{
        const songList = await songModel.find({ status : "published" }).sort({ createdAt: -1 }).populate('artist', 'name');

        return res.status(200).json({ message: "Songs fetched successfully", songs: songList })
    }
    catch (error) {
        console.error(error)
        return res.status(500).json({ message: "Internal server error" })
    }
    
})


module.exports = { createSong, getAllSongs }
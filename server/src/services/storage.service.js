const { ImageKit } = require("@imagekit/nodejs")

const imagekit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
})

const uploadSong = async (songBuffer, songFileName) => {
    const result = await imagekit.files.upload({
        file: songBuffer.toString("base64"),
        fileName: "MUSIC_VERSE_" + Date.now() + "_" + songFileName,
        folder: "MUSIC_VERSE/songs"
    })
    return result
}

const uploadCover = async (coverBuffer, coverFileName) => {
    const result = await imagekit.files.upload({
        file: coverBuffer.toString("base64"),
        fileName: "MUSIC_VERSE_" + Date.now() + "_" + coverFileName,
        folder: "MUSIC_VERSE/covers"
    })
    return result
}

const deleteFile = async (fileId) => {
    await imagekit.files.delete(fileId)
}

module.exports = { uploadSong, uploadCover, deleteFile }
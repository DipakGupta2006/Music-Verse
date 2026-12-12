const multer = require("multer")

const upload = multer({
    storage: multer.memoryStorage(),

    limits: {
        fileSize: 15 * 1024 * 1024 // 15 MB
    },

    fileFilter: (req, file, cb) => {
        if (file.fieldname === "audio") {
            const allowed = ["audio/mpeg", "audio/wav"]
            if (allowed.includes(file.mimetype)) {
                return cb(null, true)
            }
            return cb(new Error("Audio only mp3 or wav files are allowed"), false)
        }

        if (file.fieldname === "cover") {
            const allowed = ["image/jpeg", "image/png", "image/webp"]
            if (allowed.includes(file.mimetype)) {
                return cb(null, true)
            }
            return cb(new Error("Cover only jpg, png or webp files are allowed"), false)
        }

        // koi aur field aaya to reject
        return cb(new Error("Unexpected file field"), false)
    }
})

module.exports = upload




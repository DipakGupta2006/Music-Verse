const express = require("express")
const router = express.Router()
const authMiddleware = require("../middlewares/auth.middleware")
const songController = require("../controllers/song.controller")
const uploadMiddeware = require("../middlewares/upload.middleware") // multer


router.post(
    "/upload",
    authMiddleware.verifyJWT,
    authMiddleware.authorizeRoles("artist"),
    uploadMiddeware.fields([{ name: "audio", maxCount: 1 }, { name: "cover", maxCount: 1 }]),
    songController.createSong
)

router.get("/", authMiddleware.verifyJWT, songController.getAllSongs)

module.exports = router
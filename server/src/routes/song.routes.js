const express = require("express")
const router = express.Router()
const authMiddleware = require("../middlewares/auth.middleware")
const songController = require("../controllers/song.controller")
const uploadMiddeware = require("../middlewares/upload.middleware") // multer
const likeController = require("../controllers/like.controller")

router.post(
    "/upload",
    authMiddleware.verifyJWT,
    authMiddleware.authorizeRoles("artist"),
    uploadMiddeware.fields([{ name: "audio", maxCount: 1 }, { name: "cover", maxCount: 1 }]),
    songController.createSong
)

router.get("/", authMiddleware.verifyJWT, songController.getAllSongs)

router.post("/:id/like", authMiddleware.verifyJWT, likeController.toggleLike)
router.get("/liked", authMiddleware.verifyJWT, likeController.getLikedSongs)

module.exports = router
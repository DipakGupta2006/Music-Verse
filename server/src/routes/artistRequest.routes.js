const express = require("express")
const router = express.Router()
const authMiddleware = require("../middlewares/auth.middleware")
const artistRequestController = require("../controllers/artistRequest.controller")


router.post("/", authMiddleware.verifyJWT, artistRequestController.createArtistRequest)
router.get("/me", authMiddleware.verifyJWT, artistRequestController.getMyArtistRequest)

module.exports = router
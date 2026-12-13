const express = require("express")
const router = express.Router()
const authMiddleware = require("../middlewares/auth.middleware")
const artistRequestController = require("../controllers/artistRequest.controller")


router.post("/", authMiddleware.verifyJWT, artistRequestController.createArtistRequest)
router.get("/me", authMiddleware.verifyJWT, artistRequestController.getMyArtistRequest)

router.get("/", authMiddleware.verifyJWT, authMiddleware.authorizeRoles("admin"), artistRequestController.getAllRequests);

router.patch("/:requestId/approve", authMiddleware.verifyJWT, authMiddleware.authorizeRoles("admin"), artistRequestController.approveRequest);
router.patch("/:requestId/reject", authMiddleware.verifyJWT, authMiddleware.authorizeRoles("admin"), artistRequestController.rejectRequest);


module.exports = router
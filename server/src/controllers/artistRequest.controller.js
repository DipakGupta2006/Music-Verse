const artistRequestModel = require("../models/artistRequest.model")
const userModel = require("../models/user.model")

const createArtistRequest = (async (req, res) => {

    const { message, genre } = req.body

    if (!message.trim()) {
        return res.status(400).json({ message: "Message is required" })
    }

    if (req.user.role === "artist" || req.user.role === "admin") {
        return res.status(400).json({ message: "You are already an artist" })
    }

    const existingRequest = await artistRequestModel.findOne({ user: req.user._id, status: "pending" })

    if (existingRequest) {
        return res.status(400).json({ message: "You already have a pending request" })
    }

    try {
        const newRequest = await artistRequestModel.create({
            user: req.user._id,
            message,
            genre
        })

        return res.status(201).json({ message: "Request created successfully", request: newRequest })

    } catch (error) {
        return res.status(500).json({ message: "Error creating request", error })
    }

})


const getMyArtistRequest = async (req, res) => {
    try {
        const request = await artistRequestModel
            .findOne({ user: req.user._id })
            .sort({ createdAt: -1 });

        return res.status(200).json({ request });
    } catch (error) {
        return res.status(500).json({ message: "Server error" });
    }
};


const getAllRequests = async (req, res) => {
    try {
        const status = req.query.status || "pending";

        if (!["pending", "approved", "rejected"].includes(status)) {
            return res.status(400).json({ message: "Invalid status" });
        }

        const requests = await artistRequestModel
            .find({ status })
            .populate("user", "name email")
            .sort({ createdAt: -1 });

        return res.status(200).json({ requests });
    } catch (error) {
        return res.status(500).json({ message: "Server error" });
    }
};

const approveRequest = async (req, res) => {
    try {
        const { requestId } = req.params;
        const request = await artistRequestModel.findById(requestId);
        if (!request) {
            return res.status(404).json({ message: "Request not found" });
        }

        if (request.status !== "pending") {
            return res.status(409).json({ message: "Request already processed" });
        }

        await userModel.findByIdAndUpdate(request.user, { role: "artist" });

        request.status = "approved";
        request.reviewedBy = req.user._id;
        request.reviewedAt = new Date();
        await request.save();

        return res.status(200).json({ message: "Request approved", request });
    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({ message: "Invalid request id" });
        }
        console.log(error)
        return res.status(500).json({ message: "Server error" });
    }
};

const rejectRequest = (async (req, res) => {
    try {
        const { requestId } = req.params
        const request = await artistRequestModel.findById(requestId)

        if (!request) {
            return res.status(404).json({ message: "Request not found" });
        }

        if (request.status !== "pending") {
            return res.status(409).json({ message: "Request already processed" });
        }
        request.status = "rejected";
        request.reviewedBy = req.user._id;
        request.reviewedAt = new Date();
        await request.save();

        return res.status(200).json({ message: "Request rejected", request });
    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({ message: "Invalid request id" });
        }
        console.log(error)
        return res.status(500).json({ message: "Server error" });
    }

})


module.exports = { createArtistRequest, getMyArtistRequest, getAllRequests, approveRequest, rejectRequest }

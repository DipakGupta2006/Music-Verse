const artistRequestModel = require("../models/artistRequest.model")


const createArtistRequest = (async (req, res) => {

    const { message, genre } = req.body

    if(!message.trim()) {
        return res.status(400).json({ message: "Message is required" })
    }

    if(req.user.role === "artist" || req.user.role === "admin") {
        return res.status(400).json({ message: "You are already an artist" })
    }

    const existingRequest = await artistRequestModel.findOne({ user: req.user._id, status: "pending" })

    if(existingRequest) {
        return res.status(400).json({ message: "You already have a pending request" })
    }

    try{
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


module.exports = { createArtistRequest, getMyArtistRequest }
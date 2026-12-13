const express = require("express")
const cors = require("cors")
const cookieParser = require("cookie-parser")
const app = express()


app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))


app.use(express.json())
app.use(cookieParser())

const authRoutes = require("../src/routes/auth.routes")

const songRoutes = require("../src/routes/song.routes")

const artistRequestRoutes = require("../src/routes/artistRequest.routes")

app.use("/api/auth", authRoutes)

app.use("/api/songs", songRoutes)


app.use("/api/artist-requests", artistRequestRoutes)




module.exports = app
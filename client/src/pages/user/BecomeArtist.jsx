
import React, { useState, useEffect } from 'react'
import AppNavbar from '../../components/AppNavbar'
import api from '../../api/axiosInstance'
import { useNavigate } from 'react-router-dom'

const BecomeArtist = () => {

    const navigate = useNavigate()

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    const [message, setMessage] = useState("")
    const [genre, setGenre] = useState("")
    const [request, setRequest] = useState(null)

    // Response message state
    const [responseMessage, setResponseMessage] = useState("")

    const handleMessage = (e) => {
        setMessage(e.target.value)
    }

    const handleGenre = (e) => {
        setGenre(e.target.value)
    }

    // Submit Artist Request
    const handleSubmit = async (e) => {

        e.preventDefault()

        const data = {
            message: message,
            genre: genre
        }

        try {
            const response = await api.post("/artist-requests", data)

            console.log(response.data)

            setResponseMessage(response.data.message)

        }
        catch (error) {

            console.log(error.response?.data)

            setResponseMessage(
                error.response?.data?.message || "Something went wrong"
            )

        }
    }

 // Get Logged-in User
    useEffect(() => {

        const getUser = async () => {

            try {
                const response = await api.get("/auth/me")

                // Only normal users can see this page
                if (response.data.user.role !== "user") {
                    navigate("/home", { replace: true })
                    return
                }

                setUser(response.data.user)

                const requestResponse = await api.get("/artist-requests/me")
                setRequest(requestResponse.data.request)
            }
            catch (error) {

                if (error.response?.status === 401) {
                    navigate("/login", { replace: true })
                }
                else {
                    console.log(error.response?.data)
                }
            }
            finally {
                setLoading(false)
            }
        }

        getUser()

    }, [navigate])


    if (loading) {
        return <h2>Loading...</h2>
    }

    if (!user) {
        return null
    }

    return (
        <div>

            <AppNavbar user={user} />

            <h1>Welcome, {user.name}</h1>

            <p>Email: {user.email}</p>
            <p>Role: {user.role}</p>

            <h2>Become Artist</h2>


{request?.status === "pending" ? (
    <p>Your request is pending</p>
) : (
     <form onSubmit={handleSubmit}>

                <p>Message</p>

                <textarea
                    id="message"
                    name="message"
                    rows="5"
                    cols="40"
                    required
                    placeholder="Write your message here..."
                    value={message}
                    onChange={handleMessage}
                />

                <br />
                <br />

                <p>Genre</p>

                <input
                    type="text"
                    name="genre"
                    value={genre}
                    onChange={handleGenre}
                />

                <br />
                <br />

                <button type="submit">
                    Submit
                </button>

            </form>
)}

           

            {/* Display Backend Response */}

            {responseMessage && (
                <p>{responseMessage}</p>
            )}

        </div>
    )
}

export default BecomeArtist


import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../api/axiosInstance'

const Home = () => {

    const navigate = useNavigate()

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [logoutLoading, setLogoutLoading] = useState(false)

    useEffect(() => {

        const getUser = async () => {

            try {

                const response = await api.get("/auth/me")

                setUser(response.data.user)

            }
            catch (error) {

                if (error.response?.status === 401) {
                    navigate("/login")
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

    }, [])

    const handleSubmit = async (e) => {

        e.preventDefault()

        try {

            setLogoutLoading(true)

            const response = await api.post("/auth/logout")

            console.log(response.data.message)

            setUser(null)

            navigate("/login")

        }
        catch (error) {

            console.log(error.response?.data)

        }
        finally {
            setLogoutLoading(false)
        }

    }

    if (loading) {
        return <h2>Loading...</h2>
    }

    if (!user) {
        return null
    }

    return (
        <div>

            <h1>Welcome, {user.name}</h1>

            <p>Email: {user.email}</p>

            <form onSubmit={handleSubmit}>

                <button type="submit" disabled={logoutLoading}>
                    {logoutLoading ? "Logging out..." : "Logout"}
                </button>

            </form>

        </div>
    )
}

export default Home

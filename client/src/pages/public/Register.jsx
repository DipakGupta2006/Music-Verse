
import React, { useState, useEffect } from 'react'
import PublicNavbar from '../../components/PublicNavbar'
import api from '../../api/axiosInstance'
import { useNavigate } from 'react-router-dom'



const Register = () => {

  const navigate = useNavigate()

  const [message, setMessage] = useState("")
  const [messageType, setMessageType] = useState("")

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  const [loading, setLoading] = useState(false)


  const [checkingAuth, setCheckingAuth] = useState(true)

  useEffect(() => {

    const checkUser = async () => {

        try {

            const response = await api.get("/auth/me")

            if (response.data.user) {
                navigate("/home", { replace: true })
            }

        }
        catch (error) {

            if (error.response?.status !== 401) {
                console.log(error.response?.data)
            }

        }
        finally {
            setCheckingAuth(false)
        }

    }

    checkUser()

}, [navigate])

  const handleSubmit = async (e) => {

    e.preventDefault()

    setMessage("")
    setMessageType("")

    if (password !== confirmPassword) {
      setMessage("Passwords do not match!")
      setMessageType("error")
      return
    }

    const data = {
      name,
      email,
      password,
      confirmPassword
    }

    try {

      setLoading(true)

      const response = await api.post("/auth/register", data)

      setMessage(response.data.message || "Registration successful!")
      setMessageType("success")

      setName("")
      setEmail("")
      setPassword("")
      setConfirmPassword("")

      navigate("/login")

    }
    catch (error) {

      setMessage(
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Something went wrong. Please try again."
      )

      setMessageType("error")

    }
    finally {
      setLoading(false)
    }

  }

  if (checkingAuth) {
    return <h2>Loading...</h2>
}
  return (
    <div>

      <PublicNavbar />

      <div className="register-container">

        <h2>Create Account</h2>

        <form onSubmit={handleSubmit}>

          <div>
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </button>

        </form>


        {message && (
          <div
            className={`message ${messageType}`}
            role="alert"
          >
            {message}
          </div>
        )}

      </div>

    </div>
  )
}

export default Register

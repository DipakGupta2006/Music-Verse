
import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import PublicNavbar from '../../components/PublicNavbar'
import api from '../../api/axiosInstance'

const Login = () => {

  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')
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

    setMessage('')
    setMessageType('')

    const data = {
      email,
      password
    }

    try {

      setLoading(true)

      const response = await api.post("/auth/login", data)

      setMessage(response.data.message || "Login successful!")
      setMessageType('success')

      setTimeout(() => {
        navigate('/home')
      }, 1500)

    }
    catch (error) {

      setMessage(
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Something went wrong. Please try again."
      )

      setMessageType('error')

      console.log(error.response?.data)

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

      <div className="login-container">

        <h2>Login</h2>

        <form onSubmit={handleSubmit}>

          <div>
            <label htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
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
              name="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        {/* Success and Error Message */}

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

export default Login

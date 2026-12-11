import React from 'react'
import { Link } from 'react-router-dom'

const PublicNavbar = () => {
  return (
    <div>
      <Link to="/" >Landing</Link>
      <Link to="/login">login</Link>
      <Link to="/register">register</Link>
    </div>
  )
}

export default PublicNavbar

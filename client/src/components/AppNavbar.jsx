import React from 'react'
import { Link } from 'react-router-dom'

const PublicNavbar = () => {
  return (
    <div>
      <Link to="/home" >Home</Link>
      <br />
      <Link to="/liked" >Like</Link>
      
    </div>
  )
}

export default PublicNavbar

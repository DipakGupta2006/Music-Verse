import React, {useState, useEffect} from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axiosInstance'
import { useNavigate } from 'react-router-dom';


const AppNavbar = ({ user }) => {
  const navigate = useNavigate();

  const handleSubmit = (async (e) => {
     e.preventDefault();

     try{
      const response = await api.post("/auth/logout")
      console.log(response)
      console.log(response.data)
      navigate("/login")
     }
     catch (error) {
            console.log(error.response?.data);
        }

    
  }) 
  
  return (
    <div>
      <Link to="/home">Music Verse</Link>
      <br />
{user?.name}
      <br />
      <Link to="/home" >Home</Link>
      <br />
      <Link to="/liked" >Like</Link>
      <br />
      <input type="text" placeholder="Search songs..." />
      <br /><br />
      
      
      <br /><br />



      <form onSubmit={handleSubmit}>
        <button type='submit'>Logout</button>
      </form>

     {user?.role === "user" ? (
    <button><Link to="/become-artist" >/become-artist</Link></button>
) : "Studio"}
    </div>
  )
}

export default AppNavbar

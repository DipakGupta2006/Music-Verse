import React, { useState, useEffect } from 'react'
import {Routes, Route} from "react-router-dom"
import Landing from "./pages/public/Landing" 
import Login from "./pages/public/Login" 
import Register from "./pages/public/Register" 
import Home from './pages/user/Home'
import Liked from './pages/user/Liked'
import BecomeArtist from './pages/user/BecomeArtist'


const App = () => {

  const [user, setUser] = useState("")

  return (
    <div>

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
        <Route path="/liked" element={<Liked />} />
        <Route path="//become-artist" element={<BecomeArtist />} />
        
      </Routes>
      
    </div>
  )
}

export default App

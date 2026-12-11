import React, { useState, useEffect } from 'react'
import {Routes, Route} from "react-router-dom"
import Landing from "./pages/public/Landing" 
import Login from "./pages/public/Login" 
import Register from "./pages/public/Register" 
import Home from './pages/user/Home'


const App = () => {

  const [user, setUser] = useState("")

  return (
    <div>

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
        
      </Routes>
      
    </div>
  )
}

export default App

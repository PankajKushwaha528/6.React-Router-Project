import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Contect from './pages/Contect'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import {Routes,Route} from 'react-router-dom'
const App = () => { 
  const [isLoggedin,setIsLoggedin] = useState(false)
  return (
    <div>
      <Navbar isLoggedin={isLoggedin} setIsLoggedin={setIsLoggedin}/>

      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/contect" element={<Contect/>}/>
        <Route path="/login" element={<Login setIsLoggedin={setIsLoggedin}/>}/>
        <Route path="/signup" element={<Signup setIsLoggedin={setIsLoggedin}/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
      </Routes>
    </div>
  )
}

export default App
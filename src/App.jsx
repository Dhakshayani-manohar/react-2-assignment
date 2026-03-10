import React from 'react'
import Home from './pages/Home'
import About from './pages/About'
import User from './pages/User'
import {Routes,Route} from 'react-router-dom'
import Navbar from './components/Navbar'
import Userdetails from './pages/Userdetails'

function App() {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route  path ='/' element ={<Home/>}/>
        <Route  path ='/about' element={<About/>}/>
        <Route  path ='/user' element={<User/>}/>
        <Route  path ='/user/:id' element={<Userdetails/>}/>
      </Routes>
    </div>
  )
}

export default App

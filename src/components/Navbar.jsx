import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div>
      <div className='bg-teal-300 flex items-center justify-between p-6'>
        <h1 className='ms-6 font-bold'>L-O-G-O</h1>

        <div className='flex gap-4 me-6 font-semibold'>
           <Link to="/">Home</Link>
           <Link to="/about">About</Link>
           <Link to="/user">User</Link>  
        </div>
      </div>
    </div>
  )
}

export default Navbar

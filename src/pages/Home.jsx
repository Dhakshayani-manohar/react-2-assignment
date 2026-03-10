import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
    return (
        <div className='bg-gray-200 flex items-center justify-center min-h-[calc(100vh-76px)]'>
            <div className='bg-white shadow-lg p-10 rounded-lg w-96'>
                <h1 className='text-4xl text-center mb-3 font-bold '>WELCOME USER</h1>

                <p className='text-gray-800 mt-3 mb-6 p-4 font-semibold text-center'>We’re happy to have you here.
                    Explore the features and discover what you can do.
                    Manage your activities easily and efficiently.
                    Enjoy using the app and have a great experience!</p>
                <Link to="/about">
                    <button className='bg-teal-200 text-teal-900 font-bold p-4 rounded-md block mx-auto cursor-pointer hover:bg-teal-400'>Enter Your Details</button>
                </Link>
            </div>
        </div>
    )
}

export default Home

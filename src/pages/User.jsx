import React from 'react'
import axios from 'axios'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

function User() {
  const [user, setUser] = useState([]);

  let url = "http://localhost:5001/users";

  useEffect(() => {
    axios.get(url)
      .then(res => setUser(res.data));
  }, []);

  return (
    <div className='min-h-[calc(100vh-76px)] p-8 bg-gray-200'>
      <h2 className='text-3xl text-center font-bold mt-4 mb-6'>Users List</h2>
      <div className="max-w-3xl mx-auto space-y-4">
        {user.map(users => (

          <div key={users.id}  >
            <div className='bg-white p-4 rounded-lg shadow-md flex justify-between items-center'>
              <p className='text-xl font-semibold '>{users.firstname} <span className='text-xl font-semibold '>{users.lastname}</span></p>


              <Link to={`/user/${users.id}`}>
                <button className='bg-blue-400 text-blue-200 rounded-md px-4 py-1 hover:bg-blue-700 cursor-pointer mx-auto '>
                  View Details
                </button>
              </Link>
            </div>
          </div>
    

        ))}
      </div>
      </div>
      )
}

      export default User

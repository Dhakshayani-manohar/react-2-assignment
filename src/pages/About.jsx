import React  from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios';
import {  useState } from 'react'

function About() {
  const [firstname,setFirstname]=useState("");
  const [lastname,setLastname]=useState("");
  const [email,setEmail]=useState("");
  
  let url ="http://localhost:5001/users";

  const handleSubmit = (e) =>{
    e.preventDefault();

    if(!firstname.trim() || !lastname.trim() || !email.trim()) {
      alert("enter your details");
      return;
     }

    const Profile = {
      id:Date.now(),
      firstname ,
      lastname,
      email
    };

    axios.post(url,Profile)

    .then(()=>{
     
     
      alert("User added");
      setFirstname("");
      setLastname("");
      setEmail("");
     

    }). catch(err =>{
          console.log(err);
    })
  }

 return (
    <div className='bg-gray-200 flex items-center justify-center min-h-[calc(100vh-76px)]'>
      <div className='bg-white shadow-lg p-10 rounded-lg w-120'>
        <h1 className='text-3xl text-center font-bold mb-3 '>Enter The Details</h1>
        <div>
          <form  onSubmit={handleSubmit} className='space-y-5 mt-5 mb-3' >
            <input  className='border w-full p-3 rounded-lg  focus:outline-none focus:ring-2 focus:ring-blue-400 mt-1'value={firstname} onChange={(e)=>setFirstname(e.target.value)} type="text" placeholder="FirstName"required/>
            <input className='border w-full p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400'value={lastname} onChange={(e)=>setLastname(e.target.value)}  type="text" placeholder="LastName"required/>
            <input  className='border w-full p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400'value={email} onChange={(e)=>setEmail(e.target.value)} type="email" placeholder="Email id"required/>
            <div className='flex justify-center'>
            <button className='bg-green-200 text-green-700 rounded-lg px-4 mt-2 py-2 cursor-pointer hover:bg-green-800 hover:text-white'>Submit</button></div>
            <div className='flex justify-between'>
              <Link to ="/">
              <button className='bg-teal-200 text-teal-700 rounded-lg px-4 mt-2 py-2 cursor-pointer hover:bg-teal-800 hover:text-white'>Home page</button></Link>
              <Link to="/user">
              <button className='bg-blue-200 text-blue-700 rounded-lg px-4 mt-2 py-2 cursor-pointer hover:bg-blue-800 hover:text-white'>To View Details</button></Link>

            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default About

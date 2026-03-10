import React from 'react'
import axios from 'axios';
import { useEffect, useState } from 'react'
import { useParams, useNavigate ,Link } from 'react-router-dom'

function Userdetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [user, setUser] = useState({});

    const url = "http://localhost:5001/users";


    useEffect(() => {
        axios
            .get(`${url}/${id}`)
            .then(res => setUser(res.data))
            .catch((err) => {
                console.log(err);
            });
    }, [id]);

    const editUser = () => {

        const newFirstName = prompt("Enter First Name", user.firstname);
        const newLastName = prompt("Enter Last Name", user.lastname);
        const newEmail = prompt("Enter Email", user.email);

        if (newFirstName && newLastName && newEmail) {

            axios.put(`${url}/${id}`, {
                firstname: newFirstName,
                lastname: newLastName,
                email: newEmail
            })
                .then(() => {
                    alert("User updated successfully");
                    setUser({
                        firstname: newFirstName,
                        lastname: newLastName,
                        email: newEmail
                    });

                });

        }
    };
    const deleteUser = () => {
        axios.delete(`${url}/${id}`)
            .then(() => {
                alert("User deleted");


                navigate("/users");
            });
    }
    return (

        <div className="p-10 flex items-center justify-center flex-col">
           <div>
            <h2 className="text-3xl font-bold mb-4 text-center mt-5">User Details</h2></div>

            <div className="bg-white shadow p-6 rounded w-80 ">

                <p><strong>First Name:</strong> {user.firstname}</p>
                <p><strong>Last Name:</strong> {user.lastname}</p>
                <p><strong>Email:</strong> {user.email}</p>

                <div className="mt-5 flex gap-6">

                    <button
                        onClick={editUser}
                        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700 cursor-pointer ">
                        Edit
                    </button>

                    <button
                        onClick={deleteUser}
                        className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-700 cursor-pointer ">
                        Delete
                    </button>
                    <Link to ="/">
                                  <button className='bg-teal-200 text-teal-700 rounded px-4  py-2 cursor-pointer hover:bg-teal-800 hover:text-white'>Home page</button></Link>
                                  <Link to="/user"></Link>

                </div>

            </div>

        </div>






    );
}

export default Userdetails

import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from 'axios';
import { useNavigate } from "react-router-dom";

function Login({ setUserProfile }) {    
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        axios.post("http://localhost:3001/api/users/login", { email, password })
        .then(result => {
            console.log(result);

            if (result.data.message === "Success") {
                // Save the JWT token to localStorage


                // Set the user profile state (name and email)
                setUserProfile({
                    name: result.data.user.name,
                    email: result.data.user.email,
                    booking: result.data.user.booking || null
                });

                // Navigate to the home page after successful login
                navigate("/home");
            }else if (result.data.message === "admin") {
                setUserProfile({
                    name: result.data.user.name,
                    email: result.data.user.email,
                    booking: result.data.user.booking || null
                });
                navigate("/admin")
            } else {
                navigate("/signup");
                alert("You are not registered to this service");
            }
        })
        .catch(err => console.log(err));
    };

    return (
        <div className="flex justify-center items-center bg-gray-200 min-h-screen">
            <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
                <h2 className="text-2xl font-bold text-center mb-6">Login</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label htmlFor="email" className="block text-gray-700 font-bold mb-2">
                            Email
                        </label>
                        <input
                            type="text"
                            placeholder="Enter Email"
                            autoComplete="off"
                            name="email"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="password" className="block text-gray-700 font-bold mb-2">
                            Password
                        </label>
                        <input
                            type="password"
                            placeholder="Enter Password"
                            name="password"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition-colors"
                    >
                        Login
                    </button>
                </form>
                <p className="mt-4 text-center">Don't have an account?</p>
                <Link
                    to="/signup"
                    className="block w-full bg-gray-100 text-center py-2 mt-2 rounded-md border border-gray-300 hover:bg-gray-200 transition-colors"
                >
                    Sign Up
                </Link>
            </div>
        </div>
    );
}

export default Login;

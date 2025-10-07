import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    axios.post("http://localhost:8080/signup", { name, email, password })
      .then((res) => {
        alert(res.data.message);
        localStorage.setItem("allUsers", JSON.stringify(res.data.allUsers));
        if (res.data.message !== "Fill Data...!") {
        setName("");
        setEmail("");
        setPassword("");
        }
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
      <div className="bg-gray-800 text-white w-full max-w-md p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-semibold mb-6 text-center">Register</h2>

        <input
          type="text"
          value={name}
          placeholder="Enter Name..."
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 mb-4 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
        />

        <input
          type="text"
          value={email}
          placeholder="Enter Email..."
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 mb-4 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
        />

        <input
          type="password"
          value={password}
          placeholder="Enter Password..."
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 mb-6 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
        />

        <button
          onClick={handleSubmit}
          className="w-full py-3 bg-orange-500 hover:bg-orange-600 rounded-lg text-white font-semibold transition-transform transform hover:scale-[1.02]"
        >
          Submit
        </button>

        <div className="mt-6 text-center">
          <p  className="text-orange-400 hover:text-orange-300 transition"> 
            Go to <Link to="/login"> <u>Log-in</u> </Link> page </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;

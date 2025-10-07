import axios from "axios";
import React, { useState } from "react";
import { Link } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    axios
      .post("http://localhost:8080/login", { email, password })
      .then((res) => {
        alert(res.data.message);

        if (res.data.message === "checking...") {
          const allUsers = JSON.parse(localStorage.getItem("allUsers")) ;
          const userEmail = res.data.email;
          const userPassword = res.data.password;

          const userFound = allUsers.filter(
            (e) => userEmail === e.email && userPassword === e.password
          );

          if (userFound.length === 0) {
            alert("Invalid credentials!");
          } else {
            alert("User logged in!");
          }
        }
      })
      .catch((err) => console.log(err));

    setEmail("");
    setPassword("");  
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
      <div className="bg-gray-800 text-white w-full max-w-md p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-semibold mb-6 text-center">Login</h2>

        <input
          type="text"
          value={email}
          placeholder="Enter Email..."
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 mb-4 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"/>

        <input
          type="password"
          value={password}
          placeholder="Enter Password..."
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 mb-6 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"/>

        <button
          onClick={handleLogin}
          className="w-full py-3 bg-orange-500 hover:bg-orange-600 rounded-lg text-white font-semibold transition-transform transform hover:scale-[1.02]">
          Login
        </button>

        <div className="mt-6 text-center">
          <p className="text-orange-400 hover:text-orange-300 transition">
            Go to <Link to="/"> <u>SING-UP</u> </Link> page </p>
          
        </div>
      </div>
    </div>
  );
};

export default Login;

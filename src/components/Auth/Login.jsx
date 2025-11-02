import React, { useState } from "react";
import { Link } from "react-router-dom";

const Login = ({ onLogin }) => {
  // Form fields ke liye state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Form submit hone par
  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic validation
    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }
    // Login logic (localStorage se check karenge)
    const user = JSON.parse(localStorage.getItem("zomatoUser"));
    if (!user || user.email !== email || user.password !== password) {
      setError("Invalid email or password");
      return;
    }
    setError("");
    alert("Login successful! Welcome back, " + user.name + "!");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-pink-50">
      <form
        className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md"
        onSubmit={handleSubmit}
      >
        <h2 className="text-2xl font-bold text-pink-600 mb-6 text-center">
          Login
        </h2>
        {error && <p className="text-red-500 text-center mb-4">{error}</p>}
        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 p-3 border rounded focus:outline-pink-400"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full mb-6 p-3 border rounded focus:outline-pink-400"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          type="submit"
          className="w-full bg-pink-600 text-white py-3 rounded font-semibold hover:bg-pink-700 transition"
        >
          Login
        </button>
        <p className="mt-4 text-gray-700 text-center">
          New user?{" "}
          <Link to="/signup" className="text-pink-600 underline">
            Signup
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;

import React, { useState } from "react";
import { Link } from "react-router-dom";

const Signup = ({ onSignup }) => {
  // Form fields ke liye state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Form submit hone par
  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic validation
    if (!name || !email || !password) {
      setError("Please fill all fields");
      return;
    }

    // Ab jo bhi information hai use ham local storage mein save kar sakte hain

    const userInfo = { name, email, password };

    localStorage.setItem("userInfo", JSON.stringify(userInfo));

    // ab hame error clear kar dena chahiye
    setError("");

    // ab signup succefully none par ham success message dikhayange
    alert("Signup successful! You can now log in.");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-pink-50">
      <form
        className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md"
        onSubmit={handleSubmit}
      >
        <h2 className="text-2xl font-bold text-pink-600 mb-6 text-center">
          Signup
        </h2>
        {error && <p className="text-red-500 text-center mb-4">{error}</p>}
        <input
          type="text"
          placeholder="Name"
          className="w-full mb-4 p-3 border rounded focus:outline-pink-400"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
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
          Signup
        </button>

        <p className="mt-4 text-gray-700 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-pink-600 underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Signup;

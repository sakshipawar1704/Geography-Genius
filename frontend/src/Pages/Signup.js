import React, { useState } from "react";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import "./Signup.css";

const Signup = () => {
  const [signupInfo, setSignupInfo] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [passwordVisible, setPasswordVisible] = useState(false);

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  const handleChange = (e) => {
    setSignupInfo({ ...signupInfo, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
  
    console.log("Signup Info:", signupInfo); // Debugging line
  
    try {
      const response = await fetch("http://localhost:7171/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(signupInfo),
      });
  
      const result = await response.json();
      console.log("Signup Response:", result);
  
      if (response.ok) {
        alert("Signup successful! Please log in.");
      } else {
        alert(result.message || "Signup failed. Please try again.");
      }
    } catch (err) {
      console.error("Signup Error:", err);
      alert("Error connecting to the server. Please try again later.");
    }
  };
  

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h1 className="signup-title">Join Geography Genius!</h1>
        <p className="signup-subtitle">
          Discover the world while you learn and play!
        </p>

        <form className="signup-form" onSubmit={handleSignup}>
          <div className="input-group">
            <FaUser className="input-icon" />
            <input
              type="text"
              name="username"
              placeholder="Username"
              className="signup-input"
              required
              value={signupInfo.username}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <FaEnvelope className="input-icon" />
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="signup-input"
              required
              value={signupInfo.email}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <FaLock className="input-icon" />
            <input
              type={passwordVisible ? "text" : "password"}
              name="password"
              placeholder="Password"
              className="signup-input"
              required
              value={signupInfo.password}
              onChange={handleChange}
            />
            <span className="password-toggle" onClick={togglePasswordVisibility}>
              {passwordVisible ? "Hide" : "Show"}
            </span>
          </div>

          <button type="submit" className="signup-button">
            Sign Up
          </button>
        </form>

        <p className="login-link">
          Already have an account? <a href="/login">Log In</a>
        </p>
      </div>
      <div className="signup-background"></div>
    </div>
  );
};

export default Signup;

import React, { useState } from "react";
import { FaEnvelope } from "react-icons/fa";
import "./ForgotPassword.css";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const response = await fetch("http://localhost:7171/auth/forgotPassword", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const result = await response.json();

      if (result.success) {
        setMessage("✅Reset link sent! Check your email.");
      } else {
        setError(result.message || "⚠️Failed to send reset link.");
      }
    } catch (err) {
      setError("⚠️Server error. Try again later.");
    }
  };

  return (
    <div className="forgot-password-wrapper">

    <div className="forgot-password-container">
      <div className="forgot-password-card">
        <h1>🔑Forgot Password?</h1>
        <p>Enter your email to receive a password reset link.</p>

        {message && <p className="success-message">{message}</p>}
        {error && <p className="error-message">{error}</p>}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <FaEnvelope className="input-icon" />
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <button type="submit" className="submit-button">
            Send Reset Link
          </button>
        </form>

        <p>
          Remembered your password? <a href="/Login">Login</a>
        </p>
      </div>
    </div>
    </div>
  );
};

export default ForgotPassword;
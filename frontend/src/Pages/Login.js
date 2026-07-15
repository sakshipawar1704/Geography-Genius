/*import React, { useState } from "react";
import { FaEnvelope, FaLock } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import "./Login.css";

const Login = () => {
  const [loginInfo, setLoginInfo] = useState({
    email: "",
    password: "",
  });

  const [passwordVisible, setPasswordVisible] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  const handleChange = (e) => {
    setLoginInfo({ ...loginInfo, [e.target.name]: e.target.value });
  };
 const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:7171/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginInfo),
      });

      const result = await response.json();
      console.log(result);  // ✅ Check response in browser console

     
    if (result.success) {
      setError("");
      // Store the JWT token, username, and coins in localStorage
      if (result.jwtToken) {
        localStorage.setItem("token", result.jwtToken);
        console.log("Token saved:", result.jwtToken); // Debugging
      } else {
        console.error("Token not received from backend");
      }
      localStorage.setItem("user", JSON.stringify({ name: result.username, coins: result.coins || 0 }));
      console.log("Stored user:", localStorage.getItem("user"));
       // Assuming the response includes the 'coins' field
      navigate('/HomePage'); // Redirect to home page
    } else {
      setError(result.message || "Login failed. Please try again.");
      setTimeout(() => {
        setError("");
      }, 5000);
    }
  } catch (err) {
      setError("Error connecting to the server. Please try again later.");
      setTimeout(() => {
        setError("");
      }, 5000);
    }
  };

  function onLoginFailure() {
    const inputs = document.querySelectorAll('.input-group input');
    inputs.forEach(input => {
      if (input) { // Check if input exists
        input.classList.add('shake');
        setTimeout(() => input.classList.remove('shake'), 500);
      }
    });

    const loginButton = document.querySelector('.login-button');
    if (loginButton) { // Check if button exists
      loginButton.classList.add('shake');
      setTimeout(() => loginButton.classList.remove('shake'), 500);
    }
  }

  setTimeout(onLoginFailure, 2000);

  return (
    <div className="login-container">
      <div className="form-container">
        <div className="login-card">
          <h1 className="login-title">Welcome Back!</h1>
          <p className="login-subtitle">
            Login to continue exploring Geography Genius.
          </p>

          {error && <p className="error-message">{error}</p>}

          <form className="login-form" onSubmit={handleLogin}>
            <div className="input-group">
              <FaEnvelope className="input-icon" />
              <input
                type="email"
                name="email"
                placeholder="Email"
                className="login-input"
                required
                value={loginInfo.email}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <FaLock className="input-icon" />
              <input
                type={passwordVisible ? "text" : "password"}
                name="password"
                placeholder="Password"
                className="login-input"
                required
                value={loginInfo.password}
                onChange={handleChange}
              />
              <span className="password-toggle" onClick={togglePasswordVisibility}>
                {passwordVisible ? "Hide" : "Show"}
              </span>
            </div>

            <button type="submit" className="login-button">
              Log In
            </button>
          </form>      
          <p className="signup-link">
            Don’t have an account? <a href="/signup">Sign Up</a>
          </p>
        </div>
        <div className="login-background"></div>
      </div>
    </div>
  );
};

export default Login;
*/

import React, { useState } from "react";
import { FaEnvelope, FaLock } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import "./Login.css";

const Login = () => {
  const [loginInfo, setLoginInfo] = useState({
    email: "",
    password: "",
  });

  const [passwordVisible, setPasswordVisible] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  const handleChange = (e) => {
    setLoginInfo({ ...loginInfo, [e.target.name]: e.target.value });
  };
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
        const response = await fetch("http://localhost:7171/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(loginInfo),
        });

        const result = await response.json();
        console.log("Login Response:", result);  // ✅ Debugging: Log entire response

        if (result.success) {
            setError("");

            // ✅ Ensure `userId` exists before storing it
            if (result.userId) {
                localStorage.setItem("userId", result.userId);
                console.log("Stored user ID:", localStorage.getItem("userId"));
            } else {
                console.error("User ID not received from backend");
            }

            localStorage.setItem("token", result.jwtToken);
            localStorage.setItem("user", JSON.stringify({ name: result.username, coins: result.coins || 0 }));

            navigate('/HomePage');
        } else {
            setError(result.message || "Login failed. Please try again.");
            setTimeout(() => setError(""), 5000);
        }
    } catch (err) {
        setError("Error connecting to the server. Please try again later.");
        setTimeout(() => setError(""), 5000);
    }
};

  

  function onLoginFailure() {
    const inputs = document.querySelectorAll('.input-group input');
    inputs.forEach(input => {
      if (input) { // Check if input exists
        input.classList.add('shake');
        setTimeout(() => input.classList.remove('shake'), 500);
      }
    });

    const loginButton = document.querySelector('.login-button');
    if (loginButton) { // Check if button exists
      loginButton.classList.add('shake');
      setTimeout(() => loginButton.classList.remove('shake'), 500);
    }
  }

  setTimeout(onLoginFailure, 2000);

  return (
    <div className="login-container">
      <div className="form-container">
        <div className="login-card">
          <h1 className="login-title">Welcome Back!</h1>
          <p className="login-subtitle">
            Login to continue exploring Geography Genius.
          </p>

          {error && <p className="error-message">{error}</p>}

          <form className="login-form" onSubmit={handleLogin}>
            <div className="input-group">
              <FaEnvelope className="input-icon" />
              <input
                type="email"
                name="email"
                placeholder="Email"
                className="login-input"
                required
                value={loginInfo.email}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <FaLock className="input-icon" />
              <input
                type={passwordVisible ? "text" : "password"}
                name="password"
                placeholder="Password"
                className="login-input"
                required
                value={loginInfo.password}
                onChange={handleChange}
              />
              <span className="password-toggle" onClick={togglePasswordVisibility}>
                {passwordVisible ? "Hide" : "Show"}
              </span>
            </div>

            <button type="submit" className="login-button">
              Log In
            </button>
          </form>   
          <p className="forgot-password">
        <a href="/ForgotPassword">Forgot Password?</a>
        </p>

          <p>  Don't have an account? <a href="/Signup">Sign Up</a>
          </p>
        </div>
        <div className="login-background"></div>
      </div>
    </div>
  );
};

export default Login;
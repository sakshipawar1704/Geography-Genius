import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./HomePage.css";


const Homepage = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [avatar, setAvatar] = useState("/images/profile.gif"); // Default avatar

  useEffect(() => {
    const updateUserDetails = () => {
      const storedUser = localStorage.getItem("username");
      const storedUserId = localStorage.getItem("userId");
      setUsername(storedUser || "");
  
      if (storedUserId) {
        const savedAvatar = localStorage.getItem(`avatar_${storedUserId}`);
        setAvatar(savedAvatar || "/images/profile.gif");
      } else {
        setAvatar("/images/profile.gif");
      }
    };
  
    updateUserDetails();
  
    // Listen to storage changes in the same tab
    const handleStorageChange = () => {
      updateUserDetails();
    };
  
    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("focus", handleStorageChange); // Runs when tab is focused
  
    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("focus", handleStorageChange);
    };
  }, [username]);  // <- Added username as a dependency
  


  return (
    <div className="home-container">
      <div className="welcome-section">
        <img
          src={avatar || "/images/profile.gif"}
          alt="Profile"
          className="profile-pic"
          onClick={() => navigate("/Avatar")} // ✅ FIXED PATH TO LOWERCASE "/avatar"
        />
        <span className="welcome-text">Welcome {username}!</span>
      </div>


      <div className="hero-banner">
        <h1 className="hero-title">Geography Genius</h1>
      </div>


      <div className="cards-container">
        <div className="card" onClick={() => navigate("/Profile")}>
          <div className="card-icon">👤</div>
          <h2 className="card-title">Profile</h2>
          <p className="card-description">Legends of Geography</p>
        </div>


        <div className="card" onClick={() => navigate("/Instructions")}>
          <div className="card-icon">📊</div>
          <h2 className="card-title">Levels</h2>
          <p className="card-description">Challenge yourself with various levels.</p>
        </div>


        <div className="card" onClick={() => navigate("/IndiaMap")}>
          <div className="card-icon">🗺️</div>
          <h2 className="card-title">Explore</h2>
          <p className="card-description">Let's explore India's Beauty</p>
        </div>


        <div className="card" onClick={() => navigate("/About")}>
          <div className="card-icon">ℹ️</div>
          <h2 className="card-title">About</h2>
          <p className="card-description">Learn more about Geography Genius.</p>
        </div>
      </div>
    </div>
  );
};


export default Homepage;

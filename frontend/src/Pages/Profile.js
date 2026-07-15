import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Profile.css";


const Profile = () => {
  const [user, setUser] = useState(null);
  const [avatar, setAvatar] = useState("/images/profile.gif"); // Default avatar
  const navigate = useNavigate();
 
  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          navigate("/Login");
          return;
        }


        const response = await fetch("http://localhost:7171/user/profile", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });


        const result = await response.json();
        if (!response.ok) {
          console.error("Profile fetch error:", result.message);
          localStorage.removeItem("token");
          navigate("/Login");
          return;
        }


        setUser(result.user);
        localStorage.setItem("userId", result.user._id);
        localStorage.setItem("username", result.user.username);


        // ✅ Fetch stored avatar
        const savedAvatar = localStorage.getItem(`avatar_${result.user._id}`);
        if (savedAvatar) {
          setAvatar(savedAvatar);
        }
      } catch (error) {
        console.error("Error fetching user profile:", error);
      }
    };


    fetchUserProfile();
  }, [navigate]);


  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("username");
    localStorage.removeItem("currentAvatar");
    window.dispatchEvent(new Event("storage"));
    navigate("/login");
  };


  if (!user) {
    return <p>Loading...</p>;
  }


  return (
    <div className="profile-container">
      <div className="profile-card">
        {/* ✅ Display User's Avatar */}
        <div className="avatar-container">
          <img src={avatar} alt="User Avatar" className="user-avatar" />
        </div>


        <h1>Welcome, {user.username}!</h1>
        <p className="sub-text">Here's your progress in Geography Genius</p>


        <div className="coins-section">
          <h2>Total Coins: {user.totalCoins}</h2>
          <div className="coins-breakdown">
            <p className="easy-mode">Easy: {user.coinsBreakdown.easy}</p>
            <p className="medium-mode">Medium: {user.coinsBreakdown.medium}</p>
            <p className="hard-mode">Hard: {user.coinsBreakdown.hard}</p>
          </div>
        </div>
        <button className="logout-button" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
};


export default Profile;
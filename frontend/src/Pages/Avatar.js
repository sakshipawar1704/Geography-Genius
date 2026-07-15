import React, { useState, useEffect } from "react";
import "./Avatar.css"; // Add CSS for styling


const Avatar = ({ onSelectAvatar, selectedAvatar }) => {
  const [avatars, setAvatars] = useState([]);
  const [avatar, setAvatar] = useState("");


  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (userId) {
      const savedAvatar = localStorage.getItem(`avatar_${userId}`);
      if (savedAvatar) {
        setAvatar(savedAvatar); // ✅ Load user's saved avatar
      }
    }
    generateAvatars();
  }, []);


  const generateAvatars = () => {
    const newAvatars = Array.from({ length: 4 }, () => {
      return `https://api.dicebear.com/7.x/adventurer/svg?seed=${Math.random()}&skinColor=ffdbb4&top=turban,shortHair&accessories=roundGlasses&facialHair=beardMedium`;
    });


    setAvatars(newAvatars);
  };


  const handleAvatarSelect = (selectedAvatar) => {
    setAvatar(selectedAvatar); // ✅ Update state immediately


    const userId = localStorage.getItem("userId");
    if (userId) {
      localStorage.setItem(`avatar_${userId}`, selectedAvatar);
      window.dispatchEvent(new Event("storage")); // ✅ Notify other components
    }


    if (onSelectAvatar) {
      onSelectAvatar(selectedAvatar);
    }
  };


  return (
    <div className="avatar-selection-container">


      {/* ✅ Show the user's current avatar */}
      {avatar && (
        <div className="current-avatar">
          <h3>Current Avatar</h3>
          <img src={avatar} alt="Current Avatar" className="selected-avatar" />
        </div>
      )}


      <h2>Select Your Avatar</h2>
      <div className="avatar-list">
        {avatars.map((avatarOption, index) => (
          <img
            key={index}
            src={avatarOption}
            alt={`Avatar ${index + 1}`}
            className={`avatar-item ${avatar === avatarOption ? "selected" : ""}`}
            onClick={() => handleAvatarSelect(avatarOption)}
          />
        ))}
      </div>


      <button onClick={generateAvatars} className="generate-button">
        Generate New Avatars
      </button>
    </div>
  );
};


export default Avatar;

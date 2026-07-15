import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate for navigation
import './LevelPage.css';
const LevelPage = () => {
  const navigate = useNavigate(); // Hook for navigation

  // Function to navigate back to the HomePage
  const handleHomeClick = () => {
    navigate('/HomePage'); 
  };

  // State to track the selected level
  const [selectedLevel, setSelectedLevel] = useState(null);
  // State to control the visibility of the popup
  const [showPopup, setShowPopup] = useState(false);

  // Show the popup after a delay of 300ms
  useEffect(() => {
    setTimeout(() => setShowPopup(true), 300);
  }, []);

  // Array containing level details (id, name, and image path)
  const levels = [
    { id: 'easy', name: 'Easy', image: process.env.PUBLIC_URL + '/images/easy.png' },
    { id: 'medium', name: 'Medium', image: process.env.PUBLIC_URL + '/images/medium.png' },
    { id: 'hard', name: 'Hard', image: process.env.PUBLIC_URL + '/images/hard.png' },
  ];

  // Function to handle level selection
  const handleLevelClick = (level) => {
    setSelectedLevel(level); // Set the selected level state
  };

  // Function to navigate to the selected level
  const handleOkClick = () => {
    if (selectedLevel) {
      navigate(`/Countdown`, { state: { level: selectedLevel.id } }); // Navigate to countdown first
    } else {
      alert('Please select a level!');
    }
  };

  // Inline styles for the background image of the level page
  const levelPageStyle = {
    backgroundImage: `url(${process.env.PUBLIC_URL + '/images/bg-gg.jpg'})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    height: '800px',
    width: '100vw',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  };

  return (
    <div style={levelPageStyle}>
      {/* Home icon to navigate back to the HomePage */}
      <div className="home-icon" onClick={handleHomeClick}>
      🏠 
      </div>

      {/* Display level selection popup if showPopup is true */}
      {showPopup && (
        <div className="level-selection-container custom-position">
          <div className="level-selection">
            <h1>Choose a Level</h1>

            {/* Display available levels */}
            <div className="levels">
              {levels.map((level) => (
                <div
                  key={level.id}
                  className={`level ${selectedLevel?.id === level.id ? 'selected' : ''}`}
                  onClick={() => handleLevelClick(level)}
                >
                  <img src={level.image} alt={`${level.name} Level`} />
                  <p>{level.name}</p>
                </div>
              ))}
            </div>

            {/* OK button to confirm level selection */}
            <img 
              src={process.env.PUBLIC_URL + '/images/play.png'} 
              alt="Start Button" 
              className="start-button" 
              onClick={handleOkClick} 
            />          
            </div>
        </div>
      )}
    </div>
  );
};

export default LevelPage;

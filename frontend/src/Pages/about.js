import React from 'react';
import './About.css';
import { useNavigate } from 'react-router-dom'; // For navigation

function About() {
  const navigate = useNavigate();

  const handleHomeClick = () => {
    navigate('/HomePage'); // Navigate to the homepage
  };

 

  return (
    
    <section className="about-section">
      
      {/* Home Icon */}
      <div className="home-icon" onClick={handleHomeClick}>
        🏠 {/* Replace with an image or icon if needed */}
      </div>
      <h1 className="top-heading">GEOGRAPHY GENIUS</h1>
      <div className="about-content">
        <h1>About Us</h1>
        <p>
          Welcome to Geography Genius! Our mission is to make learning about
          geography fun and interactive. Explore countries, capitals, landmarks,
          and more through exciting quizzes and games. Whether you're a beginner
          or a geography expert, there's something for everyone!
        </p>
        <h2>Our Story</h2>
        <p>
          Geography Genius was created by a team of passionate individuals who
          wanted to bring a new, engaging approach to geography education. We
          believe that learning should be enjoyable and accessible, which is why
          we've designed a variety of interactive features to make geography
          come to life!
        </p>
      </div>
    </section>
  );
}

export default About;

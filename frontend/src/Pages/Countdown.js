import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import "./Countdown.css";

const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState(3);
  const [showQuote, setShowQuote] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { level } = location.state || { level: 'easy' }; // Get level from navigation state

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else {
      setShowQuote(true);
      setTimeout(() => {
        navigate(`/${level}`); // Navigate to selected level after countdown
      }, 3000);
    }
  }, [timeLeft, navigate, level]);

  return (
    <div className="countdown">
      {!showQuote ? (
        <h2 className="countdown-text">{timeLeft}</h2>
      ) : (
        <h2 className="quote-text">"The journey of a thousand miles begins with one step."</h2>
      )}
    </div>
  );
};

export default Countdown;

import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./hard.css";

const Hard = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [quizOver, setQuizOver] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [correctAnswer, setCorrectAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [timer, setTimer] = useState(7);
  const [quizData, setQuizData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [hints, setHints] = useState([]);
  const [currentHintIndex, setCurrentHintIndex] = useState(0);
  const [showHint, setShowHint] = useState(false);

  const [coins, setCoins] = useState({ easy: 0, medium: 0, hard: 0, total: 0 });

  const navigate = useNavigate();
  useEffect(() => {
    axios
      .get("http://localhost:7171/api/hard-question")
      .then((response) => {
        const shuffledData = response.data.sort(() => Math.random() - 0.5); // Shuffle the questions
        setQuizData(shuffledData);        
        setLoading(false); 
      })
      .catch((error) => {
        console.error("Error fetching quiz data:", error);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const fetchUserCoins = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          console.error("No token found");
          return;
        }

        const response = await axios.get("http://localhost:7171/user/profile", {
          headers: { Authorization: `Bearer ${token} `},
        });

        if (response.data?.user?.coinsBreakdown) {
          setCoins({
            ...response.data.user.coinsBreakdown,
            total: response.data.user.totalCoins || 0,
          });
        } else {
          console.error("Coins data missing in response");
        }
      } catch (error) {
        console.error("Error fetching coins:", error);
      }
    };

    fetchUserCoins();
  }, []);

 
  const submitQuiz = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        console.error("No token found");
        setMessage("Authentication error.");
        return;
      }
  
      const response = await axios.post(
        "http://localhost:7171/api/submit-quiz",
        { score, difficulty: "hard" },
        { headers: { Authorization: `Bearer ${token}` } }
      );
  
      console.log("Quiz submitted successfully:", response.data);
  

      // ✅ Update user coins after submission
      setCoins((prevCoins) => ({
        ...prevCoins,
        hard: prevCoins.hard + response.data.coinsEarned,
        total: prevCoins.total + response.data.coinsEarned,
      }));
    } catch (error) {
      console.error("Error submitting quiz:", error.response?.data || error);
      setMessage("Failed to submit quiz.");
    }
  }, [score]);

  const nextQuestion = useCallback(() => {
    if (currentQuestion + 1 < quizData.length) {
      setCurrentQuestion((prev) => prev + 1);
      setTimer(7);
      setIsAnswered(false);
      setSelectedAnswer(null);
      setCorrectAnswer(null);
      setShowHint(false);
      setCurrentHintIndex(0);
    } else {
      setQuizOver(true);
      submitQuiz();
    }
  }, [currentQuestion, quizData.length, submitQuiz]);

  useEffect(() => {
    if (quizOver || isAnswered) return;
    if (timer === 0) {
      nextQuestion();
      return;
    }

    const timerInterval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timerInterval);
  }, [timer, quizOver, isAnswered]);

  useEffect(() => {
    if (quizData.length > 0) {
      setHints(quizData[currentQuestion]?.hints || []);
      setCurrentHintIndex(0);
      setShowHint(false);
    }
  }, [currentQuestion, quizData]);

  const checkAnswer = (selected) => {
    setSelectedAnswer(selected);
    setIsAnswered(true);
    const correct = quizData[currentQuestion]?.correct;

    if (correct === selected) {
      setScore((prev) => prev + 1);
    }
    setCorrectAnswer(correct);
    setTimeout(() => nextQuestion(), 1000);
  };

  const restartQuiz = () => {
    setScore(0);
    setCurrentQuestion(0);
    setQuizOver(false);
    setSelectedAnswer(null);
    setCorrectAnswer(null);
    setIsAnswered(false);
    setTimer(7);
    setShowHint(false);
    setCurrentHintIndex(0);
  };

  const showNextHint = () => {
    if (currentHintIndex < hints.length) {
      setShowHint(true);
      setCurrentHintIndex((prev) => prev + 1);
    }
  };
  const quitQuiz = async () => {
    setQuizOver(true);
    await submitQuiz(); // Ensure coins update before quitting
  };

  if (loading) return <div className="loading-spinner">Loading...</div>;
  if (quizData.length === 0) return <h2>No questions available</h2>;
  return (
    <div className="hard-quiz">
     {!quizOver && (
    <div className="hard-header">
      {/* Timer on the left */}
      <div className={`hard-timer-container ${timer <= 5 ? "shake" : ""}`}>
        <img src="/images/timer.png" alt="Timer" className="hard-timer-image" />
        <h3 className="hard-timer-text">{timer} sec</h3>
      </div>

      {/* Score on the right */}
      <h3 className="hard-score-display-top">🎯Your Score: {score} / {quizData.length}</h3>
    </div>
  )}

      <div className="hard-container">
        {quizOver ? (
          <div className="hard-score-container">
              {/* ✅ Encouraging message based on score */}
              {score < 3 ? (
                    <h2>🌟Great Effort! Keep Practicing!💪</h2>
                  ) : (
                    <h2>You're Doing Awesome! 🚀</h2>
                  )}            
            <h3>Your Score: {score}/{quizData.length}</h3>
            <div className="hard-coin-section">
            <img src="/images/coin.png" alt="Coins" className="hard-coin-icon" />
            <p className="hard-coins-earned">+{score * 20} Coins</p>

            
          </div>           
          <div className="total-coins">
            <h4>💰Total Coins: {coins.total || 0}</h4>
          </div>

           <h4>Easy: {coins.easy} | Medium: {coins.medium} | Hard: {coins.hard}</h4>
            <div className="hard-button-group">
              <img
                src="/images/restart.png"
                alt="Restart Quiz"
                className="restart-icon"
                onClick={restartQuiz} 
              />    

                {/* Back to Level Page Image */}
              <img
                src="/images/back-hard.png"  // Replace with the actual image path
                alt="Back to Levels"
                className="back-icon"
                onClick={() => navigate("/LevelPage")}  // Adjust the path as per your routing
              />  
            </div>
          </div>     
        ) : (
          <div className="hard-quiz-container">
            <h3 className="hard-question-text">
              {quizData[currentQuestion]?.question || "Question not available"}
            </h3>            
            <div className="hard-options-container">
              {quizData[currentQuestion]?.options?.map((option, index) => (
                <button
                  key={index}
                  className={`hard-option-button ${
                    isAnswered
                      ? index === correctAnswer
                        ? "correct"
                        : index === selectedAnswer
                        ? "incorrect"
                        : "disabled-option"
                      : ""
                  }`}
                  onClick={() => checkAnswer(index)}
                  disabled={isAnswered}
                >
                  {option}
                </button>            
              ))}
            </div>

            {/* Hints Section */}
              <div className="hard-hint-container">
                <img
                  src="/images/hint.png"
                  alt="Hint Icon"
                  className="hint-icon"
                  onClick={showNextHint}
                  style={{ cursor: currentHintIndex < hints.length ? "pointer" : "not-allowed", opacity: currentHintIndex < hints.length ? 1 : 0.5 }}
                />
                {showHint && (
                  <div className="hard-hint-display">
                    <p className="hard-hint-text">{hints[currentHintIndex - 1]}</p>
                  </div>
                )}
              </div>

            <div className="hard-button-container">
            {currentQuestion + 1 < quizData.length && (
                <div className="hard-button-container">
                  <button className="hard-quit-button hard-button" onClick={quitQuiz}>
                    Quit
                  </button>
                  <button 
                    className="hard-next-button hard-button" 
                    onClick={() => {
                      if (isAnswered) {
                        nextQuestion();
                      }
                    }} 
                    disabled={!isAnswered} 
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Hard;
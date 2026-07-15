import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Easy.css";

const Easy = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [quizOver, setQuizOver] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [correctAnswer, setCorrectAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [timer, setTimer] = useState(15);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [displayedHints, setDisplayedHints] = useState([]);
  const [quizData, setQuizData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const [coins, setCoins] = useState({ easy: 0, medium: 0, hard: 0, total: 0 });

  useEffect(() => {
    axios
      .get("http://localhost:7171/api/easy-question")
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
        if (!token)
          {
            console.error("No token found");
            return;
          } 

        const response = await axios.get("http://localhost:7171/user/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (response.data?.user?.coinsBreakdown) {
          setCoins({
            ...response.data.user.coinsBreakdown,
            total: response.data.user.totalCoins || 0,
          });
                  setHintsUsed(response.data.user.hintsUsed || 0); // ✅ Fetch total hints used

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
        { score, difficulty: "easy" },
        { headers: { Authorization: `Bearer ${token}` } }
      );
  
      console.log("Quiz submitted successfully:", response.data);
  

      // ✅ Update user coins after submission
      setCoins((prevCoins) => ({
        ...prevCoins,
        easy: prevCoins.easy + response.data.coinsEarned,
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
      setTimer(15);
      setIsAnswered(false);
      setSelectedAnswer(null);
      setCorrectAnswer(null);
      setDisplayedHints([]); // ✅ Reset displayed hints when moving to next question
    } else {
      setQuizOver(true);
      submitQuiz();
    }
  }, [currentQuestion, quizData.length, submitQuiz]);
  

  useEffect(() => {
    if (quizOver || isAnswered) return;
  
    if (timer === 0) {
      setIsAnswered(true);
      setTimeout(() => nextQuestion(), 1000);
      return;
    }
  
    const timerInterval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);
  
    return () => clearInterval(timerInterval);
  }, [timer, quizOver, isAnswered]);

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
    setTimer(15);
    setHintsUsed(0);
    setDisplayedHints([]);
  };

  const quitQuiz = () => {
    setQuizOver(true);
  };


  if (loading) return <div className="loading-spinner">Loading...</div>;
  if (quizData.length === 0) return <h2>No questions available</h2>;

  // ✅ Function to Show Hints (First 3 Free, Then Deduct 50 Coins Per Hint)
  const showHint = () => {
    const hints = quizData[currentQuestion]?.hints || [];
  
    if (hintsUsed < 3 && hintsUsed < hints.length) {
      setDisplayedHints([{ text: hints[hintsUsed], number: hintsUsed + 1 }]); // ✅ Update hint number correctly
      setHintsUsed((prev) => prev + 1);
    } else {
      alert("Only 3 hints can be used");
    }
  };
  
  
  return (
    <div className="easy-container">
      {!quizOver && (
        <>
          <div className={`timer-container ${timer <= 5 ? "shake" : ""}`}>
            <img src="/images/timer.png" alt="Timer" className="timer-image" />
            <h3 className="timer-text">{timer} sec</h3>
          </div>
        </>
      )}

      <div className="quiz-content">
        {quizOver ? (
          <div>
        {/* ✅ Encouraging message based on score */}
        {score < 3 ? (
            <h2>🌟 Great Effort! Keep Practicing! 💪</h2>
          ) : (
            <b><h2 className="champion">⚡Champion Moves! Let's try hard</h2></b>
          )} 
            <div className="coin-section">
            <img src="/images/coin.png" alt="Coins" className="coin-icon" />
            <p className="coins-earned">+{score * 5} Coins</p>
          </div>

          <div className="total-coins">
            <h4>💰Total Coins: {coins.total || 0}</h4>
            <p>Easy: {coins.easy} | Medium: {coins.medium} | Hard: {coins.hard}</p>
          </div>
           {/* Progress Bar */}
            <div className="progress-bar-container">
              <div className="progress-bar" style={{ width: `${((currentQuestion + 1) / quizData.length) * 100}%` }}></div>
            </div>
            {message && <p className="message">{message}</p>}
            <div className="easy-button-group">
            <img  
              src="/images/restart-easy.png"
              alt="Restart Quiz"
              className="easy-restart-button"
              onClick={restartQuiz} 
            />
              <button onClick={() => navigate("/LevelPage")} className="easy-back-button">LevelsPage
           
            </button>
          </div>
          </div>
        ) : (
          <div className="quiz-container">
            <h1>{quizData[currentQuestion]?.question || "Question not available"}</h1>
            {/* QUIZ QUESTION DISPLAY */}
            <div className="options-container">
              {quizData[currentQuestion]?.options?.map((option, index) => (
                <button
                  key={index}
                  onClick={() => checkAnswer(index)}
                  className={`option-button ${
                    isAnswered
                      ? index === correctAnswer
                        ? "correct"
                        : index === selectedAnswer
                        ? "incorrect"
                        : "hidden-option"
                      : ""
                  }`}
                  disabled={isAnswered}
                >
                  {option}
                </button>
              ))}
            </div>

          </div>
        )}
        {/* Show buttons only if the quiz is NOT over */}
{!quizOver && (
  <div className="hints-and-nav-container">
    <div className="hints-container">
      <button onClick={showHint} className="easy-hint-button">
        💡 Show Hint
      </button>
      {displayedHints.map((hint) => (
        <p key={hint.number} className="hint-text">
          <span className="hint-label">Hint {hint.number}:</span> {hint.text}
        </p>
      ))}
    </div>

    {currentQuestion + 1 < quizData.length && (
      <div className="quiz-nav-buttons">
        <button className="easy-quit-button" onClick={quitQuiz}>
          Quit
        </button>
        <button className="easy-next-button" onClick={nextQuestion} disabled={!isAnswered}>
          Next
        </button>
      </div>
    )}
  </div>
)}

      </div>

      <div className="easy-score-container">
  <h3>💰Total Coins: {coins.total || 0}</h3>        
  <h3> 🎯Your Score: {score}/{quizData.length}</h3>
      </div>
    </div>
  );
};

export default Easy;
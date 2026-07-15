import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import "./medium.css";

const Medium = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [quizOver, setQuizOver] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [correctAnswer, setCorrectAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [timer, setTimer] = useState(10);
  const [quizData, setQuizData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [hintsUsed, setHintsUsed] = useState(0);

  const navigate = useNavigate();

  const [coins, setCoins] = useState({ easy: 0, medium: 0, hard: 0, total: 0 });

  useEffect(() => {
    axios
      .get("http://localhost:7171/api/medium-question")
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
          headers: {Authorization: `Bearer ${token}` },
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
        { score, difficulty: "medium" },
        { headers: { Authorization: `Bearer ${token}` } }
      );
  
      console.log("Quiz submitted successfully:", response.data);
  

      // ✅ Update user coins after submission
      setCoins((prevCoins) => ({
        ...prevCoins,
        medium: prevCoins.medium + response.data.coinsEarned,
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
      setTimer(10);
      setIsAnswered(false);
      setSelectedAnswer(null);
      setCorrectAnswer(null);
      setHintsUsed(0);
    } else {
      setQuizOver(true);
      submitQuiz();
    }
  }, [currentQuestion, quizData.length, submitQuiz]);

  const showHint = () => {
    if (hintsUsed < quizData[currentQuestion]?.hints?.length) {
      setHintsUsed((prev) => prev + 1);
    }
  };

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
  
  const quitQuiz=async()=>{
    await submitQuiz(); 
    setQuizOver(true);
  }
  const checkAnswer = (selected) => {
    setSelectedAnswer(selected);
    setIsAnswered(true);
    const correct = quizData[currentQuestion]?.correct;

    if (correct === selected) {
      setScore((prev) => prev + 1);
    }
    setCorrectAnswer(correct);
    setTimeout(() => nextQuestion(), 2000);
  };

  const restartQuiz = () => {
    setScore(0);
    setCurrentQuestion(0);
    setQuizOver(false);
    setSelectedAnswer(null);
    setCorrectAnswer(null);
    setIsAnswered(false);
    setTimer(10);
  };

  if (loading) return <div className="loading-spinner">Loading...</div>;
  if (quizData.length === 0) return <h2>No questions available</h2>;

  return (
    <div className="medium-container">
      {!quizOver&&(
         <div className="medium-header">
    <div className={`medium-timer-container ${timer <= 5 ? "shake" : ""}`}>
      <img src="/images/timer.png" alt="Timer" className="medium-timer-image" />
      <h3 className="medium-timer-text">{timer} sec</h3>
    </div>
    <div className="medium-score-container top-right">
        <h3 className="medium-score-text">🎯Your Score: {score} / {quizData.length}</h3>
      </div>
      </div>
      )}
    
      {!quizOver && (
        <motion.div className="medium-quiz-content" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="medium-quiz-container">
            <h2>{quizData[currentQuestion]?.question}</h2>
            <motion.div className="medium-options-container" initial={{ y: 10 }} animate={{ y: 0 }}>
              {quizData[currentQuestion]?.options?.map((option, index) => (
                <motion.button
                  key={index}
                  onClick={() => checkAnswer(index)}
                  className={`medium-option-button ${
                    isAnswered
                      ? index === correctAnswer
                        ? "medium-correct" // Green for correct answer
                        : index === selectedAnswer
                        ? "medium-incorrect" // Red for incorrect answer
                        : "medium-disabled" // Faded & disabled for others
                      : ""
                  }`}
                  whileTap={{ scale: 0.9 }}
                  disabled={isAnswered} // Disable all after one selection
                >
                  {option}
                </motion.button>
              ))}
            </motion.div>

            {/* Hints Section with Image Button */}
            <div className="medium-hints-container">
              <motion.img 
                src="/images/hints-medium.png" 
                alt="Hint Icon" 
                className="medium-hint-image"
                whileHover={{ scale: 1.1 }} 
                onClick={showHint} 
              />
              {hintsUsed > 0 && (
                <p className="medium-hint-text">{quizData[currentQuestion]?.hints?.[hintsUsed - 1]}</p>
              )}
            </div>

            {/* Hide Next and Quit button on last question */}
            {currentQuestion + 1 < quizData.length && (
              <div className="medium-button-container">
                <button className="medium-next-button" onClick={nextQuestion} disabled={!isAnswered}>Next</button>
                <button className="medium-quit-button" onClick={() => quitQuiz(true)}>Quit</button>
              </div>
            )}
          </div>
        </motion.div>
      )}

      {/* Quiz Over Section */}
        {/* Quiz Over Section */}
{quizOver && (
  <div className="medium-quiz-completed">
    {score < 3 ? (
      <h2>🌟 Great Effort! Keep Practicing! 💪</h2>
    ) : (
      <h2>You're Doing Awesome! 🚀</h2>
    )}
    <h2 className="medium-score-last">Your Score: {score}/{quizData.length}</h2>

    {/* Show Earned Coins */}
    <div className="medium-coin-section">
            <img src="/images/coin.png" alt="Coins" className="medium-coin-icon" />
            <p className="medium-coins-earned">+{score * 10} Coins</p>
    </div>   
     <h3>💰Total Coins: {coins.total || 0}</h3>


    {/* Show Updated User Coin Balance */}
    <h4>🔹 Easy: {coins.easy} | Medium: {coins.medium} | Hard: {coins.hard}</h4>

    {/* Display any message (like submission success/failure) */}
    {message && <p className="message">{message}</p>}

    {/* Restart Quiz Button */}
    <motion.img 
            src="/images/restart-medium.png" 
            alt="Restart" 
            className="medium-restart-button" 
            whileHover={{ scale: 1.1 }} 
            onClick={() => window.location.reload()} 
          />

          <motion.img 
            src="/images/back-medium.png" 
            alt="Back to Level Page" 
            className="medium-back-button" 
            whileHover={{ scale: 1.1 }} 
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate("/LevelPage")}
          />
  </div>
)}
    </div>
  );
};

export default Medium;
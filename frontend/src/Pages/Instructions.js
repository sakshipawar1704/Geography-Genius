import { useNavigate } from "react-router-dom";
import { FaPlay, FaArrowLeft } from "react-icons/fa";
import { motion } from "framer-motion";
import "./Instructions.css";

export default function Instructions() {
  const navigate = useNavigate();
 
 
  return (
    <div className="instructions-container">
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="instructions-card"
      >
        <h1 className="instructions-title">🧭 Navigator's Handbook</h1>
        <ul className="instructions-list">
          <li>🗺️ You will be asked a series of Indian geography-related questions.</li>
          <li>✅ Select the correct answer from the given options.</li>
          <li>🏆 Each correct answer earns you points.</li>
          <li>⏳ You have a limited time to answer each question.</li>
          <li>🥇 Try to get the highest score and climb the leaderboard!</li>
        </ul>
        <div className="instructions-button-group">
        <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate("/HomePage")} 
            className="instructions-back-button"
          >
            <FaArrowLeft className="instructions-icon" /> Back to Home🏠
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate("/LevelPage")} 
            className="instructions-start-button"
          >
            <FaPlay className="instructions-icon" /> Start Quiz🚀
          </motion.button>
          
        </div>
      </motion.div>
    </div>
  );
}

const express = require("express");
const authMiddleware = require("../Middlewares/authMiddleware");
const User = require("../Models/User");
const router = express.Router();

// Function to update user coins
const updateUserCoins = async (userId, difficulty, coinsEarned) => {
  try {
    await User.findByIdAndUpdate(
      userId, // Update only this specific user
      {
        $inc: { 
          totalCoins: coinsEarned, 
          [`coinsBreakdown.${difficulty}`]: coinsEarned 
        }
      },
      { new: true } // Return updated document
    );
  } catch (error) {
    console.error("Error updating coins:", error);
  }
};

// API to process quiz submission
router.post("/submit-quiz", authMiddleware, async (req, res) => {
  try {
    const { score, difficulty } = req.body; // Expecting score & difficulty from frontend
    const userId = req.user._id; // Extract user ID from JWT token

    console.log(`User ${userId} completed a ${difficulty} quiz with score: ${score}`);

    if (typeof score !== "number" || score < 0) {
        return res.status(400).json({ message: "Invalid score value" });
      }

    const coinRewards = { easy: 5, medium: 10, hard: 20 };
    const coinsPerQuestion = coinRewards[difficulty];

    if (!coinsPerQuestion) {
        return res.status(400).json({ message: "Invalid difficulty level" });
      }
  
    const coinsEarned = score * coinsPerQuestion;

    if (coinsEarned > 0) {
        await updateUserCoins(userId, difficulty, coinsEarned);
      }

    res.json({ message: "Quiz submitted successfully", coinsEarned });
  } catch (error) {
    console.error("Error processing quiz:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

router.get("/test", (req, res) => {
    res.json({ message: "Quiz route is working!" });
  });

module.exports = router;

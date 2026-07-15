const express = require("express");
const authMiddleware = require("../Middlewares/authMiddleware"); // Check the folder name!
const User = require("../Models/User");

const router = express.Router();

router.get("/profile", authMiddleware, async (req, res) => {
  try {
    if (!req.user || !req.user._id) {
      return res.status(401).json({ message: "Unauthorized: Invalid token data" });
    }

    const user = await User.findById(req.user._id).select("-password"); // Exclude password

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ success: true, user });
  } catch (error) {
    console.error("❌ Error fetching profile:", error);
    res.status(500).json({ message: "Server Error" });
  }
});


module.exports = router;
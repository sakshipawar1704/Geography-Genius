const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../Models/User");

// Signup
const signup = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "User already exists. Please login" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ username, email, password: hashedPassword });
    await newUser.save();

    res.status(201).json({ message: "Signup successful", success: true });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(403).json({ message: "Invalid email or password" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(403).json({ message: "Invalid email or password" });
    }

    const jwtToken = jwt.sign(
      { _id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    );

    res.status(200).json({
      message: "Login successful",
      success: true,
      jwtToken,
      username: user.username,
      email,
      userId: user._id,  // Ensure this field is present
    });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};


const forgotPassword = async (req, res) => {
  const { email } = req.body;
  try {
    console.log("📩 Received forgot password request for:", email);
    const user = await userModel.findOne({ email });
    if (!user) {
      console.log("❌ User not found!");
      return res.status(404).json({ success: false, message: "User not found!" });
    }

    // Generate a reset token
    const resetToken = crypto.randomBytes(32).toString("hex");
    user.resetPasswordToken = resetToken;
    user.resetPasswordExpires = Date.now() + 3600000; // 1-hour expiration
    await user.save();
    console.log("Generated reset token:", resetToken);

    require("dotenv").config();
    // Send Email
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
 
    const resetURL = `http://localhost:3000/ResetPassword/${resetToken}`;
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: user.email,
      subject: "Password Reset Request",
      text: `Click this link to reset your password: ${resetURL}`,
    };

    console.log("📤 Sending email...");
    await transporter.sendMail(mailOptions);
    console.log("✅ Reset email sent successfully!");
    res.json({ success: true, message: "Reset link sent to email!" });
  } catch (error) {
    console.error("Error in forgotPassword function:", error);
    res.status(500).json({ success: false, message: "Server error!" });
  }
};

const resetPassword = async (req, res) => {
  const { token } = req.params;
  const { newPassword, confirmPassword } = req.body;

  console.log("Token received:", token);
  console.log("New Password:", newPassword);
  console.log("Confirm Password:", confirmPassword);

  try {
    // Check if the passwords match
    if (newPassword !== confirmPassword) {
      return res.status(400).json({ success: false, message: "Passwords do not match!" });
    }

    // Validate password strength (Example: Minimum length 8)
    if (newPassword.length < 5) {
      return res.status(400).json({ success: false, message: "Password must be at least 5 characters long!" });
    }

    // Find user by reset token and check if it's still valid
    const user = await userModel.findOne({
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: Date.now() }, // Ensure token is still valid
    });

    console.log("User found:", user);

    if (!user) {
      return res.status(400).json({ success: false, message: "Invalid or expired token!" });
    }

    // Hash the new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    console.log("Hashed Password:", hashedPassword);

    // Update the user's password and remove the reset token and expiration
    user.password = hashedPassword;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    // Send success response
    console.log("Password reset successful!");
    res.json({ success: true, message: "Password reset successfully!" });
  } catch (error) {
    console.error("Error in resetPassword:", error);
    res.status(500).json({ success: false, message: "Server error!" });
  }
};


module.exports = {
  signup,
  login,
  forgotPassword,
  resetPassword
}


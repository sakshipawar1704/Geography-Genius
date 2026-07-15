  require('dotenv').config(); // Correct way to load the dotenv configuration
  const express = require("express");
  const mongoose = require("mongoose");
  const cors = require("cors");
  const bodyParser = require("body-parser");
  const AuthRouter = require("./Routes/AuthRouter");
  const userRouter = require("./Routes/UserRouter");
  const quizRouter = require("./Routes/QuizRouter");
  const router = express.Router(); // ✅ Define the router

  const app = express();
  app.use(express.json());
  app.use(bodyParser.json());
  app.use(cors());
  
  // ✅ Connect to MongoDB
  mongoose
    .connect(process.env.MONGO_CONN, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.error("MongoDB connection error:", err));
  
  // ✅ Define Schema for Quiz Questions
  const questionSchema = new mongoose.Schema({
    question: String,
    options: [String],
    correct: Number, // Index of the correct answer
    level: { type: String, enum: ["easy", "medium", "hard"], required: true }, // New field for level
    hints: [String], // ✅ Added hints array
  });
  
  // ✅ Create the Mongoose Model
  const Question = mongoose.model("Question", questionSchema);
  
  // ✅ API Route to Get Easy Questions
  app.get("/api/easy-question", async (req, res) => {
    try {
      const questions = await Question.find({ level: "easy" });
      res.json(questions);
    } catch (error) {
      console.error("Error fetching easy questions:", error);
      res.status(500).json({ message: "Server Error" });
    }
  });
  
  // ✅ API Route to Get Hard Questions
  app.get("/api/hard-question", async (req, res) => {
    try {
      const questions = await Question.find({ level: "hard" });
      res.json(questions);
    } catch (error) {
      console.error("Error fetching hard questions:", error);
      res.status(500).json({ message: "Server Error" });
    }
  });
  
  // ✅ API Route to Get Medium Questions
  app.get("/api/medium-question", async (req, res) => {
    try {
      const questions = await Question.find({ level: "medium" });
      res.json(questions);
    } catch (error) {
      console.error("Error fetching medium questions:", error);
      res.status(500).json({ message: "Server Error" });
    }
  });

  

  // ✅ API Route to Add a New Question
  app.post("/api/question", async (req, res) => {
    //console.log("Received Data:", req.body);
  
    const { question, options, correct, level,hints } = req.body;
  
    if (!question || !Array.isArray(options) || typeof correct !== "number" || !level) {
      return res.status(400).json({ message: "Missing required fields" });
    }
  
    const newQuestion = new Question({
      question,
      options,
      correct,
      level, // Include the level field
      hints:hints|| [],// ✅ Store hints (if provided)     
    });
  
    try {
      await newQuestion.save();
      res.status(201).json({ message: "Question added successfully" });
    } catch (error) {
      console.error("Error adding question:", error);
      res.status(500).json({ message: "Server Error" });
    }
  });
  
  // ✅ Other Routes
  app.use('/auth',AuthRouter);
  app.use("/user", userRouter);
  app.use("/api", quizRouter);

  // ✅ Ping Route
  app.get("/ping", (req, res) => {
    res.send("PONG");
  });
  
  // ✅ Start the Server
  const PORT = process.env.PORT || 7171;
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
  
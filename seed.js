const mongoose = require("mongoose");
const Quiz = require("./models/quizModel");

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/quizDB")
  .then(async () => {
    console.log("✅ Connected to MongoDB");

    // Clear old data
    await Quiz.deleteMany();

    // Sample quiz questions
    const sampleQuizzes = [
      {
        question: "What is the capital of India?",
        options: ["Delhi", "Mumbai", "Kolkata", "Chennai"],
        correctAnswer: "Delhi",
      },
      {
        question: "Who invented the light bulb?",
        options: ["Thomas Edison", "Isaac Newton", "Albert Einstein", "Nikola Tesla"],
        correctAnswer: "Thomas Edison",
      },
      {
        question: "What is 2 + 2?",
        options: ["3", "4", "5", "22"],
        correctAnswer: "4",
      },
    ];

    // Insert sample data
    await Quiz.insertMany(sampleQuizzes);
    console.log("✅ Sample quiz questions inserted successfully!");

    mongoose.connection.close();
  })
  .catch((error) => console.error("❌ Error connecting:", error));

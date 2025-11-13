const User = require("../models/userModel");

exports.registerUser = async (req, res) => {
  try {
    const { username, score } = req.body;
    const newUser = new User({ username, score });
    await newUser.save();
    res.status(201).json({ message: "User registered successfully", newUser });
  } catch (error) {
    res.status(400).json({ message: "Error registering user", error });
  }
};

exports.getLeaderboard = async (req, res) => {
  try {
    const users = await User.find().sort({ score: -1 }).limit(10);
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching leaderboard", error });
  }
};

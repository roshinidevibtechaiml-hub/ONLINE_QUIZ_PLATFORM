const express = require("express");
const router = express.Router();
const { registerUser, getLeaderboard } = require("../controllers/userController");

router.post("/register", registerUser);
router.get("/leaderboard", getLeaderboard);

module.exports = router;

const express = require("express");
const router = express.Router();
const { getAllQuizzes, addQuiz } = require("../controllers/quizController");

router.get("/", getAllQuizzes);
router.post("/", addQuiz);

module.exports = router;

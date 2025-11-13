function startQuiz() {
  const username = document.getElementById("username").value;
  if (!username) return alert("Enter your name!");
  localStorage.setItem("username", username);
  window.location.href = "quiz.html";
}

async function loadLeaderboard() {
  const res = await fetch("http://localhost:5000/api/user/leaderboard");
  const data = await res.json();

  const list = document.getElementById("leaderboard");
  list.innerHTML = "";
  data.forEach((user) => {
    const li = document.createElement("li");
    li.textContent = `${user.username} - ${user.score}`;
    list.appendChild(li);
  });
}

loadLeaderboard();

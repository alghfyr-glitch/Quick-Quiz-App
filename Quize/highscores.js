const highScoresList = document.getElementById("highScoresList");
const highScores = JSON.parse(localStorage.getItem("highScores")) || [];

highScoresList.innerHTML = highScores
  .map((score, index) => {
    
    return `
      <li class="high-score-container">
        <div class="score-rank">${index + 1}</div>
        <div class="score-text-layout">
          <span class="player-name">${score.name}</span>
          <span class="player-score">${score.score} نقطة</span>
        </div>
      </li>
    `;
  })
  .join("");
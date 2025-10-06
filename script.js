// Game Demo
function startGameDemo() {
  const output = document.getElementById("gameOutput");
  output.innerHTML = "🎮 Game Started!<br>";

  let score = 0;
  const gameInterval = setInterval(() => {
    score += 10;
    output.innerHTML = `🎮 Game Running...<br>Score: ${score}<br>Collecting coins! 🪙`;

    if (score >= 100) {
      clearInterval(gameInterval);
      output.innerHTML += "<br>🎉 Level Complete! You won!";
    }
  }, 500);
}

// Animation Demo
function startAnimationDemo() {
  const box = document.getElementById("animationBox");
  let position = 0;
  let direction = 1;

  const animation = setInterval(() => {
    position += 5 * direction;
    box.style.transform = `translateX(${position}px)`;

    if (Math.abs(position) >= 100) {
      direction *= -1;
      box.style.background = `hsl(${Math.random() * 360}, 70%, 60%)`;
    }
  }, 50);

  // Stop animation after 5 seconds
  setTimeout(() => {
    clearInterval(animation);
    box.style.transform = "translateX(0)";
  }, 5000);
}

// Calculator Demo
function calculate() {
  const num1 = parseFloat(document.getElementById("num1").value) || 0;
  const num2 = parseFloat(document.getElementById("num2").value) || 0;
  const sum = num1 + num2;

  document.getElementById(
    "calcOutput"
  ).innerHTML = `🧮 Calculation Result:<br>${num1} + ${num2} = <strong>${sum}</strong>`;
}

// CTA Button
function startLearning() {
  alert(
    "Awesome! 🎉\n\nYou can start learning JavaScript right now with:\n• Code.org App Lab\n• FreeCodeCamp\n• Khan Academy\n• Or ask your teacher about next steps!\n\nRemember: Every expert was once a beginner! 💪"
  );
}

// Add some interactive effects to cards
document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("mouseenter", function () {
    this.style.background = "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)";
    this.style.color = "white";
  });

  card.addEventListener("mouseleave", function () {
    this.style.background = "white";
    this.style.color = "#333";
  });
});

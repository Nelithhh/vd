const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let yesScale = 1;
let confetti = [];

// NO button → YES gets bigger 😈
noBtn.addEventListener("click", () => {
  yesScale += 0.25;
  yesBtn.style.transform = `scale(${yesScale})`;
});

// YES button → celebration 🎉
yesBtn.addEventListener("click", () => {
  startConfetti();
  document.querySelector(".question h2").innerHTML =
    "YAYYY 💖 I KNEW IT 🥹<br>Happy Valentine’s Day ❤️";
  noBtn.style.display = "none";
});

// Confetti
function startConfetti() {
  confetti = [];
  for (let i = 0; i < 180; i++) {
    confetti.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      size: Math.random() * 6 + 4,
      speed: Math.random() * 3 + 2,
      color: `hsl(${Math.random() * 360}, 100%, 70%)`
    });
  }
  requestAnimationFrame(updateConfetti);
}

function updateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  confetti.forEach(c => {
    c.y += c.speed;
    ctx.fillStyle = c.color;
    ctx.fillRect(c.x, c.y, c.size, c.size);
  });

  confetti = confetti.filter(c => c.y < canvas.height);

  if (confetti.length) requestAnimationFrame(updateConfetti);
}

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

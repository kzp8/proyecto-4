const rainContainer = document.getElementById("rain");
const canvas = document.createElement("canvas");
rainContainer.appendChild(canvas);
const ctx = canvas.getContext("2d");

let drops = [];
const numDrops = 500;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createDrops() {
  drops = [];
  for (let i = 0; i < numDrops; i++) {
    drops.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      length: 10 + Math.random() * 20,
      speed: 4 + Math.random() * 4,
      opacity: 0.2 + Math.random() * 0.5
    });
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const isDarkMode = document.body.classList.contains("dark-mode");

  for (let drop of drops) {

    ctx.strokeStyle = isDarkMode
      ? `rgba(200,200,255,${drop.opacity})`
      : `rgba(50,50,50,${drop.opacity})`;

    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(drop.x, drop.y);
    ctx.lineTo(drop.x, drop.y + drop.length);
    ctx.stroke();

    drop.y += drop.speed;

    if (drop.y > canvas.height) {
      drop.y = -drop.length;
      drop.x = Math.random() * canvas.width;
      drop.speed = 2 + Math.random() * 2;
      drop.length = 6 + Math.random() * 10;
      drop.opacity = 0.2 + Math.random() * 0.5;
    }
  }

  requestAnimationFrame(draw);
}

window.addEventListener("resize", () => {
  resizeCanvas();
  createDrops();
});

resizeCanvas();
createDrops();
draw();

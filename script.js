const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = innerWidth;
canvas.height = innerHeight;

// ================= RAIN =================
class RainDrop {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * -canvas.height;
    this.len = Math.random() * 20 + 10;
    this.speed = Math.random() * 4 + 3;
    this.alpha = Math.random();
  }

  draw() {
    ctx.beginPath();
    ctx.strokeStyle = `rgba(0,255,255,${this.alpha})`;
    ctx.lineWidth = 2;
    ctx.shadowBlur = 10;
    ctx.shadowColor = "#8c00ffff";
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(this.x, this.y + this.len);
    ctx.stroke();
  }

  update() {
    this.y += this.speed;

    // ground hit → ripple
    if (this.y > canvas.height - 40) {
      createRipple(this.x, canvas.height - 40);
      this.reset();
    }
  }
}

const rain = [];
for (let i = 0; i < 150; i++) {
  rain.push(new RainDrop());
}

// ================= RIPPLE =================
class Ripple {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.radius = 0;
    this.alpha = 1;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(0,255,255,${this.alpha})`;
    ctx.lineWidth = 2;
    ctx.shadowBlur = 15;
    ctx.shadowColor = "#ae00ffff";
    ctx.stroke();
  }

  update() {
    this.radius += 1.8;
    this.alpha -= 0.02;
  }
}

const ripples = [];

function createRipple(x, y) {
  ripples.push(new Ripple(x, y));
}

// click ripple
canvas.addEventListener("click", e => {
  createRipple(e.clientX, e.clientY);
});

// ================= ANIMATION =================
function animate() {
  ctx.fillStyle = "rgba(0,0,0,0.25)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  rain.forEach(drop => {
    drop.draw();
    drop.update();
  });

  ripples.forEach((r, i) => {
    r.draw();
    r.update();
    if (r.alpha <= 0) ripples.splice(i, 1);
  });

  requestAnimationFrame(animate);
}

animate();

// ================= RESIZE =================
window.addEventListener("resize", () => {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
});

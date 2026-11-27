// =========================================================
// PERSONALIZA AQUÍ TUS TEXTOS E IMÁGENES
// =========================================================
const SURPRISE_CONTENT = {
  step1: {
    image: "images/sorpresa1.jpg",
    text: "Me imagino asi te tienes que ver en el espejo, toda bien pinche hermosa Scarleth"
  },
  step2: {
    image: "images/sorpresa2.jpg"
  },
  step3: {
    image: "images/sorpresa3.jpg",
    text: "DE SEGURO TIENES QUE ESTAR ASÍ, MUY SORPRENDIDA"
  },
  step4: {
    quote: "Si te sorprendí, ya te conquisté?",
    end: "Fin"
  }
};

// =========================================================
// LÓGICA DE NAVEGACIÓN Y CONFETI
// =========================================================
const steps = [
  document.getElementById("step-0"),
  document.getElementById("step-1"),
  document.getElementById("step-2"),
  document.getElementById("step-3"),
  document.getElementById("step-4")
];

document.getElementById("img-1").src = SURPRISE_CONTENT.step1.image;
document.getElementById("text-1").textContent = SURPRISE_CONTENT.step1.text;
document.getElementById("img-2").src = SURPRISE_CONTENT.step2.image;
document.getElementById("text-2").textContent = SURPRISE_CONTENT.step2.text;
document.getElementById("img-3").src = SURPRISE_CONTENT.step3.image;
document.getElementById("text-3").textContent = SURPRISE_CONTENT.step3.text;
document.getElementById("text-4").textContent = SURPRISE_CONTENT.step4.quote;
document.getElementById("end-4").textContent = SURPRISE_CONTENT.step4.end;

function showStep(index) {
  steps.forEach((step, i) => {
    step.hidden = i !== index;
  });
}

document.getElementById("btn-start").addEventListener("click", () => {
  showStep(1);
  launchConfetti(55);
});

document.getElementById("btn-next").addEventListener("click", () => {
  showStep(2);
  launchConfetti(70);
});

document.getElementById("btn-next-2").addEventListener("click", () => {
  showStep(3);
  launchConfetti(85);
});

document.getElementById("btn-next-3").addEventListener("click", () => {
  showStep(4);
  launchConfetti(110);
});

document.getElementById("btn-replay").addEventListener("click", () => {
  showStep(0);
});

// Efecto ligero de confeti en canvas
const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");
let particles = [];
let animationId = null;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function launchConfetti(count) {
  const colors = ["#ff5c8a", "#ff85a1", "#ffd166", "#ffb3c6", "#c77dff"];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: canvas.width / 2 + (Math.random() - 0.5) * 140,
      y: canvas.height * 0.45,
      vx: (Math.random() - 0.5) * 11,
      vy: Math.random() * -10 - 3,
      size: Math.random() * 6 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      rotation: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.2
    });
  }
  if (!animationId) {
    animateConfetti();
  }
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles = particles.filter((p) => p.alpha > 0.02);

  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.28;
    p.rotation += p.spin;
    p.alpha -= 0.012;

    ctx.save();
    ctx.globalAlpha = Math.max(p.alpha, 0);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    ctx.restore();
  }

  if (particles.length > 0) {
    animationId = requestAnimationFrame(animateConfetti);
  } else {
    animationId = null;
  }
}

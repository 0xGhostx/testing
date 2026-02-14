/* ============================================
   VALENTINE'S DAY WEBSITE - MAIN SCRIPT
   ============================================ */

let partnerName = "";
let noCount = 0;
let cameraActive = false;
let videoFallbackTimer = null;

const noMessages = [
  "Are you sure? 🥺",
  "Really?? Think again... 💔",
  "Please? Pretty please? 🙏💕",
  "My heart is breaking... 😢💔",
  "You're making me cry... 😭",
  "I won't give up! 💪❤️",
  "Look at that big YES button! 😍",
  "Come onnn... you know you want to! 🥰",
  "Last chance... just kidding, I'll keep asking! 😄💖",
  "The YES button is RIGHT THERE! 👆❤️",
  "I'll wait forever for you... ⏳💕",
  "Pretty please with a cherry on top? 🍒💝",
  "Don't make me beg... but I will! 😅💘",
  "I promise I'm worth it! 😇❤️",
  "Think of all the fun we could have! 🎉",
  "I won't stop asking until you say yes! 😄💖",
  "You're the only one I want! 🥰❤️",
  "Please say yes! 🙏💝",
  "I can't imagine Valentine's Day without you! 💔",
  "I know you want to say yes... just admit it! 😜💘",
];

// ============================================
// GET NAME FROM URL PARAMETER
// ============================================
function getNameFromURL() {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get("name") || "Lolita"; // Default to "Lolita"
}

// ============================================
// INITIALIZE ON PAGE LOAD
// ============================================
window.addEventListener("DOMContentLoaded", () => {
  const nameFromURL = getNameFromURL();
  partnerName = nameFromURL;

  // Update the welcome message
  const welcomeSubtitle = document.getElementById("welcomeSubtitle");
  welcomeSubtitle.textContent = `For ${nameFromURL} 💕`;
});

// ============================================
// CAMERA SETUP
// ============================================
async function setupCamera() {
  try {
    // const stream = await navigator.mediaDevices.getUserMedia({
    //   video: {
    //     facingMode: { ideal: "environment" }, // rear camera
    //     width: { ideal: 1920 },
    //     height: { ideal: 1080 },
    //   },
    //   audio: false,
    // });

    const cameraFeed = document.getElementById("cameraFeed");
    cameraFeed.srcObject = stream;
    cameraFeed.classList.add("active");
    document.getElementById("valentineBg").classList.add("hidden");
    cameraActive = true;
    console.log("✅ Rear camera activated");
  } catch (err) {
    console.log(
      "📷 Camera not available, using Valentine background:",
      err.message,
    );
    cameraActive = false;
    // Valentine background is shown by default
  }
}

// ============================================
// SCREEN MANAGEMENT
// ============================================
function showScreen(screenId) {
  document
    .querySelectorAll(".screen")
    .forEach((s) => s.classList.remove("active"));
  const screen = document.getElementById(screenId);
  screen.classList.add("active");
}

// ============================================
// START EXPERIENCE
// ============================================
function startExperience() {
  // Name is already set from URL or default "Lolita"
  // Try to setup camera
  setupCamera().then(() => {
    // Show video screen
    showScreen("screen-video");
    playValentineVideo();
  });
}

// ============================================
// VIDEO PLAYBACK
// ============================================
function playValentineVideo() {
  const cloudinaryPlayer = document.getElementById("cloudinaryPlayer");
  const fallback = document.getElementById("videoFallback");

  // Show Cloudinary video player
  cloudinaryPlayer.style.display = "block";
  fallback.style.display = "none";
  console.log("🎬 Playing Cloudinary video");

  // Auto-advance to question screen after video ends
  // Cloudinary player has duration limitations due to iframe restrictions
  // Setting timeout based on estimated video length
  videoFallbackTimer = setTimeout(() => {
    showQuestionScreen();
  }, 300000); // 5 minutes - adjust based on actual video length
}

function skipVideo() {
  if (videoFallbackTimer) clearTimeout(videoFallbackTimer);
  showQuestionScreen();
}

// ============================================
// QUESTION SCREEN
// ============================================
function showQuestionScreen() {
  const questionText = document.getElementById("questionText");
  questionText.textContent = `Will you be my Valentine, ${partnerName}...? 💕`;
  noCount = 0;

  // Reset YES button size
  const yesBtn = document.getElementById("yesBtn");
  yesBtn.style.transform = "";
  yesBtn.style.fontSize = "22px";
  yesBtn.style.padding = "16px 40px";

  showScreen("screen-question");
}

// ============================================
// YES / NO LOGIC
// ============================================
function sayNo() {
  noCount++;
  const yesBtn = document.getElementById("yesBtn");
  const noMessage = document.getElementById("noMessage");
  const noBtn = document.getElementById("noBtn");

  // Show a message
  const msgIndex = Math.min(noCount - 1, noMessages.length - 1);
  noMessage.textContent = noMessages[msgIndex];
  noMessage.style.animation = "none";
  noMessage.offsetHeight; // trigger reflow
  noMessage.style.animation = "fadeIn 0.5s ease";

  // Grow the YES button
  const scale = 1 + noCount * 0.18;
  const fontSize = 22 + noCount * 4;
  const paddingV = 16 + noCount * 4;
  const paddingH = 40 + noCount * 8;

  yesBtn.style.fontSize = `${Math.min(fontSize, 52)}px`;
  yesBtn.style.padding = `${Math.min(paddingV, 36)}px ${Math.min(paddingH, 80)}px`;
  yesBtn.classList.add("grow");
  setTimeout(() => yesBtn.classList.remove("grow"), 500);

  // Shrink the NO button
  const noScale = Math.max(1 - noCount * 0.1, 0.4);
  noBtn.style.transform = `scale(${noScale})`;
  noBtn.style.opacity = Math.max(0.3, 1 - noCount * 0.08);

  // Shake effect on question
  const questionContent = document.querySelector(".question-content");
  questionContent.style.animation = "none";
  questionContent.offsetHeight;
  questionContent.style.animation = "shake 0.5s ease";
}

function sayYes() {
  showScreen("screen-celebration");

  const celebTitle = document.getElementById("celebrationTitle");
  const celebText = document.getElementById("celebrationText");
  celebTitle.textContent = `🎉 YAY! 🎉`;
  celebText.textContent = `I knew you'd say yes, ${partnerName}! 💕`;

  startCelebration();
}

// ============================================
// CELEBRATION - FIREWORKS + CONFETTI
// ============================================
function startCelebration() {
  const canvas = document.getElementById("fireworksCanvas");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  const confettiPieces = [];
  const colors = [
    "#ff6b8a",
    "#e91e63",
    "#ff4081",
    "#f50057",
    "#ff9800",
    "#ffeb3b",
    "#4caf50",
    "#2196f3",
    "#9c27b0",
    "#ff5722",
    "#00bcd4",
    "#e040fb",
    "#ff1744",
    "#f44336",
    "#ff80ab",
    "#ea80fc",
  ];

  // Firework particle class
  class Particle {
    constructor(x, y, color, velocity, size, type) {
      this.x = x;
      this.y = y;
      this.color = color;
      this.velocity = velocity;
      this.alpha = 1;
      this.size = size || 3;
      this.type = type || "circle"; // circle, star, heart
      this.gravity = 0.04;
      this.friction = 0.98;
      this.decay = 0.012 + Math.random() * 0.01;
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = this.alpha;
      ctx.fillStyle = this.color;

      if (this.type === "heart") {
        this.drawHeart();
      } else if (this.type === "star") {
        this.drawStar();
      } else {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Glow effect
      ctx.shadowBlur = 15;
      ctx.shadowColor = this.color;

      ctx.restore();
    }

    drawHeart() {
      const s = this.size;
      ctx.beginPath();
      ctx.moveTo(this.x, this.y + s / 4);
      ctx.quadraticCurveTo(this.x, this.y, this.x + s / 4, this.y);
      ctx.quadraticCurveTo(
        this.x + s / 2,
        this.y,
        this.x + s / 2,
        this.y + s / 4,
      );
      ctx.quadraticCurveTo(
        this.x + s / 2,
        this.y + s / 2,
        this.x,
        this.y + s * 0.75,
      );
      ctx.quadraticCurveTo(
        this.x - s / 2,
        this.y + s / 2,
        this.x - s / 2,
        this.y + s / 4,
      );
      ctx.quadraticCurveTo(this.x - s / 2, this.y, this.x - s / 4, this.y);
      ctx.quadraticCurveTo(this.x, this.y, this.x, this.y + s / 4);
      ctx.fill();
    }

    drawStar() {
      const s = this.size;
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const angle = (i * 4 * Math.PI) / 5 - Math.PI / 2;
        const x = this.x + Math.cos(angle) * s;
        const y = this.y + Math.sin(angle) * s;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
    }

    update() {
      this.velocity.x *= this.friction;
      this.velocity.y *= this.friction;
      this.velocity.y += this.gravity;
      this.x += this.velocity.x;
      this.y += this.velocity.y;
      this.alpha -= this.decay;
    }
  }

  // Confetti piece class
  class Confetti {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = -20 - Math.random() * 100;
      this.width = 8 + Math.random() * 8;
      this.height = 4 + Math.random() * 6;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.rotation = Math.random() * 360;
      this.rotationSpeed = (Math.random() - 0.5) * 10;
      this.speedX = (Math.random() - 0.5) * 4;
      this.speedY = 2 + Math.random() * 4;
      this.alpha = 1;
      this.shape = Math.random() > 0.5 ? "rect" : "circle";
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);
      ctx.globalAlpha = this.alpha;
      ctx.fillStyle = this.color;

      if (this.shape === "rect") {
        ctx.fillRect(
          -this.width / 2,
          -this.height / 2,
          this.width,
          this.height,
        );
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, this.width / 2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.rotation += this.rotationSpeed;
      this.speedX += (Math.random() - 0.5) * 0.2;

      if (this.y > canvas.height + 20) {
        this.alpha = 0;
      }
    }
  }

  // Create a firework explosion
  function createFirework(x, y) {
    const particleCount = 60 + Math.floor(Math.random() * 40);
    const color = colors[Math.floor(Math.random() * colors.length)];
    const types = ["circle", "circle", "circle", "star", "heart"];

    for (let i = 0; i < particleCount; i++) {
      const angle =
        (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.5;
      const speed = 2 + Math.random() * 5;
      const type = types[Math.floor(Math.random() * types.length)];
      const size =
        type === "heart" ? 4 + Math.random() * 4 : 2 + Math.random() * 3;

      particles.push(
        new Particle(
          x,
          y,
          Math.random() > 0.3
            ? color
            : colors[Math.floor(Math.random() * colors.length)],
          { x: Math.cos(angle) * speed, y: Math.sin(angle) * speed },
          size,
          type,
        ),
      );
    }
  }

  // Spawn confetti
  function spawnConfetti() {
    for (let i = 0; i < 5; i++) {
      confettiPieces.push(new Confetti());
    }
  }

  // Animation loop
  let startTime = Date.now();
  const duration = 15000; // 15 seconds
  let fireworkInterval;
  let confettiInterval;

  function animate() {
    const elapsed = Date.now() - startTime;

    if (elapsed > duration) {
      // Stop animations
      clearInterval(fireworkInterval);
      clearInterval(confettiInterval);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    ctx.fillStyle = "rgba(0, 0, 0, 0.15)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Update and draw particles
    for (let i = particles.length - 1; i >= 0; i--) {
      particles[i].update();
      particles[i].draw();
      if (particles[i].alpha <= 0) {
        particles.splice(i, 1);
      }
    }

    // Update and draw confetti
    for (let i = confettiPieces.length - 1; i >= 0; i--) {
      confettiPieces[i].update();
      confettiPieces[i].draw();
      if (confettiPieces[i].alpha <= 0) {
        confettiPieces.splice(i, 1);
      }
    }

    requestAnimationFrame(animate);
  }

  // Launch fireworks at random intervals
  fireworkInterval = setInterval(() => {
    const x = canvas.width * 0.15 + Math.random() * canvas.width * 0.7;
    const y = canvas.height * 0.1 + Math.random() * canvas.height * 0.5;
    createFirework(x, y);
  }, 400);

  // Spawn confetti continuously
  confettiInterval = setInterval(spawnConfetti, 100);

  // Initial burst
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      createFirework(
        canvas.width * 0.2 + Math.random() * canvas.width * 0.6,
        canvas.height * 0.15 + Math.random() * canvas.height * 0.4,
      );
    }, i * 200);
  }

  // Initial confetti burst
  for (let i = 0; i < 80; i++) {
    confettiPieces.push(new Confetti());
  }

  animate();

  // Also add CSS confetti for extra effect
  createCSSConfetti();
}

// CSS-based confetti burst
function createCSSConfetti() {
  const emojis = [
    "❤️",
    "💕",
    "💖",
    "💗",
    "🎉",
    "🎊",
    "✨",
    "💝",
    "🌹",
    "💐",
    "🥂",
    "💘",
  ];
  const body = document.body;

  for (let i = 0; i < 30; i++) {
    setTimeout(() => {
      const piece = document.createElement("div");
      piece.className = "confetti-piece";
      piece.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      piece.style.left = Math.random() * 100 + "vw";
      piece.style.top = "-30px";
      piece.style.fontSize = 16 + Math.random() * 24 + "px";
      piece.style.animationDuration = 2 + Math.random() * 3 + "s";
      body.appendChild(piece);

      setTimeout(() => piece.remove(), 5000);
    }, i * 200);
  }
}

// ============================================
// SHAKE ANIMATION (for NO clicks)
// ============================================
const shakeStyle = document.createElement("style");
shakeStyle.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
`;
document.head.appendChild(shakeStyle);

// ============================================
// HANDLE WINDOW RESIZE
// ============================================
window.addEventListener("resize", () => {
  const canvas = document.getElementById("fireworksCanvas");
  if (canvas) {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
});

// ============================================
// PREVENT SCROLL ON MOBILE
// ============================================
document.body.addEventListener(
  "touchmove",
  (e) => {
    e.preventDefault();
  },
  { passive: false },
);

console.log("💕 Valentine's Day Website Loaded! 💕");

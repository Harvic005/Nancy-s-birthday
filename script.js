const button = document.getElementById('wishButton');
const memoryButton = document.getElementById('memoryButton');
const openButton = document.getElementById('openButton');
const loadingScreen = document.getElementById('loadingScreen');
const loadingCanvas = document.getElementById('loadingConfettiCanvas');
const loadingCtx = loadingCanvas.getContext('2d');
const memoryOverlay = document.getElementById('memoryOverlay');
const closeMemory = document.getElementById('closeMemory');
const backgroundMusic = document.getElementById('backgroundMusic');
const message = document.getElementById('message');
const memoryGrid = document.getElementById('memoryGrid');
const canvas = document.getElementById('confettiCanvas');
const ctx = canvas.getContext('2d');

let confettiPieces = [];
let loadingConfettiPieces = [];
let animationFrame;
let loadingAnimationFrame;
let isMusicOn = false;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  if (loadingCanvas) {
    loadingCanvas.width = window.innerWidth;
    loadingCanvas.height = window.innerHeight;
  }
}

function createLoadingConfetti() {
  const colors = ['#f6adff', '#ff88c2', '#b164d3', '#7f3a89', '#ffb5e8'];
  const count = 70;
  const width = loadingCanvas.width;

  loadingConfettiPieces = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * loadingCanvas.height,
    rotation: Math.random() * 360,
    size: 5 + Math.random() * 8,
    color: colors[Math.floor(Math.random() * colors.length)],
    speed: 1 + Math.random() * 2,
    drift: -0.8 + Math.random() * 1.6,
    tilt: Math.random() * 0.4,
  }));
}

function drawLoadingConfetti() {
  loadingCtx.clearRect(0, 0, loadingCanvas.width, loadingCanvas.height);

  loadingConfettiPieces.forEach((piece) => {
    piece.x += piece.drift;
    piece.y += piece.speed;
    piece.rotation += piece.tilt;

    if (piece.y > loadingCanvas.height + 20) {
      piece.y = -20;
      piece.x = Math.random() * loadingCanvas.width;
    }
    if (piece.x < -20) {
      piece.x = loadingCanvas.width + 20;
    }
    if (piece.x > loadingCanvas.width + 20) {
      piece.x = -20;
    }

    loadingCtx.save();
    loadingCtx.translate(piece.x, piece.y);
    loadingCtx.rotate((piece.rotation * Math.PI) / 180);

    loadingCtx.fillStyle = piece.color;
    loadingCtx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 1.8);
    loadingCtx.restore();
  });

  loadingAnimationFrame = requestAnimationFrame(drawLoadingConfetti);
}

function createConfetti() {
  const colors = ['#c24b87', '#a360cc', '#ff7780', '#f0b7ff', '#8a3e71'];
  const count = 120;
  const width = canvas.width;

  confettiPieces = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: -20 - Math.random() * 200,
    rotation: Math.random() * 360,
    size: 6 + Math.random() * 8,
    color: colors[Math.floor(Math.random() * colors.length)],
    speed: 2 + Math.random() * 3,
    drift: -1 + Math.random() * 2,
    tilt: Math.random() * 0.3,
  }));
}

function drawConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  confettiPieces.forEach((piece) => {
    piece.x += piece.drift;
    piece.y += piece.speed;
    piece.rotation += piece.tilt;

    if (piece.y > canvas.height + 20) {
      piece.y = -20;
      piece.x = Math.random() * canvas.width;
    }

    ctx.save();
    ctx.translate(piece.x, piece.y);
    ctx.rotate((piece.rotation * Math.PI) / 180);

    ctx.fillStyle = piece.color;
    ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 2);

    ctx.restore();
  });

  animationFrame = requestAnimationFrame(drawConfetti);
}

const memoryList = [
  {
    title: 'When it all started.',
    description: 'On 13th of May 2007 a miracle was born.',
  },
  {
    title: 'Birthday wish',
    description: '"May the Lord grant you a joyful and prosperous year, filled with blessings, health, and happiness." Psalm 128:1',
  },
  {
    title: 'Birthday present',
    description: 'Spent months planning on what to gift you this year but couldnt quite decide on it, so I took on the challenge and made you this, Hope you like it.'
  },
  {
    title: 'HAPPY BIRTHDAY NANCY!',
    description: ''
  }
];

function renderMemoryCards() {
  memoryGrid.innerHTML = memoryList
    .map(
      (memory) => `
        <article class="memory-card">
          <h3>${memory.title}</h3>
          <p>${memory.description}</p>
        </article>
      `
    )
    .join('');
}

function showMemoryOverlay() {
  if (!memoryOverlay.classList.contains('show')) {
    renderMemoryCards();
    memoryOverlay.classList.add('show');
    document.body.classList.add('overlay-open');
    memoryButton.textContent = 'Previewing memories...';
    memoryButton.disabled = true;
  }
}

function closeMemoryOverlay() {
  if (memoryOverlay.classList.contains('show')) {
    memoryOverlay.classList.remove('show');
    document.body.classList.remove('overlay-open');
    memoryButton.textContent = 'Take a trip down memory lane';
    memoryButton.disabled = false;
  }
}

function startMusic() {
  if (!backgroundMusic || isMusicOn) return;

  backgroundMusic.play().then(() => {
    isMusicOn = true;
    document.removeEventListener('click', startMusic);
  }).catch(() => {
    // Browsers block autoplay until a user gesture — listener stays active
  });
}

function openPresent() {
  startMusic();
  loadingScreen.classList.add('hide');
  if (loadingAnimationFrame) {
    cancelAnimationFrame(loadingAnimationFrame);
  }
  setTimeout(() => {
    loadingScreen.style.display = 'none';
  }, 500); // Match transition duration
}

function celebrate() {
  message.classList.add('show');
  createConfetti();
  cancelAnimationFrame(animationFrame);
  drawConfetti();
  button.textContent = '🎉 Wishing you the best!';
  button.disabled = true;
}

button.addEventListener('click', celebrate);
memoryButton.addEventListener('click', showMemoryOverlay);
closeMemory.addEventListener('click', closeMemoryOverlay);
openButton.addEventListener('click', openPresent);
document.addEventListener('click', startMusic);
window.addEventListener('resize', resizeCanvas);
resizeCanvas();
createLoadingConfetti();
drawLoadingConfetti();

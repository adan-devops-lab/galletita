let photosActive = false;

function flipCookie() {
  const cookie = document.getElementById("cookie");
  cookie.classList.toggle("flipped");

  if (cookie.classList.contains("flipped")) {
    launchConfetti();
    if (!photosActive) {
      showPhotos();
      photosActive = true;
    }
  } else {
    removePhotos();
    photosActive = false;
  }
}

const MAX_PHOTOS = 5;

function shuffle(array) {
  const result = array.slice();

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

function getAssetImages() {
  return shuffle(ASSET_IMAGES);
}

function getRandomPhrases(count) {
  return shuffle(PHRASES).slice(0, count);
}

function showPhotos() {
  const container = document.getElementById("photos-container");

  let imageNames = getAssetImages();

  if (imageNames.length === 0) return;

  imageNames = imageNames.slice(0, MAX_PHOTOS);

  const phrases = getRandomPhrases(imageNames.length);

  const radius = getResponsiveRadius();
  const count = imageNames.length;
  const angleStep = 360 / count;
  const baseAngle = Math.random() * 360;

  imageNames.forEach((name, i) => {
    const polaroid = document.createElement("div");
    polaroid.className = "polaroid";

    const angle = (i * angleStep + baseAngle) * (Math.PI / 180);
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    const rotation = (i * angleStep - 20) + (Math.random() * 40 - 20);

    polaroid.style.left = `calc(50% + ${x}px)`;
    polaroid.style.top = `calc(50% + ${y}px)`;
    polaroid.style.transform = `translate(-50%, -50%) scale(0) rotate(0deg)`;
    polaroid.style.setProperty("--rotation", `${rotation}deg`);
    polaroid.style.animationDelay = `${0.1 + i * 0.1}s`;

    const label_text = phrases[i] || `Recuerdo ${i + 1}`;

    const img = document.createElement("div");
    img.className = "polaroid-img";
    const imgElement = document.createElement("img");
    imgElement.src = `../assets/${name}`;
    imgElement.alt = label_text;
    img.appendChild(imgElement);

    const label = document.createElement("div");
    label.className = "polaroid-label";
    label.textContent = label_text;

    polaroid.appendChild(img);
    polaroid.appendChild(label);
    container.appendChild(polaroid);
  });
}

function getResponsiveRadius() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  
  // Tamaños de las polaroids
  const polaroidWidth = 100;
  const polaroidHeight = 130;
  
  // Margen de seguridad desde el borde
  const margin = 20;
  
  // Radio MÍNIMO para evitar colisiones con la galleta
  // Necesitamos suficiente espacio para que ni siquiera las esquinas de las polaroids
  // se superpongan con la galleta (que tiene 250px de diámetro, 125px de radio)
  // Sumamos distancia + diagonal de polaroid = 260px
  const minRadius = 260;
  
  // Calcular radio máximo basado en viewport
  const maxRadiusX = (width / 2) - (polaroidWidth / 2) - margin;
  const maxRadiusY = (height / 2) - (polaroidHeight / 2) - margin;
  
  // Usar el radio más pequeño para asegurar que todo quepa
  const maxRadius = Math.min(maxRadiusX, maxRadiusY);
  
  // Clamp entre minRadius y maxRadius
  return Math.max(minRadius, Math.min(maxRadius, 270));
}


function removePhotos() {
  const container = document.getElementById("photos-container");
  const polaroids = container.querySelectorAll(".polaroid");
  polaroids.forEach((p) => p.remove());
}

function launchConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  const particleCount = 100;
  const colors = ["#FFD700", "#FF69B4", "#87CEEB", "#98FB98", "#FFB6C1", "#FF8C00"];

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      size: Math.random() * 4 + 2,
      vx: (Math.random() - 0.5) * 8,
      vy: Math.random() * 5 + 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      angle: Math.random() * 360,
      spin: (Math.random() - 0.5) * 10,
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.3;
      p.angle += p.spin;

      if (p.y > canvas.height) {
        particles.splice(i, 1);
        i--;
      } else {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.angle * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      }
    }

    if (particles.length > 0) {
      requestAnimationFrame(animate);
    }
  }

  animate();
}

window.addEventListener("resize", () => {
  const canvas = document.getElementById("confetti-canvas");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

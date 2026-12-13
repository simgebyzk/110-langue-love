
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

const container = document.getElementById("heart-container");
const loading = document.getElementById("loading");

if (!container) {
  throw new Error("heart-container bulunamadı. index.html dosyasını kontrol et.");
}

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  42,
  container.clientWidth / Math.max(container.clientHeight, 1),
  0.1,
  100
);
camera.position.set(0, 0, 23);

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  alpha: true
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setClearColor(0x000000, 0);
container.appendChild(renderer.domElement);

const heartGroup = new THREE.Group();
scene.add(heartGroup);

const languages = [
  "TE AMO", "I LOVE YOU", "JE T'AIME", "ICH LIEBE DICH",
  "TI AMO", "EU TE AMO", "Я ТЕБЯ ЛЮБЛЮ", "愛してる",
  "사랑해", "我爱你", "我愛你", "أحبك",
  "मैं तुमसे प्यार करता हूँ", "मैं तुमसे प्यार करती हूँ",
  "SENI SEVIYORUM", "MĚ MILUJI", "MILUJI TĚ",
  "ILY", "KOCHAM CIĘ", "LUBIMY CIĘ", "OBĽUBUJEM ŤA",
  "VOLIM TE", "LJUBIM TE", "TE QUIERO", "TE QUIERO MUCHO",
  "MAHAL KITA", "INIIBIG KITA", "NAKUPENDА",
  "MO KONTAN", "MI AMOR", "AISHITERU", "SARANGHAE",
  "T'ADORO", "IK HOU VAN JOU", "JEG ELSKER DIG",
  "JAG ÄLSKAR DIG", "MINÄ RAKASTAN SINUA",
  "EG ELSKAR DEG", "RAKASTAN SINUA",
  "MOHABBAT KARTA HOON", "ANA BAHEBAK",
  "TI VOGLIO BENE", "TE ESTIMO", "LOVE YOU",
  "NDO TË DUA", "TË DUA", "S'AGAPO",
  "YA LYUBLYU TEBYA", "OBICHAM TE",
  "KUV HLUB KOJ", "AHAKARU", "AROHA AU",
  "MI LOVES YU", "ME DO KOCHAM",
  "NGIYAKUTHANDA", "NDIYAKUTHANDA",
  "NAKU PENDА", "WO AI NI",
  "TE AMO MUCHO", "MON AMOUR",
  "ICH HAB DICH LIEB", "IK BEN VAN JE",
  "IK HOU VAN JOU", "EU GOSTO DE VOCÊ",
  "YA TEBYA LYUBLYU", "SUKI DA YO",
  "SARANGHAMNIDA", "T'ESTIMO",
  "TE IUBESC", "MILUJI TEBE",
  "LOVE YOU", "MY LOVE", "AMO-TE",
  "TI AMO TANTO", "TE QUIERO",
  "ANA UHEBBUK", "HABIBI",
  "MO NIYAMA", "KALA KHOUB",
  "NGO OI NEI", "WO AI NI",
  "T'ESTIM", "MAITE ZAITUT",
  "RAKASTAN SINUA", "MO KUKA",
  "KUV HLUB KOJ", "T'AMO",
  "TE SAKI", "YA LYUBLYU",
  "SENI SEVIYORUM", "TE AMO",
  "I LOVE YOU", "JE T'AIME",
  "TI AMO", "EU TE AMO",
  "LOVE YOU", "AMO-TE",
  "TE QUIERO", "ICH LIEBE DICH",
  "SARANGHAE", "愛してる"
];

const pink = "#ff69b4";

function heartPoint(t) {
  const x = 16 * Math.pow(Math.sin(t), 3);
  const y =
    13 * Math.cos(t) -
    5 * Math.cos(2 * t) -
    2 * Math.cos(3 * t) -
    Math.cos(4 * t);

  return new THREE.Vector2(x / 16, y / 16);
}

function insideHeart(x, y) {
  const px = x * 16;
  const py = y * 16;

  const value =
    Math.pow(px * px + py * py - 1, 3) -
    px * px * py * py * py;

  return value <= 0;
}

function createHeartTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 2400;
  canvas.height = 2200;

  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const scale = 940;
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2 + 80;

  ctx.save();
  ctx.translate(centerX, centerY);
  ctx.scale(scale, -scale);

  ctx.beginPath();

  for (let i = 0; i <= 600; i++) {
    const p = heartPoint((i / 600) * Math.PI * 2);

    if (i === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  }

  ctx.closePath();
  ctx.clip();

  ctx.scale(1 / scale, -1 / scale);
  ctx.translate(-centerX, -centerY);

  ctx.font = "bold 34px Arial";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillStyle = pink;
  ctx.shadowColor = pink;
  ctx.shadowBlur = 5;

  const rowGap = 38;
  let row = 0;

  for (let y = 180; y < canvas.height - 100; y += rowGap) {
    let x = row % 2 === 0 ? 20 : -100;
    let wordIndex = row % languages.length;

    while (x < canvas.width) {
      const word = languages[wordIndex % languages.length];

      ctx.fillText(word, x, y);
      x += ctx.measureText(word).width + 13;
      wordIndex++;
    }

    row++;
  }

  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();

  return texture;
}

const frontTexture = createHeartTexture();
const backTexture = createHeartTexture();

const heartShape = new THREE.Shape();

heartShape.moveTo(0, -0.95);
heartShape.bezierCurveTo(-0.4, -0.55, -2.1, 0.35, -2.1, 1.5);
heartShape.bezierCurveTo(-2.1, 2.8, -0.6, 3.0, 0, 1.9);
heartShape.bezierCurveTo(0.6, 3.0, 2.1, 2.8, 2.1, 1.5);
heartShape.bezierCurveTo(2.1, 0.35, 0.4, -0.55, 0, -0.95);

const geometry = new THREE.ShapeGeometry(heartShape, 64);

const frontMaterial = new THREE.MeshBasicMaterial({
  map: frontTexture,
  transparent: true,
  side: THREE.DoubleSide,
  depthWrite: true
});

const frontHeart = new THREE.Mesh(geometry, frontMaterial);
frontHeart.scale.set(3.7, 3.7, 1);
frontHeart.position.z = 0.35;
heartGroup.add(frontHeart);

const backMaterial = new THREE.MeshBasicMaterial({
  map: backTexture,
  transparent: true,
  side: THREE.DoubleSide,
  depthWrite: true
});

const backHeart = new THREE.Mesh(geometry.clone(), backMaterial);
backHeart.scale.set(-3.7, 3.7, 1);
backHeart.position.z = -0.35;
heartGroup.add(backHeart);

// Yan yüzeylerde dönen pembe yazılar
const sideWords = [];
const sideCanvas = document.createElement("canvas");
sideCanvas.width = 512;
sideCanvas.height = 128;

const sideCtx = sideCanvas.getContext("2d");
sideCtx.clearRect(0, 0, 512, 128);
sideCtx.font = "bold 52px Arial";
sideCtx.fillStyle = pink;
sideCtx.textAlign = "center";
sideCtx.textBaseline = "middle";
sideCtx.shadowColor = pink;
sideCtx.shadowBlur = 8;
sideCtx.fillText("I LOVE YOU  •  TE AMO  •  JE T'AIME", 256, 64);

const sideTexture = new THREE.CanvasTexture(sideCanvas);
sideTexture.colorSpace = THREE.SRGBColorSpace;

const sideMaterial = new THREE.MeshBasicMaterial({
  map: sideTexture,
  transparent: true,
  side: THREE.DoubleSide
});

// Kalbin çevresine çok sayıda yazı yerleştir
const sideCount = 420;

for (let i = 0; i < sideCount; i++) {
  const t = (i / sideCount) * Math.PI * 2;
  const p = heartPoint(t);

  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.75, 0.2),
    sideMaterial
  );

  mesh.position.set(
    p.x * 7.4,
    p.y * 7.4,
    Math.sin(t) * 0.22
  );

  mesh.rotation.z = Math.atan2(p.y, p.x);
  heartGroup.add(mesh);
  sideWords.push(mesh);
}

// Işık
scene.add(new THREE.AmbientLight(0xffffff, 1));

const light = new THREE.PointLight(0xffffff, 2);
light.position.set(0, 5, 10);
scene.add(light);

// Döndürme ve dokunmatik kontrol
let isDragging = false;
let previousX = 0;
let previousY = 0;
let rotationSpeed = 0.004;
let autoRotate = true;

renderer.domElement.addEventListener("pointerdown", (event) => {
  isDragging = true;
  previousX = event.clientX;
  previousY = event.clientY;
  renderer.domElement.setPointerCapture(event.pointerId);
});

renderer.domElement.addEventListener("pointermove", (event) => {
  if (!isDragging) return;

  const dx = event.clientX - previousX;
  const dy = event.clientY - previousY;

  heartGroup.rotation.y += dx * 0.008;
  heartGroup.rotation.x += dy * 0.008;

  previousX = event.clientX;
  previousY = event.clientY;
});

renderer.domElement.addEventListener("pointerup", () => {
  isDragging = false;
});

renderer.domElement.addEventListener("pointercancel", () => {
  isDragging = false;
});

const rotateButton = document.getElementById("rotate-button");

if (rotateButton) {
  rotateButton.addEventListener("click", () => {
    autoRotate = !autoRotate;
    rotateButton.textContent = autoRotate
      ? "Pause Rotation"
      : "Start Rotation";
  });
}

// Yıldızlar
const stars = document.getElementById("stars");

if (stars) {
  for (let i = 0; i < 130; i++) {
    const star = document.createElement("span");

    star.style.position = "absolute";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.width = Math.random() * 3 + 1 + "px";
    star.style.height = star.style.width;
    star.style.borderRadius = "50%";
    star.style.background = "white";
    star.style.boxShadow = "0 0 7px white";
    star.style.opacity = Math.random() * 0.8 + 0.2;

    stars.appendChild(star);
  }
}

// Sağ üst köşedeki sabit yazı
let loveLabel = document.getElementById("love-label");

if (!loveLabel) {
  loveLabel = document.createElement("div");
  loveLabel.id = "love-label";
  document.body.appendChild(loveLabel);
}

loveLabel.textContent = "TE AMO ANA";

Object.assign(loveLabel.style, {
  position: "fixed",
  top: "20px",
  right: "20px",
  zIndex: "10",
  color: pink,
  fontSize: "clamp(18px, 3vw, 30px)",
  fontWeight: "bold",
  fontFamily: "Arial, sans-serif",
  textShadow: "0 0 12px #ff69b4",
  pointerEvents: "none"
});

// Ekran boyutuna uyum
function resize() {
  const width = container.clientWidth;
  const height = container.clientHeight;

  if (!width || !height) return;

  camera.aspect = width / height;
  camera.position.z = width < 600 ? 27 : 23;
  camera.updateProjectionMatrix();

  renderer.setSize(width, height);
}

window.addEventListener("resize", resize);
resize();

// Animasyon
function animate() {
  requestAnimationFrame(animate);

  if (autoRotate && !isDragging) {
    heartGroup.rotation.y += rotationSpeed;
  }

  renderer.render(scene, camera);
}

animate();

if (loading) {
  loading.style.display = "none";
}

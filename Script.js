
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

// 110 LANGUAGES OF LOVE
const loveWords = [
    "I LOVE YOU", "SENİ SEVİYORUM", "JE T'AIME",
    "TE AMO", "ICH LIEBE DICH", "TI AMO",
    "EU TE AMO", "Я ТЕБЯ ЛЮБЛЮ", "愛してる",
    "사랑해", "我爱你", "我愛你",
    "أحبك", "אני אוהב אותך", "मैं तुमसे प्यार करता हूँ",
    "আমি তোমাকে ভালোবাসি", "நான் உன்னை காதலிக்கிறேன்",
    "நான் உன்னை நேசிக்கிறேன்", "நான் உன்னை காதலிக்கிறேன்",
    "ผมรักคุณ", "ฉันรักคุณ", "Mahal kita",
    "Aku cinta kamu", "Saya cinta kamu", "Te iubesc",
    "Kocham cię", "Miluji tě", "Ľúbim ťa",
    "Szeretlek", "Ljubim te", "Volim te",
    "Я кохаю тебе", "Я цябе кахаю", "Обичам те",
    "Σ' αγαπώ", "Te iubesc", "Ik hou van jou",
    "Jeg elsker dig", "Jeg elsker deg", "Jag älskar dig",
    "Rakastan sinua", "Ég elska þig", "Ek is lief vir jou",
    "Ma armastan sind", "Es tevi mīlu", "Aš tave myliu",
    "Maite zaitut", "Ti tengu caru", "T'estimo",
    "Eu te amo", "Te quiero", "T'estimo molt",
    "Aloha wau iā ʻoe", "Aroha ahau ki a koe",
    "Ou te alofa ia te oe", "A hụrụ m gị n'anya",
    "Mo nifẹ rẹ", "Ngiyakuthanda", "Ke a go rata",
    "Ndagukunda", "Nakupenda", "Ninakupenda",
    "Waan ku jeclahay", "እወድሃለሁ", "እወድሻለሁ",
    "Naku penda", "Mwen renmen ou", "Mi amas vin",
    "Ik hou van jou", "M'encanta tu", "Te dua",
    "Ana behibak", "Ana behibek", "Ami tomake bhalobashi",
    "Main tumse mohabbat karta hoon", "Nenu ninnu premistunnanu",
    "Naan unnai kaadhalikkiren", "Enikku ninne ishtamanu",
    "Naan unnai nesikkiren", "Tora dust daram",
    "Man tu-ra doost daram", "Mujhe tumse pyar hai",
    "Ma timilai maya garchu", "Ma tapailai maya garchu",
    "Kuv hlub koj", "Chan rak khun", "Phom rak khun",
    "Kuv hlub koj", "Tôi yêu bạn", "Anh yêu em",
    "Em yêu anh", "Aku tresna karo kowe", "Mahal kita",
    "Gihigugma tika", "Palangga ta ka", "Ay-ayaten ka",
    "Hu guaiya di", "Wa ku munta", "Mi ta stimabo",
    "Te quiero mucho", "Amo-te", "Eu amo-te",
    "Mən səni sevirəm", "Seni süýýärin", "Мен сені сүйемін",
    "Мен сени сүйөм", "Мин сине яратам", "Мин һине яратам",
    "Mən səni çox sevirəm", "Ես քեզ սիրում եմ",
    "მიყვარხარ", "მე შენ მიყვარხარ", "Volim te puno",
    "Ljubim te", "Obicham te", "Miluji tě",
    "Te iubesc mult", "Jeg elsker deg høyt", "I love you forever"
];

// SCENE
const container = document.getElementById("heart-container");

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    45,
    container.clientWidth / container.clientHeight,
    0.1,
    1000
);

camera.position.z = 24;

const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setClearColor(0x000000, 0);

container.appendChild(renderer.domElement);

// HEART GROUP
const heart = new THREE.Group();
scene.add(heart);

// HEART SHAPE
function heartPoint(t, scale) {
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y =
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t);

    return new THREE.Vector3(
        x * scale * 0.42,
        y * scale * 0.42,
        0
    );
}

// CREATE TEXT TEXTURE
function createTextTexture(text) {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 128;

    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, 512, 128);

    ctx.font = "bold 48px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.shadowColor = "#ff1493";
    ctx.shadowBlur = 20;
    ctx.fillStyle = "#ffb6dc";

    ctx.fillText(text, 256, 64);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;

    return texture;
}

// ADD LOVE WORDS TO HEART
loveWords.forEach((word, index) => {

    const t = (index / loveWords.length) * Math.PI * 2;

    const ring = [0.76, 0.88, 1.0][index % 3];

    const position = heartPoint(t, ring);

    const texture = createTextTexture(word);

    const material = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false
    });

    const geometry = new THREE.PlaneGeometry(1.35, 0.34);

    // FRONT SURFACE
    const frontText = new THREE.Mesh(geometry, material);

    frontText.position.set(
        position.x,
        position.y,
        0.65
    );

    heart.add(frontText);

    // BACK SURFACE
    const backMaterial = material.clone();

    const backText = new THREE.Mesh(
        geometry.clone(),
        backMaterial
    );

    backText.position.set(
        position.x,
        position.y,
        -0.65
    );

    backText.rotation.y = Math.PI;

    heart.add(backText);
});

// GLOWING HEART LIGHT
const pointLight = new THREE.PointLight(
    0xff1493,
    3,
    40
);

pointLight.position.set(0, 0, 8);
scene.add(pointLight);

// STARS
const starGeometry = new THREE.BufferGeometry();
const starPositions = [];

for (let i = 0; i < 500; i++) {
    starPositions.push(
        (Math.random() - 0.5) * 60,
        (Math.random() - 0.5) * 60,
        (Math.random() - 0.5) * 30
    );
}

starGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(starPositions, 3)
);

const starMaterial = new THREE.PointsMaterial({
    color: 0xffb6dc,
    size: 0.07
});

const stars = new THREE.Points(
    starGeometry,
    starMaterial
);

scene.add(stars);

// ROTATION
let rotating = true;

const button = document.getElementById("rotate-button");

button.addEventListener("click", () => {
    rotating = !rotating;

    button.textContent = rotating
        ? "Pause Rotation"
        : "Start Rotation";
});

// TOUCH AND MOUSE CONTROL
let dragging = false;
let previousX = 0;
let previousY = 0;

renderer.domElement.addEventListener("pointerdown", (event) => {
    dragging = true;
    previousX = event.clientX;
    previousY = event.clientY;
    renderer.domElement.setPointerCapture(event.pointerId);
});

renderer.domElement.addEventListener("pointermove", (event) => {
    if (!dragging) return;

    const dx = event.clientX - previousX;
    const dy = event.clientY - previousY;

    heart.rotation.y += dx * 0.008;
    heart.rotation.x += dy * 0.008;

    previousX = event.clientX;
    previousY = event.clientY;
});

renderer.domElement.addEventListener("pointerup", () => {
    dragging = false;
});

renderer.domElement.addEventListener("pointercancel", () => {
    dragging = false;
});

// RESPONSIVE SCREEN
window.addEventListener("resize", () => {

    camera.aspect =
        container.clientWidth / container.clientHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
        container.clientWidth,
        container.clientHeight
    );
});

// ANIMATION
function animate() {
    requestAnimationFrame(animate);

    if (rotating && !dragging) {
        heart.rotation.y += 0.003;
    }

    stars.rotation.y += 0.0002;

    renderer.render(scene, camera);
}

animate();

// FINISH LOADING
document.getElementById("loading").style.display = "none";

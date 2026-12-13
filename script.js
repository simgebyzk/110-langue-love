
async function startProject() {
    const loading = document.getElementById("loading");
    const container = document.getElementById("heart-container");

    try {
        const THREE = await import(
            "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js"
        );

        // LOVE WORDS
        const loveWords = [
            "I LOVE YOU", "SENİ SEVİYORUM", "JE T'AIME",
            "TE AMO", "ICH LIEBE DICH", "TI AMO",
            "EU TE AMO", "Я ТЕБЯ ЛЮБЛЮ", "愛してる",
            "사랑해", "我爱你", "我愛你", "أحبك",
            "אני אוהב אותך", "मैं तुमसे प्यार करता हूँ",
            "আমি তোমাকে ভালোবাসি", "ฉันรักคุณ",
            "Mahal kita", "Aku cinta kamu", "Saya cinta kamu",
            "Te iubesc", "Kocham cię", "Miluji tě",
            "Ľúbim ťa", "Szeretlek", "Ljubim te",
            "Volim te", "Я кохаю тебе", "Обичам те",
            "Σ' αγαπώ", "Ik hou van jou", "Jeg elsker dig",
            "Jeg elsker deg", "Jag älskar dig",
            "Rakastan sinua", "Ég elska þig",
            "Ek is lief vir jou", "Ma armastan sind",
            "Es tevi mīlu", "Aš tave myliu",
            "Maite zaitut", "T'estimo", "Aroha ahau ki a koe",
            "Ou te alofa ia te oe", "Mo nifẹ rẹ",
            "Ngiyakuthanda", "Ke a go rata", "Ndagukunda",
            "Nakupenda", "Waan ku jeclahay", "Mwen renmen ou",
            "Mi amas vin", "Amo-te", "Mən səni sevirəm",
            "Мен сені сүйемін", "Ես քեզ սիրում եմ",
            "მიყვარხარ", "Tôi yêu bạn", "Anh yêu em",
            "Em yêu anh", "Kuv hlub koj",
            "Main tumse pyar karta hoon",
            "Main tumse pyar karti hoon",
            "Nenu ninnu premistunnanu",
            "Naan unnai kaadhalikkiren",
            "Enikku ninne ishtamanu",
            "Ma timilai maya garchu",
            "Tora dust daram", "Mujhe tumse pyar hai",
            "Gihigugma tika", "Palangga ta ka",
            "Ay-ayaten ka", "Te quiero",
            "Te quiero mucho", "Eu amo-te",
            "Volim te puno", "Te dua",
            "Ana behibak", "Ana behibek",
            "Ami tomake bhalobashi",
            "Mahal na mahal kita", "Ti amo tanto",
            "Je t'adore", "Ich hab dich lieb",
            "Kocham cię bardzo", "Miluji tě moc",
            "Te iubesc mult", "Inħobbok",
            "Te quiero siempre", "Mi corazón es tuyo",
            "Forever yours", "Only you",
            "My heart is yours", "Endless love",
            "Love you always", "You are my love",
            "You are special", "My forever",
            "I love you forever", "You mean everything",
            "Seni çok seviyorum", "Seni seviyorum aşkım",
            "Je t'aime beaucoup", "Ti voglio bene",
            "Te amo mucho", "Ich liebe dich sehr",
            "愛してます", "사랑해요",
            "我愛你", "我爱你",
            "Nakupenda sana", "Ngiyakuthanda kakhulu",
            "Miluji tě", "Ljubim te"
        ];

        // SCENE
        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(
            45,
            container.clientWidth / container.clientHeight,
            0.1,
            1000
        );

        const mobile = container.clientWidth < 700;

        camera.position.set(0, 0, mobile ? 27 : 22);

        const renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true,
            powerPreference: "default"
        });

        renderer.setPixelRatio(
            Math.min(window.devicePixelRatio || 1, 1.5)
        );

        renderer.setSize(
            container.clientWidth,
            container.clientHeight
        );

        renderer.setClearColor(0x000000, 0);
        renderer.domElement.style.touchAction = "none";

        container.appendChild(renderer.domElement);

        // HEART GROUP
        const heart = new THREE.Group();
        scene.add(heart);

        // HEART MATHEMATICAL SHAPE
        function heartPoint(t, scale = 1) {
            const x = 16 * Math.pow(Math.sin(t), 3);

            const y =
                13 * Math.cos(t) -
                5 * Math.cos(2 * t) -
                2 * Math.cos(3 * t) -
                Math.cos(4 * t);

            return {
                x: x * 0.42 * scale,
                y: y * 0.42 * scale
            };
        }

        // CREATE HEART POLYGONS
        function createHeartPolygon(scale) {
            const polygon = [];

            for (let i = 0; i < 500; i++) {
                const point = heartPoint(
                    (i / 500) * Math.PI * 2,
                    scale
                );

                polygon.push(point);
            }

            return polygon;
        }

        const outerHeart = createHeartPolygon(1);
        const innerHeart = createHeartPolygon(0.72);

        // CHECK IF POINT IS INSIDE HEART
        function insidePolygon(x, y, polygon) {
            let inside = false;

            for (
                let i = 0, j = polygon.length - 1;
                i < polygon.length;
                j = i++
            ) {
                const a = polygon[i];
                const b = polygon[j];

                const intersect =
                    ((a.y > y) !== (b.y > y)) &&
                    (x <
                        ((b.x - a.x) * (y - a.y)) /
                        (b.y - a.y) + a.x);

                if (intersect) {
                    inside = !inside;
                }
            }

            return inside;
        }

        // CREATE TEXT TEXTURE
        function createTextTexture(text) {
            const canvas = document.createElement("canvas");

            canvas.width = 512;
            canvas.height = 128;

            const ctx = canvas.getContext("2d");

            ctx.clearRect(0, 0, 512, 128);

            let fontSize = 62;

            do {
                ctx.font = `bold ${fontSize}px Arial`;
                fontSize -= 2;
            } while (
                ctx.measureText(text).width > 480 &&
                fontSize > 17
            );

            ctx.font = `bold ${Math.max(fontSize, 17)}px Arial`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";

            ctx.shadowColor = "#ff1493";
            ctx.shadowBlur = 18;

            ctx.fillStyle = "#ffb6dc";

            ctx.fillText(text, 256, 64);

            const texture = new THREE.CanvasTexture(canvas);

            texture.colorSpace = THREE.SRGBColorSpace;

            return texture;
        }

        // TEXT GEOMETRY
        const textWidth = 1.85;
        const textHeight = 0.38;

        const textGeometry = new THREE.PlaneGeometry(
            textWidth,
            textHeight
        );

        // TEXT MATERIAL CACHE
        const textureCache = new Map();

        function getMaterial(word) {
            if (!textureCache.has(word)) {
                const texture = createTextTexture(word);

                const material = new THREE.MeshBasicMaterial({
                    map: texture,
                    transparent: true,
                    side: THREE.DoubleSide,
                    depthWrite: false
                });

                textureCache.set(word, material);
            }

            return textureCache.get(word);
        }

        // FILL HEART WITH WORDS
        let wordIndex = 0;

        const xStep = 1.95;
        const yStep = 0.48;

        for (let y = -5.3; y <= 5.3; y += yStep) {

            for (let x = -6.4; x <= 6.4; x += xStep) {

                const inOuter = insidePolygon(
                    x,
                    y,
                    outerHeart
                );

                const inInner = insidePolygon(
                    x,
                    y,
                    innerHeart
                );

                // ONLY THE HEART-SHAPED BAND
                if (inOuter && !inInner) {

                    const word =
                        loveWords[wordIndex % loveWords.length];

                    const material = getMaterial(word);

                    // FRONT TEXT
                    const frontText = new THREE.Mesh(
                        textGeometry,
                        material
                    );

                    frontText.position.set(
                        x,
                        y,
                        0.7
                    );

                    heart.add(frontText);

                    // BACK TEXT
                    const backText = new THREE.Mesh(
                        textGeometry,
                        material
                    );

                    backText.position.set(
                        x,
                        y,
                        -0.7
                    );

                    backText.rotation.y = Math.PI;

                    heart.add(backText);

                    wordIndex++;
                }
            }
        }

        // SOFT PINK GLOW
        const glow = new THREE.PointLight(
            0xff1493,
            3,
            40
        );

        glow.position.set(0, 0, 8);

        scene.add(glow);

        scene.add(
            new THREE.AmbientLight(0xffffff, 0.8)
        );

        // STARS
        const starPositions = [];

        for (let i = 0; i < 500; i++) {
            starPositions.push(
                (Math.random() - 0.5) * 55,
                (Math.random() - 0.5) * 45,
                (Math.random() - 0.5) * 30
            );
        }

        const starGeometry = new THREE.BufferGeometry();

        starGeometry.setAttribute(
            "position",
            new THREE.Float32BufferAttribute(
                starPositions,
                3
            )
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

        // ROTATION BUTTON
        let rotating = true;

        const button = document.getElementById(
            "rotate-button"
        );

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

        renderer.domElement.addEventListener(
            "pointerdown",
            event => {

                dragging = true;

                previousX = event.clientX;
                previousY = event.clientY;

                renderer.domElement.setPointerCapture(
                    event.pointerId
                );
            }
        );

        renderer.domElement.addEventListener(
            "pointermove",
            event => {

                if (!dragging) return;

                const dx = event.clientX - previousX;
                const dy = event.clientY - previousY;

                heart.rotation.y += dx * 0.008;
                heart.rotation.x += dy * 0.008;

                previousX = event.clientX;
                previousY = event.clientY;
            }
        );

        function stopDragging() {
            dragging = false;
        }

        renderer.domElement.addEventListener(
            "pointerup",
            stopDragging
        );

        renderer.domElement.addEventListener(
            "pointercancel",
            stopDragging
        );

        // RESPONSIVE SCREEN
        function resize() {
            const width = container.clientWidth;
            const height = container.clientHeight;

            if (!width || !height) return;

            camera.aspect = width / height;

            camera.position.z =
                width < 700 ? 27 : 22;

            camera.updateProjectionMatrix();

            renderer.setSize(width, height);
        }

        window.addEventListener("resize", resize);

        if (window.ResizeObserver) {
            const observer = new ResizeObserver(resize);
            observer.observe(container);
        }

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

        // REMOVE LOADING SCREEN
        loading.style.display = "none";

        console.log(
            "Heart created! Text count:",
            wordIndex
        );

    } catch (error) {

        console.error("3D Heart Error:", error);

        loading.classList.add("error");

        loading.textContent =
            "Heart could not load. Please refresh the page and check your internet connection.";
    }
}

startProject();

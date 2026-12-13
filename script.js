
async function startProject() {
    const loading = document.getElementById("loading");
    const container = document.getElementById("heart-container");

    try {
        const THREE = await import(
            "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js"
        );

        // =====================================
        // LOVE WORDS
        // =====================================

        const loveWords = [
            "SENİ SEVİYORUM", "I LOVE YOU", "TE AMO",
            "JE T'AIME", "ICH LIEBE DICH", "TI AMO",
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
            "Nakupenda sana", "Ngiyakuthanda kakhulu"
        ];

        // =====================================
        // SCENE
        // =====================================

        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(
            40,
            container.clientWidth / container.clientHeight,
            0.1,
            1000
        );

        camera.position.set(0, 0, 20);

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

        // =====================================
        // HEART SHAPE
        // =====================================

        function heartPoint(t, scale = 1) {
            return {
                x: 16 * Math.pow(Math.sin(t), 3) * 0.42 * scale,

                y: (
                    13 * Math.cos(t)
                    - 5 * Math.cos(2 * t)
                    - 2 * Math.cos(3 * t)
                    - Math.cos(4 * t)
                ) * 0.42 * scale
            };
        }

        const heart = new THREE.Group();
        scene.add(heart);

        // =====================================
        // TEXTURE CACHE
        // =====================================

        const textureCache = new Map();

        function getTextTexture(word) {
            if (textureCache.has(word)) {
                return textureCache.get(word);
            }

            const canvas = document.createElement("canvas");
            canvas.width = 512;
            canvas.height = 128;

            const ctx = canvas.getContext("2d");

            ctx.clearRect(0, 0, 512, 128);
            ctx.font = "bold 48px Arial";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillStyle = "#ffffff";

            ctx.fillText(word, 256, 64, 500);

            const texture = new THREE.CanvasTexture(canvas);
            texture.colorSpace = THREE.SRGBColorSpace;

            textureCache.set(word, texture);

            return texture;
        }

        // =====================================
        // CREATE TEXT MESH
        // =====================================

        function addWord(
            word,
            x,
            y,
            z,
            width,
            height,
            rotationY = 0
        ) {
            const texture = getTextTexture(word);

            const geometry = new THREE.PlaneGeometry(
                width,
                height
            );

            const material = new THREE.MeshBasicMaterial({
                map: texture,
                transparent: true,
                side: THREE.DoubleSide,
                depthWrite: false
            });

            const mesh = new THREE.Mesh(
                geometry,
                material
            );

            mesh.position.set(x, y, z);
            mesh.rotation.y = rotationY;

            heart.add(mesh);

            return mesh;
        }

        // =====================================
        // HEART AREA
        // NO EMPTY CENTER
        // =====================================

        const shapeCanvas = document.createElement("canvas");

        shapeCanvas.width = 1200;
        shapeCanvas.height = 1100;

        const shapeCtx = shapeCanvas.getContext("2d");

        function makePath(scale) {
            const path = new Path2D();

            for (let i = 0; i <= 500; i++) {
                const t = (i / 500) * Math.PI * 2;
                const p = heartPoint(t, scale);

                const x = 600 + p.x * 67;
                const y = 550 - p.y * 67;

                if (i === 0) {
                    path.moveTo(x, y);
                } else {
                    path.lineTo(x, y);
                }
            }

            path.closePath();

            return path;
        }

        const outerPath = makePath(1);

        // Entire heart is filled with words.
        // There is no inner hole.

        function insideHeart(x, y) {
            return shapeCtx.isPointInPath(
                outerPath,
                x,
                y
            );
        }

        // =====================================
        // FRONT AND BACK WORDS
        // =====================================

        let wordIndex = 0;

        for (let y = 80; y < 1050; y += 43) {
            for (let x = 45; x < 1160; x += 145) {

                if (!insideHeart(x, y)) continue;

                const word =
                    loveWords[wordIndex % loveWords.length];

                const worldX = (x - 600) / 80;
                const worldY = (550 - y) / 80;

                // FRONT
                addWord(
                    word,
                    worldX,
                    worldY,
                    0.48,
                    1.75,
                    0.38
                );

                // BACK
                addWord(
                    word,
                    worldX,
                    worldY,
                    -0.48,
                    1.75,
                    0.38,
                    Math.PI
                );

                wordIndex++;
            }
        }

        // =====================================
        // OUTER SIDE SURFACE WORDS
        // =====================================

        function addSideWords() {
            const count = 96;
            const depthRows = 4;

            for (let i = 0; i < count; i++) {
                const t = (i / count) * Math.PI * 2;

                const p = heartPoint(t, 1);
                const next = heartPoint(t + 0.01, 1);

                const x = p.x * 0.84;
                const y = p.y * 0.84;

                const tangent = new THREE.Vector3(
                    next.x - p.x,
                    next.y - p.y,
                    0
                ).normalize();

                const radial = new THREE.Vector3(
                    p.x,
                    p.y,
                    0
                ).normalize();

                const normal = new THREE.Vector3()
                    .crossVectors(tangent, new THREE.Vector3(0, 0, 1))
                    .normalize();

                if (normal.dot(radial) < 0) {
                    tangent.negate();
                    normal.negate();
                }

                const basis = new THREE.Matrix4();

                basis.makeBasis(
                    tangent,
                    new THREE.Vector3(0, 0, 1),
                    normal
                );

                const quaternion = new THREE.Quaternion()
                    .setFromRotationMatrix(basis);

                for (let row = 0; row < depthRows; row++) {
                    const word =
                        loveWords[wordIndex % loveWords.length];

                    const mesh = addWord(
                        word,
                        x,
                        y,
                        -0.36 + row * 0.24,
                        1.55,
                        0.28
                    );

                    mesh.quaternion.copy(quaternion);

                    wordIndex++;
                }
            }
        }

        addSideWords();

        // =====================================
        // STARS
        // =====================================

        const starPositions = [];

        for (let i = 0; i < 500; i++) {
            starPositions.push(
                (Math.random() - 0.5) * 60,
                (Math.random() - 0.5) * 45,
                (Math.random() - 0.5) * 35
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
            color: 0xffffff,
            size: 0.07
        });

        const stars = new THREE.Points(
            starGeometry,
            starMaterial
        );

        scene.add(stars);

        // =====================================
        // TE AMO ANA - TOP RIGHT CORNER
        // =====================================

        const loveLabel = document.createElement("div");

        loveLabel.textContent = "TE AMO ANA";

        loveLabel.style.position = "fixed";
        loveLabel.style.top = "20px";
        loveLabel.style.right = "25px";
        loveLabel.style.zIndex = "1000";
        loveLabel.style.color = "#ffffff";
        loveLabel.style.fontSize = "clamp(16px, 3vw, 24px)";
        loveLabel.style.fontWeight = "bold";
        loveLabel.style.fontFamily = "Arial, sans-serif";
        loveLabel.style.letterSpacing = "2px";
        loveLabel.style.textShadow = "none";
        loveLabel.style.pointerEvents = "none";

        document.body.appendChild(loveLabel);

        // =====================================
        // ROTATION BUTTON
        // =====================================

        let rotating = true;

        const button = document.getElementById(
            "rotate-button"
        );

        if (button) {
            button.addEventListener("click", () => {
                rotating = !rotating;

                button.textContent = rotating
                    ? "Pause Rotation"
                    : "Start Rotation";
            });
        }

        // =====================================
        // TOUCH AND MOUSE
        // =====================================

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

        // =====================================
        // RESPONSIVE SCREEN
        // =====================================

        function resize() {
            const width = container.clientWidth;
            const height = container.clientHeight;

            if (!width || !height) return;

            camera.aspect = width / height;

            camera.position.z =
                width < 700 ? 21 : 19;

            camera.updateProjectionMatrix();

            renderer.setSize(width, height);
        }

        window.addEventListener("resize", resize);

        if (window.ResizeObserver) {
            const observer = new ResizeObserver(resize);
            observer.observe(container);
        }

        // =====================================
        // ANIMATION
        // =====================================

        function animate() {
            requestAnimationFrame(animate);

            if (rotating && !dragging) {
                heart.rotation.y += 0.003;
            }

            stars.rotation.y += 0.0002;

            renderer.render(scene, camera);
        }

        animate();

        loading.style.display = "none";

        console.log("TYPOGRAPHY HEART READY");

    } catch (error) {
        console.error("Heart Error:", error);

        loading.textContent =
            "The heart could not load. Please refresh the page.";
    }
}

startProject();

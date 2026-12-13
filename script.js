
async function startProject() {
    const loading = document.getElementById("loading");
    const container = document.getElementById("heart-container");

    try {
        const THREE = await import(
            "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js"
        );

        const loveWords = [
            "SENİ SEVİYORUM", "I LOVE YOU", "TE AMO",
            "JE T'AIME", "ICH LIEBE DICH", "TI AMO",
            "EU TE AMO", "Я ТЕБЯ ЛЮБЛЮ", "愛してる",
            "사랑해", "我爱你", "我愛你", "أحبك",
            "אני אוהב אותך", "मैं तुमसे प्यार करता हूँ",
            "আমি তোমাকে ভালোবাসি", "ฉันรักคุณ",
            "Mahal kita", "Aku cinta kamu", "Saya cinta kamu",
            "Te iubesc", "Kocham cię", "Miluji tě",
            "Szeretlek", "Ljubim te", "Volim te",
            "Я кохаю тебе", "Обичам те", "Σ' αγαπώ",
            "Ik hou van jou", "Jeg elsker dig",
            "Jag älskar dig", "Rakastan sinua",
            "Ma armastan sind", "Aš tave myliu",
            "Maite zaitut", "T'estimo",
            "Nakupenda", "Waan ku jeclahay",
            "Mi amas vin", "Mən səni sevirəm",
            "Мен сені сүйемін", "მიყვარხარ",
            "Tôi yêu bạn", "Anh yêu em",
            "Kuv hlub koj", "Te quiero",
            "Eu amo-te", "Ami tomake bhalobashi",
            "Ngiyakuthanda", "Mwen renmen ou",
            "Gihigugma tika", "Ay-ayaten ka",
            "Te amo mucho", "Ich liebe dich sehr",
            "Ti voglio bene", "愛してます",
            "사랑해요", "Nakupenda sana"
        ];

        // SCENE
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

        // HEART SHAPE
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

        // HEART DIMENSIONS
        const HEART_WIDTH = 13.44;
        const HEART_HEIGHT = 11.0;
        const HEART_DEPTH = 0.9;

        // =====================================
        // CREATE DENSE TEXT CANVAS
        // =====================================

        function createTextSurface(reverse = false) {
            const canvas = document.createElement("canvas");

            canvas.width = 2400;
            canvas.height = 2200;

            const ctx = canvas.getContext("2d");

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // HEART CLIPPING
            const path = new Path2D();

            for (let i = 0; i <= 800; i++) {
                const t = (i / 800) * Math.PI * 2;
                const p = heartPoint(t);

                const x = 1200 + p.x * 165;
                const y = 1100 - p.y * 165;

                if (i === 0) {
                    path.moveTo(x, y);
                } else {
                    path.lineTo(x, y);
                }
            }

            path.closePath();

            ctx.save();
            ctx.clip(path);

            // DENSE WHITE WORDS
            ctx.fillStyle = "#ffffff";
            ctx.textBaseline = "middle";
            ctx.textAlign = "left";

            let wordIndex = reverse ? 7 : 0;

            const fontSize = 21;
            const rowGap = 23;

            ctx.font = `bold ${fontSize}px Arial`;

            for (let y = 5; y < 2200; y += rowGap) {
                let x = -10;

                // Alternating starting positions
                if (Math.floor(y / rowGap) % 2 === 1) {
                    x = -65;
                }

                while (x < 2410) {
                    const word =
                        loveWords[wordIndex % loveWords.length];

                    ctx.fillText(word, x, y);

                    const wordWidth =
                        ctx.measureText(word).width;

                    x += wordWidth + 9;

                    wordIndex++;
                }
            }

            ctx.restore();

            const texture = new THREE.CanvasTexture(canvas);

            texture.colorSpace = THREE.SRGBColorSpace;
            texture.anisotropy =
                renderer.capabilities.getMaxAnisotropy();

            return texture;
        }

        // =====================================
        // FRONT AND BACK
        // =====================================

        const frontTexture = createTextSurface(false);
        const backTexture = createTextSurface(true);

        const faceGeometry = new THREE.PlaneGeometry(
            HEART_WIDTH,
            HEART_HEIGHT
        );

        const frontMaterial = new THREE.MeshBasicMaterial({
            map: frontTexture,
            transparent: true,
            side: THREE.DoubleSide,
            depthWrite: false
        });

        const backMaterial = new THREE.MeshBasicMaterial({
            map: backTexture,
            transparent: true,
            side: THREE.DoubleSide,
            depthWrite: false
        });

        const front = new THREE.Mesh(
            faceGeometry,
            frontMaterial
        );

        front.position.z = HEART_DEPTH / 2;

        heart.add(front);

        const back = new THREE.Mesh(
            faceGeometry,
            backMaterial
        );

        back.position.z = -HEART_DEPTH / 2;
        back.rotation.y = Math.PI;

        heart.add(back);

        // =====================================
        // SIDE WORDS
        // =====================================

        const sideCanvasCache = new Map();

        function sideTexture(word) {
            if (sideCanvasCache.has(word)) {
                return sideCanvasCache.get(word);
            }

            const canvas = document.createElement("canvas");
            canvas.width = 512;
            canvas.height = 128;

            const ctx = canvas.getContext("2d");

            ctx.clearRect(0, 0, 512, 128);
            ctx.font = "bold 37px Arial";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillStyle = "#ffffff";
            ctx.fillText(word, 256, 64, 500);

            const texture = new THREE.CanvasTexture(canvas);
            texture.colorSpace = THREE.SRGBColorSpace;

            sideCanvasCache.set(word, texture);

            return texture;
        }

        let sideIndex = 0;

        const sideCount = 420;
        const depthRows = 3;

        for (let i = 0; i < sideCount; i++) {
            const t = (i / sideCount) * Math.PI * 2;

            const p = heartPoint(t);
            const next = heartPoint(t + 0.002);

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
                .crossVectors(
                    tangent,
                    new THREE.Vector3(0, 0, 1)
                )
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
                    loveWords[sideIndex % loveWords.length];

                const material = new THREE.MeshBasicMaterial({
                    map: sideTexture(word),
                    transparent: true,
                    side: THREE.DoubleSide,
                    depthWrite: false
                });

                const mesh = new THREE.Mesh(
                    new THREE.PlaneGeometry(0.42, 0.24),
                    material
                );

                mesh.position.set(
                    p.x,
                    p.y,
                    -HEART_DEPTH / 2 + row * 0.45
                );

                mesh.quaternion.copy(quaternion);

                heart.add(mesh);

                sideIndex++;
            }
        }

        // =====================================
        // TE AMO ANA - TOP RIGHT
        // =====================================

        const loveLabel = document.createElement("div");

        loveLabel.textContent = "TE AMO ANA";

        Object.assign(loveLabel.style, {
            position: "fixed",
            top: "20px",
            right: "25px",
            zIndex: "1000",
            color: "#ffffff",
            fontSize: "clamp(16px, 3vw, 24px)",
            fontWeight: "bold",
            fontFamily: "Arial, sans-serif",
            letterSpacing: "2px",
            textShadow: "none",
            pointerEvents: "none"
        });

        document.body.appendChild(loveLabel);

        // =====================================
        // WHITE STARS
        // =====================================

        const starPositions = [];

        for (let i = 0; i < 650; i++) {
            starPositions.push(
                (Math.random() - 0.5) * 60,
                (Math.random() - 0.5) * 45,
                (Math.random() - 0.5) * 35
            );
        }

        const starGeometry = new THREE.BufferGeometry();

        starGeometry.setAttribute(
            "position",
            new THREE.Float32BufferAttribute(starPositions, 3)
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
        // ROTATION
        // =====================================

        let rotating = true;

        const button = document.getElementById("rotate-button");

        if (button) {
            button.addEventListener("click", () => {
                rotating = !rotating;

                button.textContent = rotating
                    ? "Pause Rotation"
                    : "Start Rotation";
            });
        }

        // TOUCH AND MOUSE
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
        // RESPONSIVE
        // =====================================

        function resize() {
            const width = container.clientWidth;
            const height = container.clientHeight;

            if (!width || !height) return;

            camera.aspect = width / height;
            camera.position.z = width < 700 ? 21 : 19;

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

        console.log("DENSE TYPOGRAPHY HEART READY");

    } catch (error) {
        console.error("Heart Error:", error);

        loading.textContent =
            "The heart could not load. Please refresh the page.";
    }
}

startProject();

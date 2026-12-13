
async function startProject() {
    const loading = document.getElementById("loading");
    const container = document.getElementById("heart-container");

    try {
        const THREE = await import(
            "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js"
        );

        // =====================================
        // 110 LANGUAGES OF LOVE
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

        // =====================================
        // CANVAS TYPOGRAPHY HEART
        // =====================================

        function createHeartCanvas() {
            const canvas = document.createElement("canvas");

            canvas.width = 1200;
            canvas.height = 1100;

            const ctx = canvas.getContext("2d");

            const centerX = 600;
            const centerY = 550;
            const scale = 67;

            function makePath(size) {
                const path = new Path2D();

                for (let i = 0; i <= 500; i++) {
                    const t = (i / 500) * Math.PI * 2;

                    const p = heartPoint(t, size);

                    const x = centerX + p.x * scale;
                    const y = centerY - p.y * scale;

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
            const innerPath = makePath(0.56);

            // TRANSPARENT BACKGROUND
            ctx.clearRect(0, 0, 1200, 1100);

            // CLIP TO HEART SHAPE
            ctx.save();

            ctx.clip(outerPath);

            // TYPOGRAPHY STYLE
            ctx.textBaseline = "middle";
            ctx.font = "bold 25px Arial";

            ctx.fillStyle = "#ff9bd5";

            ctx.shadowColor = "#ff1493";
            ctx.shadowBlur = 12;

            // FILL THE HEART WITH WORDS
            let wordIndex = 0;

            for (let y = 80; y < 1050; y += 33) {

                let x = 5;

                while (x < 1195) {

                    const word =
                        loveWords[wordIndex % loveWords.length];

                    ctx.font = "bold 25px Arial";

                    ctx.fillText(word, x, y);

                    const width =
                        ctx.measureText(word).width;

                    x += width + 16;

                    wordIndex++;
                }
            }

            // REMOVE CENTER TO CREATE HOLLOW HEART
            ctx.globalCompositeOperation = "destination-out";

            ctx.shadowBlur = 0;

            ctx.fillStyle = "#000000";

            ctx.fill(innerPath);

            ctx.restore();

            // =================================
            // CENTER MESSAGE: TE AMO ANA
            // =================================

            ctx.save();

            ctx.textAlign = "center";
            ctx.textBaseline = "middle";

            ctx.font = "bold 75px Arial";

            ctx.shadowColor = "#ff1493";
            ctx.shadowBlur = 30;

            ctx.fillStyle = "#ffb6dc";

            ctx.fillText(
                "TE AMO ANA",
                centerX,
                centerY
            );

            ctx.restore();

            return canvas;
        }

        // =====================================
        // TEXTURE
        // =====================================

        const heartCanvas = createHeartCanvas();

        const heartTexture = new THREE.CanvasTexture(
            heartCanvas
        );

        heartTexture.colorSpace = THREE.SRGBColorSpace;
        heartTexture.anisotropy =
            renderer.capabilities.getMaxAnisotropy();

        // =====================================
        // 3D HEART GROUP
        // =====================================

        const heart = new THREE.Group();

        scene.add(heart);

        const heartWidth = 15;
        const heartHeight = 13.75;
        const depth = 0.85;

        // FRONT SURFACE
        const frontGeometry = new THREE.PlaneGeometry(
            heartWidth,
            heartHeight
        );

        const frontMaterial = new THREE.MeshBasicMaterial({
            map: heartTexture,
            transparent: true,
            side: THREE.DoubleSide,
            depthWrite: false
        });

        const front = new THREE.Mesh(
            frontGeometry,
            frontMaterial
        );

        front.position.z = depth / 2 + 0.01;

        heart.add(front);

        // BACK SURFACE
        const back = new THREE.Mesh(
            frontGeometry,
            frontMaterial
        );

        back.position.z = -depth / 2 - 0.01;

        back.rotation.y = Math.PI;

        heart.add(back);

        // =====================================
        // 3D HEART BODY
        // =====================================

        function createShape(scale, reverse = false) {
            const shape = new THREE.Shape();

            const count = 500;

            for (let i = 0; i <= count; i++) {

                const t = (
                    (reverse ? -i : i) / count
                ) * Math.PI * 2;

                const p = heartPoint(t, scale);

                if (i === 0) {
                    shape.moveTo(p.x, p.y);
                } else {
                    shape.lineTo(p.x, p.y);
                }
            }

            shape.closePath();

            return shape;
        }

        const bodyShape = createShape(1);

        const holeShape = createShape(0.56, true);

        bodyShape.holes.push(holeShape);

        const bodyGeometry = new THREE.ExtrudeGeometry(
            bodyShape,
            {
                depth: depth,
                bevelEnabled: true,
                bevelSegments: 2,
                bevelSize: 0.035,
                bevelThickness: 0.035,
                curveSegments: 80
            }
        );

        const bodyMaterial = new THREE.MeshBasicMaterial({
            color: 0x9b145c,
            transparent: true,
            opacity: 0.35,
            side: THREE.DoubleSide
        });

        const body = new THREE.Mesh(
            bodyGeometry,
            bodyMaterial
        );

        body.position.z = -depth / 2;

        heart.add(body);

        // =====================================
        // LIGHTS
        // =====================================

        scene.add(
            new THREE.AmbientLight(0xffffff, 1)
        );

        const pinkLight = new THREE.PointLight(
            0xff1493,
            5,
            50
        );

        pinkLight.position.set(0, 3, 8);

        scene.add(pinkLight);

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
            color: 0xffb6dc,
            size: 0.07
        });

        const stars = new THREE.Points(
            starGeometry,
            starMaterial
        );

        scene.add(stars);

        // =====================================
        // ROTATION BUTTON
        // =====================================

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

        // =====================================
        // TOUCH AND MOUSE CONTROL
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

        // =====================================
        // FINISH
        // =====================================

        loading.style.display = "none";

        console.log("3D TYPOGRAPHY HEART READY");

    } catch (error) {

        console.error("Heart Error:", error);

        loading.classList.add("error");

        loading.textContent =
            "The heart could not load. Please refresh the page.";
    }
}

startProject();

        

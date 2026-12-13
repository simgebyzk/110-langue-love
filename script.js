
async function startProject() {
    const loading = document.getElementById("loading");
    const container = document.getElementById("heart-container");

    try {
        const THREE = await import(
            "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js"
        );

        // 110 LANGUAGES OF LOVE
        const loveWords = [
            "I LOVE YOU", "SENİ SEVİYORUM", "JE T'AIME",
            "TE AMO", "ICH LIEBE DICH", "TI AMO",
            "EU TE AMO", "Я ТЕБЯ ЛЮБЛЮ", "愛してる",
            "사랑해", "我爱你", "我愛你",
            "أحبك", "אני אוהב אותך", "मैं तुमसे प्यार करता हूँ",
            "আমি তোমাকে ভালোবাসি", "நான் உன்னை காதலிக்கிறேன்",
            "ฉันรักคุณ", "ผมรักคุณ", "Mahal kita",
            "Aku cinta kamu", "Saya cinta kamu", "Te iubesc",
            "Kocham cię", "Miluji tě", "Ľúbim ťa",
            "Szeretlek", "Ljubim te", "Volim te",
            "Я кохаю тебе", "Я цябе кахаю", "Обичам те",
            "Σ' αγαπώ", "Ik hou van jou", "Jeg elsker dig",
            "Jeg elsker deg", "Jag älskar dig", "Rakastan sinua",
            "Ég elska þig", "Ek is lief vir jou",
            "Ma armastan sind", "Es tevi mīlu",
            "Aš tave myliu", "Maite zaitut", "T'estimo",
            "Aroha ahau ki a koe", "Ou te alofa ia te oe",
            "Mo nifẹ rẹ", "Ngiyakuthanda", "Ke a go rata",
            "Ndagukunda", "Nakupenda", "Ninakupenda",
            "Waan ku jeclahay", "እወድሃለሁ",
            "Mwen renmen ou", "Mi amas vin",
            "Amo-te", "Mən səni sevirəm",
            "Мен сені сүйемін", "Ես քեզ սիրում եմ",
            "მიყვარხარ", "Tôi yêu bạn", "Anh yêu em",
            "Em yêu anh", "ฉันรักเธอ", "Kuv hlub koj",
            "Main tumse pyar karta hoon",
            "Main tumse pyar karti hoon",
            "Nenu ninnu premistunnanu",
            "Naan unnai kaadhalikkiren",
            "Enikku ninne ishtamanu",
            "Ma timilai maya garchu",
            "Tora dust daram", "Man tu-ra doost daram",
            "Mujhe tumse pyar hai",
            "Gihigugma tika", "Palangga ta ka",
            "Ay-ayaten ka", "Te quiero",
            "Te quiero mucho", "Eu amo-te",
            "Volim te puno", "Te dua",
            "Ana behibak", "Ana behibek",
            "Ami tomake bhalobashi",
            "Naan unnai nesikkiren",
            "Mahal na mahal kita",
            "S'agapó", "Ti amo tanto",
            "Je t'adore", "Ich hab dich lieb",
            "Ik hou van jou", "Kocham cię bardzo",
            "Miluji tě moc", "Ljubim te puno",
            "Te iubesc mult", "Aš tave myliu",
            "Inħobbok", "Inħobbok ħafna",
            "Mi amas vin", "Te dua shumë",
            "T'estimo molt", "Ya tebya lyublyu",
            "Seni çok seviyorum", "I love you forever",
            "You are my love", "Forever yours",
            "My heart is yours", "Only you",
            "Endless love", "My one and only",
            "Love you always", "You are special",
            "You mean everything to me", "My forever"
        ];

        // SCENE
        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(
            45,
            container.clientWidth / container.clientHeight,
            0.1,
            1000
        );

        const getCameraDistance = () => {
            return container.clientWidth < 700 ? 34 : 25;
        };

        camera.position.set(0, 0, getCameraDistance());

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
        renderer.domElement.style.display = "block";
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

            return new THREE.Vector3(
                x * 0.42 * scale,
                y * 0.42 * scale,
                0
            );
        }

        // CREATE TEXTURE
        function createTextTexture(text) {
            const canvas = document.createElement("canvas");

            canvas.width = 512;
            canvas.height = 128;

            const ctx = canvas.getContext("2d");

            ctx.clearRect(0, 0, 512, 128);

            let fontSize = 48;

            do {
                ctx.font = `bold ${fontSize}px Arial`;
                fontSize -= 2;
            } while (
                ctx.measureText(text).width > 470 &&
                fontSize > 16
            );

            ctx.textAlign = "center";
            ctx.textBaseline = "middle";

            ctx.shadowColor = "#ff1493";
            ctx.shadowBlur = 22;

            ctx.fillStyle = "#ffb6dc";

            ctx.fillText(text, 256, 64);

            const texture = new THREE.CanvasTexture(canvas);

            texture.colorSpace = THREE.SRGBColorSpace;
            texture.needsUpdate = true;

            return texture;
        }

        // HEART TEXT MATERIAL
        const textGeometry = new THREE.PlaneGeometry(0.85, 0.22);

        // ADD TEXT AROUND HEART OUTLINE
        loveWords.forEach((word, index) => {

            const t =
                (index / loveWords.length) *
                Math.PI * 2;

            const position = heartPoint(t, 1);

            // Calculate direction of heart curve
            const next = heartPoint(t + 0.001, 1);

            const tangent = Math.atan2(
                next.y - position.y,
                next.x - position.x
            );

            const texture = createTextTexture(word);

            const material = new THREE.MeshBasicMaterial({
                map: texture,
                transparent: true,
                side: THREE.DoubleSide,
                depthWrite: false
            });

            // FRONT TEXT
            const frontText = new THREE.Mesh(
                textGeometry,
                material
            );

            frontText.position.set(
                position.x,
                position.y,
                0.85
            );

            frontText.rotation.z = tangent;

            heart.add(frontText);

            // BACK TEXT
            const backText = new THREE.Mesh(
                textGeometry,
                material.clone()
            );

            backText.position.set(
                position.x,
                position.y,
                -0.85
            );

            backText.rotation.y = Math.PI;
            backText.rotation.z = tangent;

            heart.add(backText);
        });

        // 3D HEART SIDE OUTLINE
        const points = [];

        for (let i = 0; i <= 300; i++) {
            const t = (i / 300) * Math.PI * 2;
            points.push(heartPoint(t, 1));
        }

        const curve = new THREE.CatmullRomCurve3(
            points,
            true
        );

        const sideMaterial = new THREE.MeshBasicMaterial({
            color: 0xff1493
        });

        // Front and back outlines
        [0.85, -0.85].forEach(z => {

            const sidePoints = points.map(point =>
                new THREE.Vector3(point.x, point.y, z)
            );

            const sideCurve = new THREE.CatmullRomCurve3(
                sidePoints,
                true
            );

            const geometry = new THREE.TubeGeometry(
                sideCurve,
                300,
                0.035,
                6,
                true
            );

            heart.add(
                new THREE.Mesh(geometry, sideMaterial)
            );
        });

        // CONNECT FRONT AND BACK
        for (let i = 0; i < 300; i += 3) {

            const p = heartPoint(
                (i / 300) * Math.PI * 2
            );

            const geometry = new THREE.BufferGeometry()
                .setFromPoints([
                    new THREE.Vector3(p.x, p.y, -0.85),
                    new THREE.Vector3(p.x, p.y, 0.85)
                ]);

            heart.add(
                new THREE.Line(
                    geometry,
                    new THREE.LineBasicMaterial({
                        color: 0xff69b4,
                        transparent: true,
                        opacity: 0.65
                    })
                )
            );
        }

        // LIGHT
        const light = new THREE.PointLight(
            0xff1493,
            4,
            50
        );

        light.position.set(0, 0, 10);
        scene.add(light);

        scene.add(
            new THREE.AmbientLight(0xffffff, 0.7)
        );

        // STARS
        const starPositions = [];

        for (let i = 0; i < 600; i++) {
            starPositions.push(
                (Math.random() - 0.5) * 60,
                (Math.random() - 0.5) * 60,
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
            size: 0.08,
            transparent: true
        });

        const stars = new THREE.Points(
            starGeometry,
            starMaterial
        );

        scene.add(stars);

        // ROTATION CONTROL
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

        // RESPONSIVE RESIZE
        const resizeObserver = new ResizeObserver(() => {

            const width = container.clientWidth;
            const height = container.clientHeight;

            if (!width || !height) return;

            camera.aspect = width / height;
            camera.position.z = getCameraDistance();

            camera.updateProjectionMatrix();

            renderer.setSize(width, height);
        });

        resizeObserver.observe(container);

        // ANIMATION
        let animationId;

        function animate() {

            animationId = requestAnimationFrame(animate);

            if (rotating && !dragging) {
                heart.rotation.y += 0.003;
            }

            stars.rotation.y += 0.0002;

            renderer.render(scene, camera);
        }

        animate();

        // REMOVE LOADING SCREEN
        loading.style.display = "none";

        // CLEANUP WHEN PAGE IS CLOSED
        window.addEventListener("pagehide", () => {
            cancelAnimationFrame(animationId);
            resizeObserver.disconnect();
            renderer.dispose();
        });

    } catch (error) {

        console.error("Project error:", error);

        loading.classList.add("error");

        loading.textContent =
            "The 3D heart could not load. Please check your internet connection and refresh the page.";
    }
}

startProject();

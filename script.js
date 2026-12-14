
async function startProject() {
    const loading = document.getElementById("loading");
    const container = document.getElementById("heart-container");

    if (!container) {
        throw new Error('HTML içinde id="heart-container" bulunamadı.');
    }

    try {
        const THREE = await import(
            "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js"
        );

        const words = [
            "TE AMO", "I LOVE YOU", "JE T'AIME", "ICH LIEBE DICH",
            "TI AMO", "EU TE AMO", "Я ТЕБЯ ЛЮБЛЮ", "愛してる",
            "사랑해", "我爱你", "أحبك", "SENİ SEVİYORUM",
            "ANA TE AMO", "ILY", "MAHAL KITA", "KOCHAM CIĘ",
            "VOLIM TE", "MILEY TY", "NAKUPENDA", "ANI OHEV OTACH",
            "OBICHAM TE", "TË DUA", "SARANGHAE", "TE QUIERO",
            "MOHABAT KARTI HOON", "YA LYUBLYU TEBYA",
            "MINÄ RAKASTAN SINUA", "IK HOU VAN JOU",
            "MI AMOR", "MON AMOUR", "AMORE MIO",
            "TE QUIERO MUCHO", "LOVE YOU", "ICH MAG DICH",
            "S'AGAPO", "ES TEVI MĪLU", "AŠ TAVE MYLIU",
            "TI AMO TANTO", "EU AMO VOCÊ", "ANA",
            "T'ESTIMO", "SARANG", "LUBIM TE",
            "NDO KU PENDA", "YA HABIBI", "TE ADORO"
        ];

        container.innerHTML = "";
        container.style.width = "100%";
        container.style.height = "500px";
        container.style.position = "relative";

        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(
            40, 1, 0.1, 1000
        );

        const renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true
        });

        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setClearColor(0x000000, 0);
        container.appendChild(renderer.domElement);

        const heart = new THREE.Group();
        scene.add(heart);

        const pink = "#ff69b4";

        function heartPoint(t) {
            return {
                x: 16 * Math.pow(Math.sin(t), 3) / 2.5,
                y: (
                    13 * Math.cos(t) -
                    5 * Math.cos(2 * t) -
                    2 * Math.cos(3 * t) -
                    Math.cos(4 * t)
                ) / 2.5
            };
        }

        function makeHeartTexture() {
            const canvas = document.createElement("canvas");
            canvas.width = 2400;
            canvas.height = 2200;

            const ctx = canvas.getContext("2d");

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const centerX = 1200;
            const centerY = 1050;
            const scale = 150;

            const path = new Path2D();

            for (let i = 0; i <= 500; i++) {
                const p = heartPoint(i / 500 * Math.PI * 2);
                const x = centerX + p.x * scale;
                const y = centerY - p.y * scale;

                if (i === 0) path.moveTo(x, y);
                else path.lineTo(x, y);
            }

            path.closePath();
            ctx.save();
            ctx.clip(path);

            ctx.fillStyle = "#ff69b4";
            ctx.font = "bold 42px Arial";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";

            let row = 0;

            for (let y = 80; y < 2150; y += 58) {
                for (let x = 20; x < 2400; x += 250) {
                    const offset = row % 2 ? 120 : 0;

                    const word = words[
                        Math.floor(Math.random() * words.length)
                    ];

                    ctx.fillText(word, x + offset, y);
                }
                row++;
            }

            ctx.restore();

            const texture = new THREE.CanvasTexture(canvas);
            texture.colorSpace = THREE.SRGBColorSpace;
            return texture;
        }

        const frontTexture = makeHeartTexture();

        const frontMaterial = new THREE.MeshBasicMaterial({
            map: frontTexture,
            transparent: true,
            side: THREE.DoubleSide
        });

        const front = new THREE.Mesh(
            new THREE.PlaneGeometry(13.2, 12),
            frontMaterial
        );

        heart.add(front);

        const back = new THREE.Mesh(
            new THREE.PlaneGeometry(13.2, 12),
            new THREE.MeshBasicMaterial({
                map: makeHeartTexture(),
                transparent: true,
                side: THREE.DoubleSide
            })
        );

        back.position.z = -1.85;
        heart.add(back);

        // Yan yüzeyleri yazılarla doldur.
        const sideCanvas = document.createElement("canvas");
        sideCanvas.width = 512;
        sideCanvas.height = 128;

        const sideCtx = sideCanvas.getContext("2d");
        sideCtx.fillStyle = pink;
        sideCtx.font = "bold 54px Arial";
        sideCtx.textAlign = "center";
        sideCtx.textBaseline = "middle";
        sideCtx.fillText("I LOVE YOU • TE AMO", 256, 64);

        const sideTexture = new THREE.CanvasTexture(sideCanvas);
        const sideMaterial = new THREE.MeshBasicMaterial({
            map: sideTexture,
            transparent: true,
            side: THREE.DoubleSide
        });

        const sideGeometry = new THREE.PlaneGeometry(1.1, 0.32);

        for (let i = 0; i < 180; i++) {
            const t = i / 180 * Math.PI * 2;
            const p = heartPoint(t);

            const side = new THREE.Mesh(sideGeometry, sideMaterial);

            side.position.set(p.x, p.y, -0.32);
            side.rotation.z = Math.atan2(
                Math.cos(t), Math.sin(t)
            );

            heart.add(side);
        }

        // Kalbin derinliğini artır.
        // Kalbin kalınlığını artır.

        for (let z = -1.8; z <= 0; z += 0.08) {
    const layer = new THREE.Mesh(
        new THREE.PlaneGeometry(13.2, 12),
        new THREE.MeshBasicMaterial({
            map: makeHeartTexture(),
            transparent: true,
            opacity: 0.9,
            side: THREE.DoubleSide
        })
    );

    layer.position.z = z;
    heart.add(layer);
}            const layer = new THREE.Mesh(
                new THREE.PlaneGeometry(13.2, 12),
                new THREE.MeshBasicMaterial({
                    map: makeHeartTexture(),
                    transparent: true,
                    opacity: 0.8,
                    side: THREE.DoubleSide
                })
            );

            layer.position.z = z;
            heart.add(layer);
        }

        // Beyaz yıldızlar.
        const starGeometry = new THREE.BufferGeometry();
        const starPositions = [];

        for (let i = 0; i < 500; i++) {
            starPositions.push(
                (Math.random() - 0.5) * 45,
                (Math.random() - 0.5) * 35,
                -5 - Math.random() * 15
            );
        }

        starGeometry.setAttribute(
            "position",
            new THREE.Float32BufferAttribute(starPositions, 3)
        );

        const stars = new THREE.Points(
            starGeometry,
            new THREE.PointsMaterial({
                color: 0xffffff,
                size: 0.045
            })
        );

        scene.add(stars);

        // Sabit TE AMO ANA yazısı.
        const title = document.createElement("div");
        title.textContent = "TE AMO ANA";

        Object.assign(title.style, {
            position: "absolute",
            top: "15px",
            right: "18px",
            color: pink,
            fontSize: "clamp(20px, 4vw, 34px)",
            fontWeight: "bold",
            fontFamily: "Arial, sans-serif",
            zIndex: "10",
            textShadow: "0 0 12px #ff69b4",
            pointerEvents: "none"
        });

        container.appendChild(title);

        let dragging = false;
        let previousX = 0;
        let previousY = 0;
        let rotationSpeed = 0.003;

        container.addEventListener("pointerdown", (e) => {
            dragging = true;
            previousX = e.clientX;
            previousY = e.clientY;
            container.setPointerCapture(e.pointerId);
        });

        container.addEventListener("pointermove", (e) => {
            if (!dragging) return;

            heart.rotation.y += (e.clientX - previousX) * 0.008;
            heart.rotation.x += (e.clientY - previousY) * 0.008;

            previousX = e.clientX;
            previousY = e.clientY;
        });

        container.addEventListener("pointerup", () => {
            dragging = false;
        });

        container.addEventListener("pointercancel", () => {
            dragging = false;
        });

        function resize() {
            const width = container.clientWidth || window.innerWidth;
            const height = container.clientHeight || 500;
            const aspect = width / height;

            renderer.setSize(width, height);
            camera.aspect = aspect;
            camera.position.z =
                aspect < 0.8 ? 29 :
                aspect < 1.2 ? 23 : 19;

            camera.lookAt(0, 0, 0);
            camera.updateProjectionMatrix();
        }

        window.addEventListener("resize", resize);
        resize();

        function animate() {
            requestAnimationFrame(animate);

            if (!dragging) {
                heart.rotation.y += rotationSpeed;
            }

            renderer.render(scene, camera);
        }

        animate();

        if (loading) loading.style.display = "none";

    } catch (error) {
        console.error("Kalp oluşturulamadı:", error);

        if (loading) {
            loading.textContent =
                "Bir hata oluştu. Sayfayı yenileyip tekrar deneyin.";
        }
    }
}

startProject();

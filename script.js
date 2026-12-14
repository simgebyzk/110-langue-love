
async function startProject() {
    const loading = document.getElementById("loading");
    const container = document.getElementById("heart-container");

    try {
        if (!container) {
            throw new Error('heart-container bulunamadı.');
        }

        const THREE = await import(
            "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js"
        );

        // Ekran alanı
        container.innerHTML = "";
        container.style.width = "100%";
        container.style.height = "min(75vh, 650px)";
        container.style.minHeight = "430px";
        container.style.position = "relative";
        container.style.overflow = "hidden";
        container.style.touchAction = "none";

        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 200);
        camera.position.set(0, 0, 25);

        const renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true
        });

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setClearColor(0x000000, 0);
        container.appendChild(renderer.domElement);

        const pink = "#ff69b4";

        const words = [
            "TE AMO", "I LOVE YOU", "JE T'AIME",
            "ICH LIEBE DICH", "TI AMO", "EU TE AMO",
            "SENİ SEVİYORUM", "TE QUIERO", "愛してる",
            "사랑해", "我爱你", "Я ТЕБЯ ЛЮБЛЮ",
            "أحبك", "MAHAL KITA", "KOCHAM CIĘ",
            "VOLIM TE", "NAKUPENDA", "TË DUA",
            "MINÄ RAKASTAN SINUA", "IK HOU VAN JOU",
            "OBICHAM TE", "S'AGAPO", "T'ESTIMO",
            "AŠ TAVE MYLIU", "LUBIM TE", "ANA",
            "AMORE MIO", "MON AMOUR", "MI AMOR",
            "TE ADORO", "LOVE YOU", "SARANGHAE"
        ];

        // Kalp şekli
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

        // Yazılardan oluşan ön ve arka kalp yüzeyi
        function createHeartTexture() {
            const canvas = document.createElement("canvas");
            canvas.width = 1800;
            canvas.height = 1600;

            const ctx = canvas.getContext("2d");
            const path = new Path2D();

            for (let i = 0; i <= 500; i++) {
                const p = heartPoint(i / 500 * Math.PI * 2);
                const x = 900 + p.x * 105;
                const y = 760 - p.y * 105;

                if (i === 0) path.moveTo(x, y);
                else path.lineTo(x, y);
            }

            path.closePath();

            ctx.save();
            ctx.clip(path);

            ctx.fillStyle = pink;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.font = "bold 37px Arial";

            let row = 0;

            for (let y = 25; y < 1600; y += 43) {
                for (let x = 15; x < 1800; x += 190) {
                    const word = words[
                        (row * 11 + Math.floor(x / 190)) % words.length
                    ];

                    ctx.fillText(
                        word,
                        x + (row % 2) * 90,
                        y
                    );
                }
                row++;
            }

            ctx.restore();

            const texture = new THREE.CanvasTexture(canvas);
            texture.colorSpace = THREE.SRGBColorSpace;
            return texture;
        }

        // Gerçek kalp silüeti
        const shape = new THREE.Shape();

        for (let i = 0; i <= 500; i++) {
            const p = heartPoint(i / 500 * Math.PI * 2);

            if (i === 0) shape.moveTo(p.x, p.y);
            else shape.lineTo(p.x, p.y);
        }

        shape.closePath();

        // Kalın 3D kalp geometrisi
        const depth = 2.8;

        const geometry = new THREE.ExtrudeGeometry(shape, {
            depth: depth,
            bevelEnabled: true,
            bevelSegments: 3,
            steps: 1,
            bevelSize: 0.12,
            bevelThickness: 0.12,
            curveSegments: 32
        });

        geometry.center();

        const heart = new THREE.Group();
        scene.add(heart);

        const textureFront = createHeartTexture();
        const textureBack = createHeartTexture();

        const faceMaterial = new THREE.MeshBasicMaterial({
            map: textureFront,
            transparent: true,
            side: THREE.DoubleSide
        });

        const sideMaterial = new THREE.MeshBasicMaterial({
            color: 0xff69b4,
            side: THREE.DoubleSide
        });

        // ExtrudeGeometry: ön, arka ve yan yüzeyler
        const materials = [sideMaterial, faceMaterial];

        const solidHeart = new THREE.Mesh(geometry, materials);
        heart.add(solidHeart);

        // Ön ve arka yazı yüzeyleri
        function addTextFace(texture, z, rotationY) {
            const face = new THREE.Mesh(
                new THREE.PlaneGeometry(13.2, 12),
                new THREE.MeshBasicMaterial({
                    map: texture,
                    transparent: true,
                    depthWrite: false,
                    side: THREE.DoubleSide
                })
            );

            face.position.z = z;
            face.rotation.y = rotationY;
            heart.add(face);
        }

        addTextFace(textureFront, 1.48, 0);
        addTextFace(textureBack, -1.48, Math.PI);

        // Yan yüzeylerde yazılar
        const sideCanvas = document.createElement("canvas");
        sideCanvas.width = 512;
        sideCanvas.height = 128;

        const sideCtx = sideCanvas.getContext("2d");
        sideCtx.clearRect(0, 0, 512, 128);
        sideCtx.fillStyle = pink;
        sideCtx.font = "bold 48px Arial";
        sideCtx.textAlign = "center";
        sideCtx.textBaseline = "middle";
        sideCtx.fillText("TE AMO • I LOVE YOU", 256, 64);

        const sideTexture = new THREE.CanvasTexture(sideCanvas);
        const textMaterial = new THREE.MeshBasicMaterial({
            map: sideTexture,
            transparent: true,
            side: THREE.DoubleSide
        });

        for (let i = 0; i < 180; i++) {
            const t = i / 180 * Math.PI * 2;
            const p = heartPoint(t);

            const sideText = new THREE.Mesh(
                new THREE.PlaneGeometry(1.1, 0.28),
                textMaterial
            );

            sideText.position.set(
                p.x,
                p.y,
                0
            );

            sideText.rotation.z = Math.atan2(
                Math.cos(t),
                Math.sin(t)
            );

            heart.add(sideText);
        }

        // Beyaz yıldızlar
        const starPositions = [];

        for (let i = 0; i < 450; i++) {
            starPositions.push(
                (Math.random() - 0.5) * 45,
                (Math.random() - 0.5) * 35,
                -8 - Math.random() * 15
            );
        }

        const starGeometry = new THREE.BufferGeometry();

        starGeometry.setAttribute(
            "position",
            new THREE.Float32BufferAttribute(starPositions, 3)
        );

        const stars = new THREE.Points(
            starGeometry,
            new THREE.PointsMaterial({
                color: 0xffffff,
                size: 0.055
            })
        );

        scene.add(stars);

        // Sabit TE AMO ANA
        const title = document.createElement("div");
        title.textContent = "TE AMO ANA";

        Object.assign(title.style, {
            position: "absolute",
            top: "16px",
            right: "18px",
            color: pink,
            fontSize: "clamp(21px, 4vw, 35px)",
            fontWeight: "bold",
            fontFamily: "Arial",
            textShadow: "0 0 12px #ff69b4",
            zIndex: "10",
            pointerEvents: "none"
        });

        container.appendChild(title);

        // Parmağı sürükleyerek döndürme
        let dragging = false;
        let previousX = 0;
        let previousY = 0;

        container.addEventListener("pointerdown", (event) => {
            dragging = true;
            previousX = event.clientX;
            previousY = event.clientY;
            container.setPointerCapture(event.pointerId);
        });

        container.addEventListener("pointermove", (event) => {
            if (!dragging) return;

            heart.rotation.y += (event.clientX - previousX) * 0.008;
            heart.rotation.x += (event.clientY - previousY) * 0.008;

            previousX = event.clientX;
            previousY = event.clientY;
        });

        function stopDragging() {
            dragging = false;
        }

        container.addEventListener("pointerup", stopDragging);
        container.addEventListener("pointercancel", stopDragging);

        // Ekran boyutuna uyum
        function resize() {
            const width = container.clientWidth || window.innerWidth;
            const height = container.clientHeight || 500;
            const aspect = width / height;

            renderer.setSize(width, height);

            camera.aspect = aspect;
            camera.position.z =
                aspect < 0.8 ? 28 :
                aspect < 1.2 ? 24 : 21;

            camera.lookAt(0, 0, 0);
            camera.updateProjectionMatrix();
        }

        window.addEventListener("resize", resize);
        resize();

        // Animasyon
        function animate() {
            requestAnimationFrame(animate);

            if (!dragging) {
                heart.rotation.y += 0.004;
            }

            renderer.render(scene, camera);
        }

        animate();

        if (loading) loading.style.display = "none";

    } catch (error) {
        console.error(error);

        if (loading) {
            loading.textContent =
                "Kalp yüklenemedi: " + error.message;
        }
    }
}

startProject();

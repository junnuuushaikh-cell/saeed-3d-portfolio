// Live 3D Flowing Data Wave & Rotating Gold Data Core (Three.js)
(function () {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas || typeof THREE === 'undefined') return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050505, 0.025);

    const camera = new THREE.PerspectiveCamera(
        60,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    camera.position.set(0, 6, 22);

    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    // 1. Live 3D Flowing Data Wave Grid (Bottom Terrain)
    const cols = 48;
    const rows = 48;
    const separation = 1.4;
    const waveCount = cols * rows;
    const wavePositions = new Float32Array(waveCount * 3);
    const waveColors = new Float32Array(waveCount * 3);

    const colorGold = new THREE.Color(0xfbbf24);
    const colorEmerald = new THREE.Color(0x10b981);

    let i = 0;
    for (let ix = 0; ix < cols; ix++) {
        for (let iy = 0; iy < rows; iy++) {
            wavePositions[i * 3] = ix * separation - (cols * separation) / 2;
            wavePositions[i * 3 + 1] = -6;
            wavePositions[i * 3 + 2] = iy * separation - (rows * separation) / 2;

            const mix = colorGold.clone().lerp(colorEmerald, iy / rows);
            waveColors[i * 3] = mix.r;
            waveColors[i * 3 + 1] = mix.g;
            waveColors[i * 3 + 2] = mix.b;
            i++;
        }
    }

    const waveGeometry = new THREE.BufferGeometry();
    waveGeometry.setAttribute('position', new THREE.BufferAttribute(wavePositions, 3));
    waveGeometry.setAttribute('color', new THREE.BufferAttribute(waveColors, 3));

    const waveMaterial = new THREE.PointsMaterial({
        size: 0.16,
        vertexColors: true,
        transparent: true,
        opacity: 0.85
    });

    const waveMesh = new THREE.Points(waveGeometry, waveMaterial);
    scene.add(waveMesh);

    // 2. Centerpiece Rotating 3D Gold Data Core (TorusKnot)
    const coreGeometry = new THREE.TorusKnotGeometry(4.2, 1.1, 110, 16);
    const coreMaterial = new THREE.MeshBasicMaterial({
        color: 0xf59e0b,
        wireframe: true,
        transparent: true,
        opacity: 0.18
    });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    coreMesh.position.set(8, 2, -6);
    scene.add(coreMesh);

    // 3. Outer Orbit Ring
    const ringGeometry = new THREE.RingGeometry(6.8, 6.95, 64);
    const ringMaterial = new THREE.MeshBasicMaterial({
        color: 0x10b981,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.25
    });
    const ringMesh = new THREE.Mesh(ringGeometry, ringMaterial);
    ringMesh.position.set(8, 2, -6);
    ringMesh.rotation.x = Math.PI / 2.5;
    scene.add(ringMesh);

    // Mouse & Scroll Interaction
    let mouseX = 0;
    let mouseY = 0;
    let scrollY = 0;

    window.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    window.addEventListener('scroll', () => {
        scrollY = window.scrollY;
    });

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // Animation Loop
    const clock = new THREE.Clock();
    function animate() {
        requestAnimationFrame(animate);
        const t = clock.getElapsedTime();

        // Animate 3D Wave Ripples
        const pos = waveGeometry.attributes.position.array;
        let idx = 0;
        for (let ix = 0; ix < cols; ix++) {
            for (let iy = 0; iy < rows; iy++) {
                pos[idx * 3 + 1] =
                    -6 +
                    Math.sin((ix + t * 1.6) * 0.35) * 1.1 +
                    Math.cos((iy + t * 1.2) * 0.35) * 1.1;
                idx++;
            }
        }
        waveGeometry.attributes.position.needsUpdate = true;

        // Rotate Gold Data Core & Orbit Ring
        coreMesh.rotation.x = t * 0.18 + scrollY * 0.001;
        coreMesh.rotation.y = t * 0.25;
        ringMesh.rotation.z = -t * 0.2;
        ringMesh.rotation.y = t * 0.12;

        // Smooth Camera Parallax
        camera.position.x += (mouseX * 3.5 - camera.position.x) * 0.04;
        camera.position.y += (6 - mouseY * 2.2 - camera.position.y) * 0.04;
        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);
    }

    animate();
})();

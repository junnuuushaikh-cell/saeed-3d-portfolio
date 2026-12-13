// Live 3D Animated Background using Three.js
(function () {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas || typeof THREE === 'undefined') return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    camera.position.z = 30;

    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    // 1. Floating Data Particles Field
    const particleCount = 700;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const colorCyan = new THREE.Color(0x00f2fe);
    const colorPurple = new THREE.Color(0x7b2cbf);

    for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 90;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 90;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 70;

        const mixedColor = colorCyan.clone().lerp(colorPurple, Math.random());
        colors[i * 3] = mixedColor.r;
        colors[i * 3 + 1] = mixedColor.g;
        colors[i * 3 + 2] = mixedColor.b;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
        size: 0.25,
        vertexColors: true,
        transparent: true,
        opacity: 0.85
    });

    const particleMesh = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particleMesh);

    // 2. Floating 3D Wireframe Data Nodes (Icosahedrons)
    const nodesGroup = new THREE.Group();
    const nodeGeometry = new THREE.IcosahedronGeometry(1.4, 0);
    const nodeMaterial = new THREE.MeshBasicMaterial({
        color: 0x00f2fe,
        wireframe: true,
        transparent: true,
        opacity: 0.35
    });

    for (let i = 0; i < 12; i++) {
        const mesh = new THREE.Mesh(nodeGeometry, nodeMaterial);
        mesh.position.set(
            (Math.random() - 0.5) * 55,
            (Math.random() - 0.5) * 40,
            (Math.random() - 0.5) * 30 - 5
        );
        mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
        const scale = 0.6 + Math.random() * 1.1;
        mesh.scale.set(scale, scale, scale);
        nodesGroup.add(mesh);
    }
    scene.add(nodesGroup);

    // Mouse Parallax Tracking
    let mouseX = 0;
    let mouseY = 0;
    window.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    // Resize Handler
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // Animation Loop
    const clock = new THREE.Clock();
    function animate() {
        requestAnimationFrame(animate);
        const elapsed = clock.getElapsedTime();

        particleMesh.rotation.y = elapsed * 0.04 + mouseX * 0.15;
        particleMesh.rotation.x = elapsed * 0.02 + mouseY * 0.1;

        nodesGroup.children.forEach((node, idx) => {
            node.rotation.x += 0.004 + idx * 0.0003;
            node.rotation.y += 0.005;
            node.position.y += Math.sin(elapsed + idx) * 0.008;
        });

        camera.position.x += (mouseX * 2.5 - camera.position.x) * 0.04;
        camera.position.y += (-mouseY * 2.5 - camera.position.y) * 0.04;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
    }

    animate();
})();

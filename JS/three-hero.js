/* ==========================================================================
   PABITRA TECHNOLOGY — PHASE 2: THREE.JS HERO & INTERACTIVE 3D GLOBE
   - Desktop only (>= 992px), skipped on mobile, Save-Data, or reduced motion
   - Lazy-loaded after page is interactive so mobile Lighthouse stays fast
   - Mobile / reduced-motion keeps the existing SVG cyber flower & static map
   ========================================================================== */

(function () {
    'use strict';

    const THREE_CDN = 'https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.min.js';
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = navigator.connection && navigator.connection.saveData;

    function shouldEnable3D() {
        return window.innerWidth >= 992 && !prefersReducedMotion && !saveData;
    }

    // Load Three.js once on demand
    let threePromise = null;
    function loadThreeJs() {
        if (window.THREE) return Promise.resolve(window.THREE);
        if (threePromise) return threePromise;

        threePromise = new Promise(function (resolve, reject) {
            const script = document.createElement('script');
            script.src = THREE_CDN;
            script.async = true;
            script.onload = function () { resolve(window.THREE); };
            script.onerror = reject;
            document.head.appendChild(script);
        });
        return threePromise;
    }

    // ── 1. Three.js Hero Scene (Replaces Cyber Flower on Desktop) ────────────
    function initHeroThree(THREE) {
        const heroSection = document.getElementById('hero');
        if (!heroSection) return;

        const container = document.getElementById('heroVisualContainer') ||
            heroSection.querySelector('.col-lg-5 > div');
        if (!container || container.querySelector('#pt-three-hero')) return;

        const width = container.clientWidth || 480;
        const height = Math.max(container.clientHeight || 420, 400);

        const canvas = document.createElement('canvas');
        canvas.id = 'pt-three-hero';
        canvas.className = 'pt-three-canvas';
        canvas.setAttribute('aria-hidden', 'true');
        container.style.position = 'relative';
        container.appendChild(canvas);

        const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
        camera.position.z = 5.4;

        // Lighting
        const ambient = new THREE.AmbientLight(0xffffff, 0.7);
        scene.add(ambient);
        const pointCyan = new THREE.PointLight(0x00c4ff, 2.2, 20);
        pointCyan.position.set(3, 3, 4);
        scene.add(pointCyan);
        const pointPink = new THREE.PointLight(0xff4da6, 1.8, 20);
        pointPink.position.set(-3, -2, 3);
        scene.add(pointPink);

        // Central Group
        const group = new THREE.Group();
        scene.add(group);

        // Outer Wireframe Icosahedron
        const icoGeo = new THREE.IcosahedronGeometry(1.45, 1);
        const icoMat = new THREE.MeshStandardMaterial({
            color: 0x00c4ff,
            wireframe: true,
            transparent: true,
            opacity: 0.45
        });
        const outerMesh = new THREE.Mesh(icoGeo, icoMat);
        group.add(outerMesh);

        // Inner Translucent Core
        const coreGeo = new THREE.OctahedronGeometry(0.85, 0);
        const coreMat = new THREE.MeshPhysicalMaterial({
            color: 0x6c5ce7,
            emissive: 0x1a1040,
            roughness: 0.15,
            metalness: 0.35,
            transparent: true,
            opacity: 0.85
        });
        const coreMesh = new THREE.Mesh(coreGeo, coreMat);
        group.add(coreMesh);

        // Orbiting Ring
        const ringGeo = new THREE.TorusGeometry(2.05, 0.018, 12, 72);
        const ringMat = new THREE.MeshBasicMaterial({ color: 0xffd700, transparent: true, opacity: 0.5 });
        const ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.rotation.x = Math.PI / 3;
        group.add(ringMesh);

        // Lightweight Particle Network
        const particleCount = 140;
        const posArray = new Float32Array(particleCount * 3);
        for (let i = 0; i < particleCount * 3; i++) {
            posArray[i] = (Math.random() - 0.5) * 6.5;
        }
        const pGeo = new THREE.BufferGeometry();
        pGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        const pMat = new THREE.PointsMaterial({ color: 0x00c4ff, size: 0.045, transparent: true, opacity: 0.7 });
        const particles = new THREE.Points(pGeo, pMat);
        scene.add(particles);

        // Fade SVG fallback behind the live 3D canvas
        const svgFallback = container.querySelector('svg');
        if (svgFallback) {
            svgFallback.style.transition = 'opacity 0.6s ease';
            svgFallback.style.opacity = '0.08';
        }

        // Mouse & Scroll Interaction
        let mouseX = 0;
        let mouseY = 0;
        window.addEventListener('mousemove', function (e) {
            mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
            mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
        }, { passive: true });

        let isVisible = true;
        const observer = new IntersectionObserver(function (entries) {
            isVisible = entries[0].isIntersecting;
        }, { threshold: 0.05 });
        observer.observe(heroSection);

        window.addEventListener('resize', function () {
            if (!shouldEnable3D()) return;
            const w = container.clientWidth || 480;
            const h = Math.max(container.clientHeight || 420, 400);
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h);
        });

        function animate() {
            requestAnimationFrame(animate);
            if (!isVisible) return;

            const scrollFactor = Math.min(window.scrollY / 600, 1);
            outerMesh.rotation.y += 0.004;
            outerMesh.rotation.x += 0.002;
            coreMesh.rotation.y -= 0.006;
            ringMesh.rotation.z += 0.003;
            particles.rotation.y += 0.0012;

            // Smooth mouse + scroll parallax
            group.rotation.y += (mouseX * 0.45 - group.rotation.y) * 0.05;
            group.rotation.x += (-mouseY * 0.35 + scrollFactor * 0.5 - group.rotation.x) * 0.05;
            group.position.y = -scrollFactor * 0.35;

            renderer.render(scene, camera);
        }
        animate();
    }

    // ── 2. Interactive 3D Globe (#global-reach) ──────────────────────────────
    function latLngToVec3(lat, lng, radius, THREE) {
        const phi = (90 - lat) * (Math.PI / 180);
        const theta = (lng + 180) * (Math.PI / 180);
        const x = -(radius * Math.sin(phi) * Math.cos(theta));
        const z = radius * Math.sin(phi) * Math.sin(theta);
        const y = radius * Math.cos(phi);
        return new THREE.Vector3(x, y, z);
    }

    function initGlobalGlobe(THREE) {
        const section = document.getElementById('global-reach');
        if (!section) return;

        const wrapper = document.getElementById('globalGlobeContainer') ||
            section.querySelector('.interactive-map-wrapper');
        if (!wrapper || wrapper.querySelector('#pt-three-globe')) return;

        const staticSvg = wrapper.querySelector('svg');
        const width = wrapper.clientWidth - 48 || 520;
        const height = 400;

        const canvas = document.createElement('canvas');
        canvas.id = 'pt-three-globe';
        canvas.style.width = '100%';
        canvas.style.height = height + 'px';
        canvas.style.display = 'block';
        canvas.style.cursor = 'grab';

        const tooltip = document.createElement('div');
        tooltip.className = 'pt-globe-tooltip';
        tooltip.setAttribute('aria-hidden', 'true');

        if (staticSvg) staticSvg.style.display = 'none';
        wrapper.appendChild(canvas);
        wrapper.appendChild(tooltip);

        const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
        camera.position.z = 4.6;

        const globeGroup = new THREE.Group();
        scene.add(globeGroup);

        const RADIUS = 1.55;

        // Dark inner sphere + glowing wireframe grid
        const sphereGeo = new THREE.SphereGeometry(RADIUS, 36, 28);
        const sphereMat = new THREE.MeshBasicMaterial({ color: 0x0a192f, transparent: true, opacity: 0.88 });
        globeGroup.add(new THREE.Mesh(sphereGeo, sphereMat));

        const wireMat = new THREE.MeshBasicMaterial({ color: 0x00c4ff, wireframe: true, transparent: true, opacity: 0.16 });
        globeGroup.add(new THREE.Mesh(sphereGeo, wireMat));

        // 7 Client & Delivery Hub Nodes
        const hubs = [
            { name: 'India (Bhubaneswar HQ)', lat: 20.2961, lng: 85.8245, color: 0xffd700, size: 0.065 },
            { name: 'USA', lat: 37.0902, lng: -95.7129, color: 0x00c4ff, size: 0.05 },
            { name: 'UK (London)', lat: 51.5074, lng: -0.1278, color: 0x00c4ff, size: 0.05 },
            { name: 'UAE (Dubai)', lat: 25.2048, lng: 55.2708, color: 0x6c5ce7, size: 0.05 },
            { name: 'Australia (Sydney)', lat: -33.8688, lng: 151.2093, color: 0xff4da6, size: 0.05 },
            { name: 'Singapore', lat: 1.3521, lng: 103.8198, color: 0x00c4ff, size: 0.05 },
            { name: 'Canada (Toronto)', lat: 43.6532, lng: -79.3832, color: 0x6c5ce7, size: 0.05 }
        ];

        const hqPos = latLngToVec3(hubs[0].lat, hubs[0].lng, RADIUS, THREE);
        const nodeMeshes = [];

        hubs.forEach(function (hub, idx) {
            const pos = latLngToVec3(hub.lat, hub.lng, RADIUS + 0.02, THREE);
            const dotGeo = new THREE.SphereGeometry(hub.size, 14, 14);
            const dotMat = new THREE.MeshBasicMaterial({ color: hub.color });
            const dot = new THREE.Mesh(dotGeo, dotMat);
            dot.position.copy(pos);
            dot.userData = { name: hub.name };
            globeGroup.add(dot);
            nodeMeshes.push(dot);

            // Arc from Bhubaneswar HQ to each global hub
            if (idx > 0) {
                const mid = hqPos.clone().add(pos).multiplyScalar(0.5).normalize().multiplyScalar(RADIUS + 0.42);
                const curve = new THREE.QuadraticBezierCurve3(hqPos, mid, pos);
                const arcGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(32));
                const arcMat = new THREE.LineBasicMaterial({ color: hub.color, transparent: true, opacity: 0.45 });
                globeGroup.add(new THREE.Line(arcGeo, arcMat));
            }
        });

        // Initial orientation facing India/Asia-Europe
        globeGroup.rotation.y = -2.4;
        globeGroup.rotation.x = 0.25;

        // Drag to rotate + hover tooltip
        let isDragging = false;
        let prevX = 0;
        let prevY = 0;
        const raycaster = new THREE.Raycaster();
        const pointer = new THREE.Vector2();

        canvas.addEventListener('pointerdown', function (e) {
            isDragging = true;
            prevX = e.clientX;
            prevY = e.clientY;
            canvas.style.cursor = 'grabbing';
        });
        window.addEventListener('pointerup', function () {
            isDragging = false;
            canvas.style.cursor = 'grab';
        });
        canvas.addEventListener('pointermove', function (e) {
            const rect = canvas.getBoundingClientRect();
            if (isDragging) {
                globeGroup.rotation.y += (e.clientX - prevX) * 0.008;
                globeGroup.rotation.x += (e.clientY - prevY) * 0.006;
                prevX = e.clientX;
                prevY = e.clientY;
            }
            pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
            raycaster.setFromCamera(pointer, camera);
            const hits = raycaster.intersectObjects(nodeMeshes);
            if (hits.length > 0) {
                tooltip.textContent = hits[0].object.userData.name;
                tooltip.style.left = (e.clientX - rect.left + 12) + 'px';
                tooltip.style.top = (e.clientY - rect.top - 10) + 'px';
                tooltip.classList.add('is-visible');
            } else {
                tooltip.classList.remove('is-visible');
            }
        });

        let isVisible = true;
        const obs = new IntersectionObserver(function (entries) {
            isVisible = entries[0].isIntersecting;
        }, { threshold: 0.05 });
        obs.observe(section);

        function animateGlobe() {
            requestAnimationFrame(animateGlobe);
            if (!isVisible) return;
            if (!isDragging) globeGroup.rotation.y += 0.0022;
            renderer.render(scene, camera);
        }
        animateGlobe();
    }

    // ── Boot Lazy Loaders ────────────────────────────────────────────────────
    function scheduleHero() {
        if (!shouldEnable3D()) return;
        const run = function () {
            loadThreeJs().then(initHeroThree).catch(function () {});
        };
        if ('requestIdleCallback' in window) {
            window.requestIdleCallback(run, { timeout: 1500 });
        } else {
            setTimeout(run, 600);
        }
    }

    function scheduleGlobe() {
        const section = document.getElementById('global-reach');
        if (!section || !shouldEnable3D()) return;

        const obs = new IntersectionObserver(function (entries) {
            if (entries[0].isIntersecting) {
                obs.disconnect();
                loadThreeJs().then(initGlobalGlobe).catch(function () {});
            }
        }, { rootMargin: '300px' });
        obs.observe(section);
    }

    window.addEventListener('load', function () {
        scheduleHero();
        scheduleGlobe();
    }, { once: true });
})();

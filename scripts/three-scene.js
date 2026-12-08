/**
 * ThreeScene - Cinematic 3D Hero Section & Unique Hero-to-About Motion Slide
 * Features:
 * 1. Floating cybernetic developer workstation & MERN/ECE holographic rings
 * 2. Interactive mouse parallax with smooth damping
 * 3. UNIQUE MOTION SLIDE: Scroll-driven camera flight through the 3D scene,
 *    transforming the 3D core, rearranging text elements with depth blur,
 *    and smoothly revealing the About section from digital depth layers.
 * 4. Eco Mode / Battery-Saver optimizations and procedural canvas fallback.
 */

(function () {
  const container = document.getElementById('hero-3d-container');
  if (!container) return;

  let scene, camera, renderer, laptopGroup, particleField, orbitRings = [];
  let mouseX = 0, mouseY = 0;
  let targetX = 0, targetY = 0;
  let windowHalfX = window.innerWidth / 2;
  let windowHalfY = window.innerHeight / 2;
  let isThreeAvailable = typeof THREE !== 'undefined';
  let scrollProgress = 0;
  let targetScrollProgress = 0;

  function initThree() {
    if (!isThreeAvailable && typeof THREE !== 'undefined') {
      isThreeAvailable = true;
    }

    if (!isThreeAvailable) {
      initCanvasFallback();
      return;
    }

    try {
      // 1. Scene setup
      scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x07090e, 0.032);

      // 2. Camera setup
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;
      camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
      camera.position.set(0, 2.2, 7.5);

      // 3. Renderer setup
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
      container.appendChild(renderer.domElement);

      // 4. Lighting
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.45);
      scene.add(ambientLight);

      // Cyber Cyan Key Light
      const cyanLight = new THREE.PointLight(0xd7b56d, 2.6, 20);
      cyanLight.position.set(4, 5, 4);
      scene.add(cyanLight);

      // Electric Violet Fill Light
      const violetLight = new THREE.PointLight(0x9c7d43, 2.8, 20);
      violetLight.position.set(-4, -2, 3);
      scene.add(violetLight);

      // Emerald Rim Light for Node/MongoDB vibe
      const emeraldLight = new THREE.PointLight(0xf0d99a, 1.8, 15);
      emeraldLight.position.set(0, -4, -2);
      scene.add(emeraldLight);

      // 5. Build Developer Workstation (Floating Laptop + Screen)
      laptopGroup = new THREE.Group();

      // Materials
      const chassisMat = new THREE.MeshStandardMaterial({
        color: 0x111622,
        metalness: 0.85,
        roughness: 0.25,
      });

      const keyboardPlateMat = new THREE.MeshStandardMaterial({
        color: 0x080b12,
        metalness: 0.9,
        roughness: 0.4,
      });

      const screenBezelMat = new THREE.MeshStandardMaterial({
        color: 0x0e121b,
        metalness: 0.9,
        roughness: 0.2,
      });

      // Laptop Base
      const baseGeo = new THREE.BoxGeometry(3.4, 0.12, 2.3);
      const baseMesh = new THREE.Mesh(baseGeo, chassisMat);
      baseMesh.position.y = -0.5;
      laptopGroup.add(baseMesh);

      // Trackpad
      const trackpadGeo = new THREE.PlaneGeometry(1.1, 0.7);
      const trackpadMat = new THREE.MeshStandardMaterial({
        color: 0x1a2130,
        metalness: 0.7,
        roughness: 0.3
      });
      const trackpadMesh = new THREE.Mesh(trackpadGeo, trackpadMat);
      trackpadMesh.rotation.x = -Math.PI / 2;
      trackpadMesh.position.set(0, -0.435, 0.65);
      laptopGroup.add(trackpadMesh);

      // Keyboard area with illuminated key lines
      const kbGeo = new THREE.PlaneGeometry(2.9, 1.15);
      const kbMat = new THREE.MeshBasicMaterial({
        color: 0x0a101a,
        wireframe: false
      });
      const kbMesh = new THREE.Mesh(kbGeo, kbMat);
      kbMesh.rotation.x = -Math.PI / 2;
      kbMesh.position.set(0, -0.437, -0.35);
      laptopGroup.add(kbMesh);

      // Keyboard Grid Wireframe (Holographic keys)
      const kbGridGeo = new THREE.PlaneGeometry(2.8, 1.1, 14, 5);
      const kbGridMat = new THREE.MeshBasicMaterial({
        color: 0xd7b56d,
        wireframe: true,
        transparent: true,
        opacity: 0.35
      });
      const kbGridMesh = new THREE.Mesh(kbGridGeo, kbGridMat);
      kbGridMesh.rotation.x = -Math.PI / 2;
      kbGridMesh.position.set(0, -0.434, -0.35);
      laptopGroup.add(kbGridMesh);

      // Display Screen Hinge / Lid
      const lidGroup = new THREE.Group();
      lidGroup.position.set(0, -0.44, -1.1);

      // Screen Bezel
      const screenBezelGeo = new THREE.BoxGeometry(3.4, 2.2, 0.08);
      const screenBezelMesh = new THREE.Mesh(screenBezelGeo, screenBezelMat);
      screenBezelMesh.position.set(0, 1.1, 0);
      lidGroup.add(screenBezelMesh);

      // Glow Display Screen (Holographic terminal code)
      const screenCanvas = document.createElement('canvas');
      screenCanvas.width = 1024;
      screenCanvas.height = 640;
      const ctx = screenCanvas.getContext('2d');
      drawScreenTexture(ctx, screenCanvas.width, screenCanvas.height);

      const screenTexture = new THREE.CanvasTexture(screenCanvas);
      screenTexture.minFilter = THREE.LinearFilter;

      const screenDisplayGeo = new THREE.PlaneGeometry(3.2, 2.0);
      const screenDisplayMat = new THREE.MeshBasicMaterial({
        map: screenTexture,
        transparent: true,
        opacity: 0.95
      });
      const screenDisplayMesh = new THREE.Mesh(screenDisplayGeo, screenDisplayMat);
      screenDisplayMesh.position.set(0, 1.1, 0.045);
      lidGroup.add(screenDisplayMesh);

      // Tilt lid backward by ~105 degrees for developer view
      lidGroup.rotation.x = -0.25;
      laptopGroup.add(lidGroup);

      // 6. Holographic Data Orbit Rings (MERN Ecosystem & ECE Hardware)
      const ringGeometries = [
        { radius: 2.8, tube: 0.015, color: 0xd7b56d, rotSpeed: 0.006, rotX: 1.2 },
        { radius: 3.3, tube: 0.012, color: 0x9c7d43, rotSpeed: -0.005, rotX: -0.8 },
        { radius: 3.8, tube: 0.010, color: 0xf0d99a, rotSpeed: 0.004, rotX: 0.5 }
      ];

      ringGeometries.forEach((ringData) => {
        const ringGeo = new THREE.TorusGeometry(ringData.radius, ringData.tube, 16, 100);
        const ringMat = new THREE.MeshBasicMaterial({
          color: ringData.color,
          transparent: true,
          opacity: 0.55
        });
        const ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.rotation.x = ringData.rotX;
        ringMesh.rotation.y = Math.random() * Math.PI;
        ringMesh.userData = ringData;
        scene.add(ringMesh);
        orbitRings.push(ringMesh);
      });

      // 7. Orbiting Floating Tech Cubes / Microchip Nodes (ECE Hardware Bridge)
      const nodeCount = 8;
      const nodesGroup = new THREE.Group();
      const nodeMat = new THREE.MeshStandardMaterial({
        color: 0xd7b56d,
        emissive: 0x3d2c12,
        roughness: 0.2,
        metalness: 0.8
      });

      for (let i = 0; i < nodeCount; i++) {
        const angle = (i / nodeCount) * Math.PI * 2;
        const dist = 2.6 + (i % 2) * 0.7;
        const nodeGeo = (i % 3 === 0) 
          ? new THREE.OctahedronGeometry(0.12)
          : new THREE.BoxGeometry(0.14, 0.14, 0.14);
        
        const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat.clone());
        if (i % 2 === 0) {
          nodeMesh.material.color.setHex(0xf0d99a);
          nodeMesh.material.emissive.setHex(0x473414);
        } else if (i % 3 === 0) {
          nodeMesh.material.color.setHex(0x9c7d43);
          nodeMesh.material.emissive.setHex(0x2d2412);
        }

        nodeMesh.position.set(
          Math.cos(angle) * dist,
          Math.sin(angle * 2) * 0.6,
          Math.sin(angle) * dist
        );
        nodeMesh.userData = { angle: angle, dist: dist, speed: 0.008 + (i * 0.002) };
        nodesGroup.add(nodeMesh);
      }
      laptopGroup.add(nodesGroup);

      // 8. Cyber Particles Field (Dust & Data Stream)
      const particleCount = 700;
      const pGeometry = new THREE.BufferGeometry();
      const pPositions = new Float32Array(particleCount * 3);
      const pColors = new Float32Array(particleCount * 3);

      for (let i = 0; i < particleCount * 3; i += 3) {
        pPositions[i] = (Math.random() - 0.5) * 16;
        pPositions[i + 1] = (Math.random() - 0.5) * 14;
        pPositions[i + 2] = (Math.random() - 0.5) * 16;

        // A warm metallic palette keeps the ambient field soft against the dark scene.
        const rand = Math.random();
        if (rand < 0.4) {
          pColors[i] = 1.0; pColors[i + 1] = 0.72; pColors[i + 2] = 0.32;
        } else if (rand < 0.7) {
          pColors[i] = 0.62; pColors[i + 1] = 0.4; pColors[i + 2] = 0.16;
        } else if (rand < 0.9) {
          pColors[i] = 1.0; pColors[i + 1] = 0.88; pColors[i + 2] = 0.58;
        } else {
          pColors[i] = 0.82; pColors[i + 1] = 0.74; pColors[i + 2] = 0.54;
        }
      }

      pGeometry.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
      pGeometry.setAttribute('color', new THREE.BufferAttribute(pColors, 3));

      const pMaterial = new THREE.PointsMaterial({
        size: 0.045,
        vertexColors: true,
        transparent: true,
        opacity: 0.75,
        blending: THREE.AdditiveBlending
      });

      particleField = new THREE.Points(pGeometry, pMaterial);
      scene.add(particleField);

      scene.add(laptopGroup);

      // Event listeners
      window.addEventListener('resize', onWindowResize);
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('scroll', onScroll, { passive: true });

      // Start animation loop
      animate();
    } catch (err) {
      console.warn('Three.js initialization failed, falling back to canvas:', err);
      initCanvasFallback();
    }
  }

  // Draw cyber terminal text on laptop screen
  function drawScreenTexture(ctx, w, h) {
    ctx.fillStyle = '#0a0e17';
    ctx.fillRect(0, 0, w, h);

    // Header bar
    ctx.fillStyle = '#101624';
    ctx.fillRect(0, 0, w, 40);
    ctx.fillStyle = '#ff5f56';
    ctx.beginPath(); ctx.arc(25, 20, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffbd2e';
    ctx.beginPath(); ctx.arc(45, 20, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#27c93f';
    ctx.beginPath(); ctx.arc(65, 20, 6, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#64748b';
    ctx.font = '16px "JetBrains Mono", monospace';
    ctx.fillText('bash - deepan@mern-core: ~/curaqueue', 95, 26);

    // Code lines
    ctx.font = '20px "JetBrains Mono", monospace';
    const lines = [
      { text: '// Deepan A — MERN Stack & ECE Hardware Logic', color: '#64748b' },
      { text: 'import { CuraQueueEngine } from "./services/queue";', color: '#d7b56d' },
      { text: 'import { WebSocketServer } from "ws";', color: '#d7b56d' },
      { text: 'import { PatientTriageSchema } from "./models/patient";', color: '#f0d99a' },
      { text: '', color: '' },
      { text: 'const wss = new WebSocketServer({ port: 8080, latency: "14ms" });', color: '#f8fafc' },
      { text: 'wss.on("connection", (socket) => {', color: '#9c7d43' },
      { text: '  console.log("⚡ Live patient stream linked (Uptime: 99.98%)");', color: '#f0d99a' },
      { text: '  socket.emit("triage:ready", { baselineWait: "18m", patients: 14 });', color: '#facc15' },
      { text: '});', color: '#9c7d43' },
      { text: '', color: '' },
      { text: 'export async function deployMERNCluster() {', color: '#d7b56d' },
      { text: '  await mongoose.connect(process.env.MONGO_URI);', color: '#f0d99a' },
      { text: '  return { status: "ACTIVE", responseTime: "14ms" };', color: '#f8fafc' },
      { text: '}', color: '#d7b56d' }
    ];

    let y = 80;
    lines.forEach((line) => {
      if (line.text) {
        ctx.fillStyle = line.color;
        ctx.fillText(line.text, 30, y);
      }
      y += 32;
    });

    // Ambient glow overlay
    ctx.fillStyle = 'rgba(0, 242, 254, 0.05)';
    ctx.fillRect(0, 40, w, h - 40);
  }

  function onWindowResize() {
    if (!renderer || !camera || !container) return;
    windowHalfX = window.innerWidth / 2;
    windowHalfY = window.innerHeight / 2;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  }

  function onMouseMove(event) {
    mouseX = (event.clientX - windowHalfX) * 0.0008;
    mouseY = (event.clientY - windowHalfY) * 0.0008;
  }

  function onScroll() {
    const heroEl = document.getElementById('hero');
    const aboutEl = document.getElementById('about');
    if (!heroEl) return;

    const scrollY = window.pageYOffset || document.documentElement.scrollTop;
    const heroHeight = heroEl.offsetHeight;

    // Transition progress: 0 when at hero top, 1 when approaching about section
    const progress = Math.min(1, Math.max(0, scrollY / (heroHeight * 0.85)));
    targetScrollProgress = progress;

    // Rearrange text elements and trigger background transition smoothly
    const heroPitch = document.getElementById('hero-pitch-container');
    const aboutReveal = document.getElementById('about-narrative-container');

    if (heroPitch) {
      heroPitch.style.transform = `translateY(-${progress * 90}px)`;
      heroPitch.style.opacity = `${Math.max(0, 1 - progress * 1.4)}`;
      heroPitch.style.filter = `blur(${progress * 6}px)`;
    }

    if (aboutReveal) {
      aboutReveal.style.transform = `translateY(${(1 - progress) * 50}px)`;
      aboutReveal.style.opacity = `${Math.max(0, (progress - 0.2) * 1.35)}`;
    }

    // Dynamic background shift
    document.documentElement.style.setProperty('--scroll-progress', progress.toFixed(3));
  }

  let clock = 0;
  function animate() {
    requestAnimationFrame(animate);
    clock += 0.016;

    // Smooth scroll interpolation (lerp)
    scrollProgress += (targetScrollProgress - scrollProgress) * 0.1;

    // Smooth mouse parallax
    targetX += (mouseX - targetX) * 0.05;
    targetY += (mouseY - targetY) * 0.05;

    // UNIQUE MOTION SLIDE: Camera Flight through 3D Scene
    if (camera) {
      // Camera moves forward from z=7.5 down to z=2.8 (flying into the workstation)
      const baseZ = 7.5;
      const targetZ = 7.5 - scrollProgress * 4.9;
      camera.position.z = targetZ;

      // Camera descends and centers
      const baseY = 2.2;
      const targetYCam = 2.2 - scrollProgress * 1.6;
      camera.position.y = targetYCam + targetY * 0.6;
      camera.position.x = targetX * 1.2 * (1 - scrollProgress * 0.5);

      // Camera focal point tilts downward into the holographic interface
      camera.lookAt(0, 0.2 - scrollProgress * 0.3, 0);
    }

    if (laptopGroup) {
      // Floating oscillation (dampened as user scrolls deeper)
      const osc = Math.sin(clock * 1.5) * 0.1 * (1 - scrollProgress * 0.7);
      laptopGroup.position.y = -0.2 + osc;
      
      // Laptop rotates and transforms during scroll motion slide
      laptopGroup.rotation.y = -0.35 + targetX * 1.2 + (scrollProgress * 0.65) + Math.sin(clock * 0.6) * 0.03;
      laptopGroup.rotation.x = 0.15 - targetY * 0.8 + (scrollProgress * 0.25);
      laptopGroup.rotation.z = Math.sin(clock * 0.8) * 0.02;

      // Animate orbiting tech nodes
      const nodes = laptopGroup.children[2];
      if (nodes && nodes.children) {
        nodes.children.forEach((child) => {
          const d = child.userData;
          d.angle += d.speed * (1 + scrollProgress * 1.5);
          const currentDist = d.dist * (1 + scrollProgress * 0.4);
          child.position.x = Math.cos(d.angle) * currentDist;
          child.position.z = Math.sin(d.angle) * currentDist;
          child.position.y = Math.sin(d.angle * 2 + clock) * 0.5;
          child.rotation.x += 0.02;
          child.rotation.y += 0.03;
        });
      }
    }

    // Animate and expand orbit rings during scroll motion slide
    orbitRings.forEach((ring) => {
      ring.rotation.z += ring.userData.rotSpeed * (1 + scrollProgress * 2.0);
      ring.rotation.y += ring.userData.rotSpeed * 0.5;
      
      // Rings expand as camera passes through them
      const scale = 1 + scrollProgress * 0.75;
      ring.scale.set(scale, scale, scale);
    });

    // Particle drift & slipstream acceleration
    if (particleField) {
      particleField.rotation.y = clock * 0.02 + targetX * 0.2;
      particleField.rotation.x = clock * 0.01 - targetY * 0.2;

      // In Eco mode, skip heavy computations
      if (!document.body.classList.contains('eco-mode')) {
        const positions = particleField.geometry.attributes.position.array;
        for (let i = 2; i < positions.length; i += 3) {
          positions[i] += (0.02 + scrollProgress * 0.15); // stream toward camera
          if (positions[i] > 8) positions[i] = -8;
        }
        particleField.geometry.attributes.position.needsUpdate = true;
      }
    }

    if (renderer && scene && camera) {
      renderer.render(scene, camera);
    }
  }

  // Pure Canvas Fallback in case WebGL is disabled or Three.js CDN fails
  function initCanvasFallback() {
    const canvas = document.createElement('canvas');
    canvas.className = 'w-full h-full';
    container.innerHTML = '';
    container.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    function resize() {
      canvas.width = container.clientWidth || window.innerWidth;
      canvas.height = container.clientHeight || window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    const particles = Array.from({ length: 65 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 2 + 1,
      vx: (Math.random() - 0.5) * 0.8,
      vy: (Math.random() - 0.5) * 0.8,
      color: ['#d7b56d', '#9c7d43', '#f0d99a'][Math.floor(Math.random() * 3)]
    }));

    function drawFallback() {
      ctx.fillStyle = '#07090e';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        p1.x += p1.vx;
        p1.y += p1.vy;
        if (p1.x < 0 || p1.x > canvas.width) p1.vx *= -1;
        if (p1.y < 0 || p1.y > canvas.height) p1.vy *= -1;

        ctx.fillStyle = p1.color;
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
          if (dist < 120) {
            ctx.strokeStyle = `rgba(0, 242, 254, ${1 - dist / 120 * 0.8})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(drawFallback);
    }
    drawFallback();
  }

  // Load Three.js if not yet loaded via CDN
  if (typeof THREE === 'undefined') {
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    script.onload = () => {
      isThreeAvailable = true;
      initThree();
    };
    script.onerror = () => {
      initCanvasFallback();
    };
    document.head.appendChild(script);
  } else {
    initThree();
  }
})();

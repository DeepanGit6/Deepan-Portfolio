/**
 * SkillOrbit - Interactive 3D Skill Constellation & Orbit System
 * Strictly displays all 14 required skills for Deepan A:
 * Java, JavaScript, HTML5, CSS3, React.js, Node.js, Express.js,
 * MongoDB, Mongoose, REST APIs, JWT, Git, GitHub, Postman.
 */

(function () {
  const container = document.getElementById('skill-orbit-canvas-container');
  if (!container) return;

  const skillsData = [
    {
      id: 'react',
      name: 'React.js',
      category: 'Frontend Development',
      badge: 'Core UI Framework',
      color: '#00f2fe',
      icon: '⚛️',
      summary: 'Architecting high-performance, component-driven client applications with state management and dynamic renders.',
      usage: 'Core frontend framework used in Flagship CuraQueue, Resume Project, and AI Chatbot interfaces.'
    },
    {
      id: 'node',
      name: 'Node.js',
      category: 'Backend Architecture',
      badge: 'Runtime Engine',
      color: '#00f5a0',
      icon: '🟢',
      summary: 'Asynchronous event-driven runtime powering scalable backend services, WebSockets streaming, and micro-APIs.',
      usage: 'Powers the server architecture for CuraQueue real-time queue broadcasting and API routes.'
    },
    {
      id: 'express',
      name: 'Express.js',
      category: 'Backend Architecture',
      badge: 'Server Framework',
      color: '#94a3b8',
      icon: '⚡',
      summary: 'Lightweight web framework designed for robust routing, middleware chaining, and high-throughput REST APIs.',
      usage: 'Routing and API controllers for CuraQueue, Resume Project, and Student Track services.'
    },
    {
      id: 'mongodb',
      name: 'MongoDB',
      category: 'Database Systems',
      badge: 'NoSQL Document Store',
      color: '#10b981',
      icon: '🍃',
      summary: 'NoSQL document database optimized for schema validation, rapid indexing, and flexible data modeling.',
      usage: 'Primary data store for patient records, queue states, and user profiles in CuraQueue.'
    },
    {
      id: 'mongoose',
      name: 'Mongoose',
      category: 'Database Systems',
      badge: 'ODM & Schema Validation',
      color: '#ef4444',
      icon: '🦔',
      summary: 'Elegant MongoDB object modeling for Node.js, managing rigorous schema constraints, middleware hooks, and aggregation pipelines.',
      usage: 'Enforces strict data schemas for patient triage records, clinic room states, and audit trails in CuraQueue.'
    },
    {
      id: 'js',
      name: 'JavaScript (ES6+)',
      category: 'Frontend Development',
      badge: 'Core Language',
      color: '#facc15',
      icon: '🟡',
      summary: 'Mastery of modern ECMAScript standards: async/await, closures, functional array pipelines, and DOM events.',
      usage: 'Used across full-stack MERN modules, client animations, and backend business logic.'
    },
    {
      id: 'html5',
      name: 'HTML5',
      category: 'Frontend Development',
      badge: 'Semantic Markup',
      color: '#f97316',
      icon: '🌐',
      summary: 'Semantic markup structuring accessible, SEO-optimized, and device-responsive web application layouts.',
      usage: 'Foundation for Student Track dashboard, CuraQueue UI, and portfolio applications.'
    },
    {
      id: 'css3',
      name: 'CSS3',
      category: 'Frontend Development',
      badge: 'Styling & Motion',
      color: '#38bdf8',
      icon: '🎨',
      summary: 'Modern styling systems including Flexbox, CSS Grid, custom properties, glassmorphism, and responsive transitions.',
      usage: 'Crafted custom glassmorphism and real-time waiting line dashboards.'
    },
    {
      id: 'rest',
      name: 'REST APIs',
      category: 'Backend Architecture',
      badge: 'Architecture Pattern',
      color: '#a855f7',
      icon: '🔌',
      summary: 'Designing uniform resource identifiers, HTTP status codes, structured JSON payloads, and high-efficiency endpoints.',
      usage: 'Standard communication protocol between MERN frontends and Node.js backend controllers.'
    },
    {
      id: 'jwt',
      name: 'JWT',
      category: 'Backend Architecture',
      badge: 'Auth & Security',
      color: '#ec4899',
      icon: '🔐',
      summary: 'JSON Web Tokens for stateless, secure user authentication, role-based authorization, and tamper-proof session claims.',
      usage: 'Securing doctor/staff consultation logins and patient queue verification tokens across CuraQueue endpoints.'
    },
    {
      id: 'java',
      name: 'Java',
      category: 'Languages',
      badge: 'Core OOP Logic',
      color: '#f59e0b',
      icon: '☕',
      summary: 'Strong foundation in Object-Oriented Programming (encapsulation, inheritance, polymorphism, and modular class design).',
      usage: 'Built the core backend logic, analytics modeling, and processing in the Student Track project.'
    },
    {
      id: 'git',
      name: 'Git',
      category: 'Developer Tools',
      badge: 'Version Control',
      color: '#f43f5e',
      icon: '🌿',
      summary: 'Branch management, commit hygiene, merge resolution, and collaborative distributed development workflows.',
      usage: 'Version control across all production repositories and student engineering cycles.'
    },
    {
      id: 'github',
      name: 'GitHub',
      category: 'Developer Tools',
      badge: 'Collaboration & CI',
      color: '#e2e8f0',
      icon: '🐙',
      summary: 'Hosting open-source repositories, tracking issues, managing releases, and showcasing full-stack codebases.',
      usage: 'Active project maintenance and version history at https://github.com/DeepanGit6'
    },
    {
      id: 'postman',
      name: 'Postman',
      category: 'Developer Tools',
      badge: 'API Testing & Mocking',
      color: '#ff6c37',
      icon: '🚀',
      summary: 'Comprehensive API testing, request automated validation, collection runners, environment variables, and endpoint documentation.',
      usage: 'Stress-tested CuraQueue and Student Track REST endpoints for 14ms response times and edge cases.'
    }
  ];

  // Canvas 3D Sphere Renderer
  const canvas = document.createElement('canvas');
  container.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  let width = container.clientWidth || 800;
  let height = container.clientHeight || 500;
  let dpr = window.devicePixelRatio || 1;

  function resize() {
    width = container.clientWidth || 800;
    height = container.clientHeight || 500;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.scale(dpr, dpr);
  }
  resize();
  window.addEventListener('resize', resize);

  // Position nodes on a 3D sphere using Fibonacci lattice
  let radius = Math.min(width, height) * 0.38;
  const nodes = skillsData.map((skill, i) => {
    const phi = Math.acos(1 - 2 * (i + 0.5) / skillsData.length);
    const theta = Math.PI * (1 + 5 ** 0.5) * (i + 0.5);
    return {
      skill,
      x: radius * Math.cos(theta) * Math.sin(phi),
      y: radius * Math.sin(theta) * Math.sin(phi),
      z: radius * Math.cos(phi),
      projX: 0,
      projY: 0,
      scale: 1,
      alpha: 1,
      hovered: false,
      filteredOut: false
    };
  });

  // Rotation angles
  let rotX = 0.2;
  let rotY = 0.3;
  let targetRotX = 0.2;
  let targetRotY = 0.3;
  let autoRotate = true;
  let isDragging = false;
  let startX = 0, startY = 0;
  let activeFilter = 'all';

  // Mouse & Touch Interaction
  canvas.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
    autoRotate = false;
  });

  window.addEventListener('mouseup', () => {
    if (isDragging) {
      isDragging = false;
    }
  });

  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const mouseCanvasX = e.clientX - rect.left;
    const mouseCanvasY = e.clientY - rect.top;

    if (isDragging) {
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      targetRotY += dx * 0.006;
      targetRotX += dy * 0.006;
      startX = e.clientX;
      startY = e.clientY;
    } else {
      // Check node hover
      let foundHover = false;
      nodes.forEach((node) => {
        const dist = Math.hypot(mouseCanvasX - node.projX, mouseCanvasY - node.projY);
        const hitRadius = 24 * node.scale;
        if (dist < hitRadius && node.z > -radius * 0.4 && !node.filteredOut) {
          if (!node.hovered) {
            node.hovered = true;
            updateInspector(node.skill);
            if (window.soundEngine) window.soundEngine.playHover();
          }
          foundHover = true;
        } else {
          node.hovered = false;
        }
      });
      canvas.style.cursor = foundHover ? 'pointer' : (isDragging ? 'grabbing' : 'grab');
    }
  });

  // Touch Support
  canvas.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      isDragging = true;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      autoRotate = false;
    }
  }, { passive: true });

  canvas.addEventListener('touchmove', (e) => {
    if (isDragging && e.touches.length === 1) {
      const dx = e.touches[0].clientX - startX;
      const dy = e.touches[0].clientY - startY;
      targetRotY += dx * 0.008;
      targetRotX += dy * 0.008;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }
  }, { passive: true });

  canvas.addEventListener('touchend', () => {
    isDragging = false;
  });

  // Click on Canvas node
  canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    nodes.forEach((node) => {
      const dist = Math.hypot(clickX - node.projX, clickY - node.projY);
      if (dist < 28 * node.scale && !node.filteredOut) {
        updateInspector(node.skill);
        if (window.soundEngine) window.soundEngine.playClick();
      }
    });
  });

  // Auto-rotate toggle button
  const toggleBtn = document.getElementById('toggle-orbit-autorotate');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      autoRotate = !autoRotate;
      toggleBtn.innerHTML = autoRotate ? '⏸ Pause Orbit' : '▶ Resume Orbit';
      if (window.soundEngine) window.soundEngine.playClick();
    });
  }

  // Filter Categories
  window.filterSkillsCategory = function (category) {
    activeFilter = category.toLowerCase();
    nodes.forEach((node) => {
      const cat = node.skill.category.toLowerCase();
      if (activeFilter === 'all') {
        node.filteredOut = false;
      } else if (activeFilter === 'frontend' && cat.includes('frontend')) {
        node.filteredOut = false;
      } else if (activeFilter === 'backend' && cat.includes('backend')) {
        node.filteredOut = false;
      } else if (activeFilter === 'database' && cat.includes('database')) {
        node.filteredOut = false;
      } else if (activeFilter === 'languages' && (cat.includes('languages') || cat.includes('programming'))) {
        node.filteredOut = false;
      } else if (activeFilter === 'tools' && cat.includes('tools')) {
        node.filteredOut = false;
      } else {
        node.filteredOut = true;
      }
    });

    // Update active button state
    document.querySelectorAll('.skill-filter-btn').forEach((btn) => {
      if (btn.dataset.category === activeFilter) {
        btn.classList.add('bg-cyan-500/20', 'border-cyan-400', 'text-cyan-300');
        btn.classList.remove('bg-white/5', 'border-white/10', 'text-slate-400');
      } else {
        btn.classList.remove('bg-cyan-500/20', 'border-cyan-400', 'text-cyan-300');
        btn.classList.add('bg-white/5', 'border-white/10', 'text-slate-400');
      }
    });

    // Pick first non-filtered node for inspector
    const firstActive = nodes.find(n => !n.filteredOut);
    if (firstActive) updateInspector(firstActive.skill);
  };

  // Live Inspector Updater
  function updateInspector(skill) {
    const titleEl = document.getElementById('inspector-title');
    const badgeEl = document.getElementById('inspector-badge');
    const categoryEl = document.getElementById('inspector-category');
    const descEl = document.getElementById('inspector-desc');
    const usageEl = document.getElementById('inspector-usage');
    const dotEl = document.getElementById('inspector-dot');

    if (titleEl) titleEl.textContent = skill.name;
    if (badgeEl) badgeEl.textContent = skill.badge;
    if (categoryEl) categoryEl.textContent = skill.category;
    if (descEl) descEl.textContent = skill.summary;
    if (usageEl) usageEl.textContent = skill.usage;
    if (dotEl) {
      dotEl.style.backgroundColor = skill.color;
      dotEl.style.boxShadow = `0 0 12px ${skill.color}`;
    }
  }

  // Animation Loop
  function animate() {
    requestAnimationFrame(animate);

    // Skip if Eco mode active and not interacting
    if (document.body.classList.contains('eco-mode') && !isDragging && !autoRotate) {
      return;
    }

    if (autoRotate) {
      targetRotY += 0.003;
    }

    rotX += (targetRotX - rotX) * 0.1;
    rotY += (targetRotY - rotY) * 0.1;

    ctx.clearRect(0, 0, width, height);

    const cx = width / 2;
    const cy = height / 2;
    radius = Math.min(width, height) * 0.38;

    // Draw orbital latitude rings for 3D depth
    ctx.save();
    ctx.strokeStyle = 'rgba(0, 242, 254, 0.08)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 0.98, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(127, 0, 255, 0.06)';
    ctx.beginPath();
    ctx.ellipse(cx, cy, radius * 0.98, radius * 0.35, rotX, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Rotate and project nodes
    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);

    nodes.forEach((node) => {
      // Rotate around Y
      let x1 = node.x * cosY - node.z * sinY;
      let z1 = node.x * sinY + node.z * cosY;

      // Rotate around X
      let y2 = node.y * cosX - z1 * sinX;
      let z2 = node.y * sinX + z1 * cosX;

      // Perspective projection
      const cameraDistance = radius * 2.2;
      const fovScale = cameraDistance / (cameraDistance - z2);

      node.projX = cx + x1 * fovScale;
      node.projY = cy + y2 * fovScale;
      node.scale = fovScale;
      node.alpha = (z2 + radius) / (2 * radius); // 0 (far) to 1 (near)
      node.alpha = Math.max(0.15, Math.min(1, node.alpha));
      node.zDepth = z2;
    });

    // Sort by depth (back to front)
    nodes.sort((a, b) => a.zDepth - b.zDepth);

    // Draw connector constellation lines between close nodes
    ctx.lineWidth = 0.8;
    for (let i = 0; i < nodes.length; i++) {
      if (nodes[i].filteredOut) continue;
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[j].filteredOut) continue;
        const dx = nodes[i].projX - nodes[j].projX;
        const dy = nodes[i].projY - nodes[j].projY;
        const dist = Math.hypot(dx, dy);

        if (dist < 120 * nodes[i].scale) {
          const lineAlpha = (1 - dist / (120 * nodes[i].scale)) * 0.18 * Math.min(nodes[i].alpha, nodes[j].alpha);
          ctx.strokeStyle = `rgba(0, 242, 254, ${lineAlpha})`;
          ctx.beginPath();
          ctx.moveTo(nodes[i].projX, nodes[i].projY);
          ctx.lineTo(nodes[j].projX, nodes[j].projY);
          ctx.stroke();
        }
      }
    }

    // Render node cards / badges
    nodes.forEach((node) => {
      const isFiltered = node.filteredOut;
      const alpha = isFiltered ? 0.08 : node.alpha;
      const size = (node.hovered ? 26 : 20) * node.scale;

      ctx.save();
      ctx.translate(node.projX, node.projY);

      // Glow behind near nodes
      if (node.alpha > 0.6 && !isFiltered) {
        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 1.8);
        gradient.addColorStop(0, `${node.skill.color}33`);
        gradient.addColorStop(1, 'transparent');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(0, 0, size * 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Outer pill background
      ctx.fillStyle = node.hovered
        ? 'rgba(0, 242, 254, 0.25)'
        : `rgba(16, 22, 36, ${Math.max(0.6, alpha * 0.95)})`;
      ctx.strokeStyle = node.hovered
        ? '#00f2fe'
        : `rgba(255, 255, 255, ${alpha * 0.25})`;
      ctx.lineWidth = node.hovered ? 1.5 : 1;

      // Pill dimensions
      ctx.font = `600 ${Math.max(10, 11 * node.scale)}px "JetBrains Mono", monospace`;
      const textWidth = ctx.measureText(node.skill.name).width;
      const pillWidth = textWidth + 28 * node.scale;
      const pillHeight = 24 * node.scale;

      // Rounded rect pill
      ctx.beginPath();
      ctx.roundRect(-pillWidth / 2, -pillHeight / 2, pillWidth, pillHeight, pillHeight / 2);
      ctx.fill();
      ctx.stroke();

      // Skill Category Accent Dot
      ctx.fillStyle = node.skill.color;
      ctx.beginPath();
      ctx.arc(-pillWidth / 2 + 10 * node.scale, 0, 3.5 * node.scale, 0, Math.PI * 2);
      ctx.fill();

      // Skill Name Text
      ctx.fillStyle = node.hovered
        ? '#ffffff'
        : `rgba(248, 250, 252, ${Math.max(0.4, alpha)})`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(node.skill.name, -pillWidth / 2 + 18 * node.scale, 0);

      ctx.restore();
    });
  }

  animate();
  updateInspector(skillsData[0]); // default to React
})();

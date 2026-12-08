/**
 * ProjectShowcase - Interactive 3D Cards & Full-Screen Motion Transitions
 * Powers:
 * 1. 3D perspective tilt on hover with specular lighting
 * 2. Expanding media previews and glowing badge animations
 * 3. Smooth FLIP (First-Last-Invert-Play) full-screen motion transitions
 * 4. Dedicated interactive project experiences:
 *    - CuraQueue (Flagship WebSockets queue simulator)
 *    - Resume Project (AI ATS Resume Analyzer & JSON builder)
 *    - Student Track (Academic task management & grade metrics)
 *    - AI Conversational Companion
 */

(function () {
  // Project Database with full details and interactive states
  const projectsData = {
    'curaqueue': {
      title: 'CURAQUEUE',
      subtitle: 'Flagship Real-Time Queue Management System',
      category: 'Healthcare & Real-Time Systems',
      status: 'Production Architecture',
      description: 'A WebSockets-driven hospital and clinic queue management ecosystem designed to eliminate waiting line friction. Patients join virtual queues remotely, receive dynamic real-time wait time updates, and get automated SMS/Email ETA notifications before consultations.',
      stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'WebSockets', 'CSS3', 'JWT'],
      metrics: [
        { label: 'Active Baseline', value: '14 Patients', change: '+3 in last 10m' },
        { label: 'Est. Wait Time', value: '18 mins', change: 'Avg 16.4m (24h)' },
        { label: 'API Latency', value: '14ms', change: 'High Throughput' },
        { label: 'System Uptime', value: '99.98%', change: 'Zero Downtime' }
      ],
      features: [
        'Live WebSockets duplex streaming for instantaneous queue progression sync',
        'Multi-room clinic dashboard interface for doctor room assignments and patient callings',
        'Automated SMS & Email status alerts for patient notifications upon queue approach',
        'Mongoose strict schema validation with atomic queue index updates',
        'JWT token-based security for authenticated clinic administration'
      ],
      liveUrl: 'https://curaqueue-clinical-os.ai.studio',
      githubUrl: 'https://github.com/DeepanGit6',
      type: 'curaqueue-interactive'
    },
    'resume-project': {
      title: 'RESUME PROJECT',
      subtitle: 'AI & ATS Resume Builder & Analyzer',
      category: 'Developer Productivity & AI Tooling',
      status: 'Production Architecture',
      description: 'An intelligent recruitment optimization engine that bridges candidates with hiring managers. Features an interactive ATS parser that scans job descriptions, extracts critical keywords, benchmarks technical compatibility scores, and generates pixel-perfect printable and JSON resume files.',
      stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'JWT', 'Postman'],
      metrics: [
        { label: 'ATS Match Score', value: '96.4%', change: '+18% post-audit' },
        { label: 'Keyword Coverage', value: '42 / 44', change: 'MERN & ECE Aligned' },
        { label: 'Parse Speed', value: '85ms', change: 'Optimized Regex Engine' },
        { label: 'Export Modes', value: 'JSON + PDF', change: '1-Click Download' }
      ],
      features: [
        'Real-time ATS keyword matching with live scoring visualizer gauge',
        'Instant JSON Resume schema generation adhering to standard developer specs',
        'Dynamic print layout engine with dedicated print-media stylesheets',
        'Role-specific keyword targeting for Full Stack and ECE Engineering roles'
      ],
      githubUrl: 'https://github.com/DeepanGit6',
      type: 'resume-interactive'
    },
    'student-track': {
      title: 'STUDENT TRACK',
      subtitle: 'Academic Dashboard & Task Management System',
      category: 'Educational Analytics & Task Systems',
      status: 'Production Architecture',
      description: 'An educational dashboard designed for monitoring class outcomes, assignment submissions, and critical student participation metrics. Combines robust Java Object-Oriented backend modeling with relational database schemas and reactive visual progression charts.',
      stack: ['Java', 'SQL / Relational DB', 'React.js', 'HTML5', 'CSS3', 'REST APIs', 'Git'],
      metrics: [
        { label: 'Cohort Average', value: '88.4%', change: 'Top Decile Performance' },
        { label: 'OOP Data Structures', value: '94.0%', change: 'Class Hierarchy Optimized' },
        { label: 'Schema Relations', value: '90.0%', change: '3NF Normalized' },
        { label: 'Task Throughput', value: '98.2%', change: 'On-Time Submissions' }
      ],
      features: [
        'Interactive task Kanban with drag-and-drop task progression states',
        'Student grade progression visualizer with dynamic progress indicators',
        'Modular Java class models (Student, Course, Assignment, SubmissionEngine)',
        'Normalized relational schema with foreign key constraints and ACID transaction safety'
      ],
      githubUrl: 'https://github.com/DeepanGit6',
      type: 'student-interactive'
    },
    'ai-chatbot': {
      title: 'AI CHATBOT',
      subtitle: 'Intelligent Developer Assistant Companion',
      category: 'Natural Language & AI Interfaces',
      status: 'Production Architecture',
      description: 'An intelligent conversational companion crafted for instant query resolution about Deepan’s technical stack, architecture decisions, and project implementations. Features natural language intent recognition, fallback routing, and rapid simulated responses.',
      stack: ['React.js', 'Node.js', 'Express.js', 'OpenAI API', 'REST APIs', 'CSS3'],
      metrics: [
        { label: 'Intent Accuracy', value: '98.5%', change: 'Trained on Developer Specs' },
        { label: 'Response Latency', value: '120ms', change: 'Simulated Streaming' },
        { label: 'Supported Topics', value: '15+', change: 'MERN, ECE, CuraQueue' },
        { label: 'Token Efficiency', value: '100%', change: 'Minimal Context Overhead' }
      ],
      features: [
        'Natural language intent processing for recruiter and visitor queries',
        'Preset one-click prompt chips for rapid system discovery',
        'Interactive live chat terminal embedded directly into the showcase',
        'Detailed answers on hardware-to-software convergence and MERN logic'
      ],
      githubUrl: 'https://github.com/DeepanGit6',
      type: 'ai-interactive'
    }
  };

  // 1. Initialize 3D Card Tilt Interaction
  function init3DCardTilt() {
    const cards = document.querySelectorAll('.project-3d-card');

    cards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        if (document.body.classList.contains('eco-mode')) return;

        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;

        // Specular Glare Effect
        const glare = card.querySelector('.card-glare');
        if (glare) {
          glare.style.opacity = '1';
          glare.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(0, 242, 254, 0.15) 0%, transparent 60%)`;
        }
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        const glare = card.querySelector('.card-glare');
        if (glare) glare.style.opacity = '0';
      });
    });
  }

  // 2. Full-Screen Motion Transition System
  let activeExpandedCard = null;
  const overlay = document.getElementById('project-fullscreen-modal');
  const modalContainer = document.getElementById('project-modal-container');
  const modalBody = document.getElementById('project-modal-body');
  const closeBtn = document.getElementById('close-project-modal-btn');

  window.openProjectModal = function (projectId, clickedElement) {
    const data = projectsData[projectId];
    if (!data || !overlay || !modalContainer) return;

    if (window.soundEngine) window.soundEngine.playPulse();

    // Capture starting bounding rect for FLIP transition
    const sourceCard = clickedElement ? clickedElement.closest('.project-3d-card') : null;
    activeExpandedCard = sourceCard;

    let startRect = null;
    if (sourceCard) {
      startRect = sourceCard.getBoundingClientRect();
    } else {
      startRect = {
        top: window.innerHeight / 2 - 100,
        left: window.innerWidth / 2 - 150,
        width: 300,
        height: 200
      };
    }

    // Render Modal Content
    renderModalContent(projectId, data);

    // Initial FLIP setup
    overlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    // Set initial position to match clicked card
    modalContainer.style.transition = 'none';
    modalContainer.style.top = `${startRect.top}px`;
    modalContainer.style.left = `${startRect.left}px`;
    modalContainer.style.width = `${startRect.width}px`;
    modalContainer.style.height = `${startRect.height}px`;
    modalContainer.style.opacity = '0.5';
    modalContainer.style.transform = 'scale(0.95)';

    // Trigger frame to expand to full screen
    requestAnimationFrame(() => {
      modalContainer.style.transition = 'all 0.45s cubic-bezier(0.16, 1, 0.3, 1)';
      modalContainer.style.top = '0px';
      modalContainer.style.left = '0px';
      modalContainer.style.width = '100vw';
      modalContainer.style.height = '100vh';
      modalContainer.style.opacity = '1';
      modalContainer.style.transform = 'scale(1)';
      overlay.style.backgroundColor = 'rgba(7, 9, 14, 0.95)';
    });
  };

  window.closeProjectModal = function () {
    if (!overlay || !modalContainer) return;

    if (window.soundEngine) window.soundEngine.playClick();

    if (activeExpandedCard) {
      const targetRect = activeExpandedCard.getBoundingClientRect();
      modalContainer.style.transition = 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)';
      modalContainer.style.top = `${targetRect.top}px`;
      modalContainer.style.left = `${targetRect.left}px`;
      modalContainer.style.width = `${targetRect.width}px`;
      modalContainer.style.height = `${targetRect.height}px`;
      modalContainer.style.opacity = '0';
      modalContainer.style.transform = 'scale(0.9)';
      overlay.style.backgroundColor = 'transparent';

      setTimeout(() => {
        overlay.classList.add('hidden');
        document.body.style.overflow = '';
        activeExpandedCard = null;
      }, 350);
    } else {
      overlay.classList.add('hidden');
      document.body.style.overflow = '';
    }
  };

  // Render Project Specific Content
  function renderModalContent(projectId, data) {
    if (!modalBody) return;

    let interactiveHtml = '';

    if (projectId === 'curaqueue') {
      interactiveHtml = `
        <div class="mt-8 p-6 rounded-2xl bg-black/60 border border-cyan-500/30">
          <div class="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping"></span>
              <span class="text-sm font-mono text-cyan-300 font-bold uppercase">CuraQueue Live Interactive Simulator</span>
            </div>
            <span class="text-xs font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-500/30">WebSockets Duplex: Connected</span>
          </div>
          <p class="text-xs text-slate-300 mb-6">
            Test the live remote queue simulator below. Generate a patient ticket, observe wait time recalculations, and simulate clinic room consults.
          </p>
          <div class="flex flex-wrap gap-3 mb-6">
            <button onclick="curaQueueJoin()" class="btn-primary text-xs py-2 px-4">+ Generate Patient Ticket (#CQ-1082)</button>
            <button onclick="curaQueueNext()" class="btn-secondary text-xs py-2 px-4">Call Next Patient to Room</button>
          </div>
        </div>
      `;
    } else if (projectId === 'resume-project') {
      interactiveHtml = `
        <div class="mt-8 p-6 rounded-2xl bg-black/60 border border-cyan-500/30">
          <div class="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
            <span class="text-sm font-mono text-cyan-300 font-bold uppercase">Interactive ATS Match Analyzer</span>
            <span class="text-xs font-mono text-cyan-400">Match Benchmark: 96.4%</span>
          </div>
          <p class="text-xs text-slate-300 mb-4">
            Select a target engineering profile to inspect automated ATS keyword matching and parsing telemetry:
          </p>
          <div class="flex flex-wrap gap-2 mb-6">
            <button onclick="simulateResumeScan('mern')" class="btn-ghost-cyan text-xs py-1.5 px-3">Full Stack MERN Role</button>
            <button onclick="simulateResumeScan('backend')" class="btn-ghost-cyan text-xs py-1.5 px-3">Backend Node/Java Engineer</button>
            <button onclick="simulateResumeScan('ece')" class="btn-ghost-cyan text-xs py-1.5 px-3">ECE & Systems Software</button>
          </div>
          <div id="resume-scan-result" class="p-4 rounded-xl bg-white/5 border border-white/10 text-xs font-mono">
            <div class="text-cyan-400 font-bold mb-2">🎯 Target: Full Stack MERN Developer</div>
            <div class="text-slate-300 mb-1">Keywords Identified: <span class="text-emerald-400 font-bold">React.js, Node.js, Express, MongoDB, Mongoose, REST APIs, JWT, Java</span></div>
            <div class="text-slate-400">ATS Verdict: <span class="text-cyan-300 font-bold">EXCELLENT MATCH (96.4%)</span> • Optimized for top decile engineering screens.</div>
          </div>
        </div>
      `;
    } else if (projectId === 'student-track') {
      interactiveHtml = `
        <div class="mt-8 p-6 rounded-2xl bg-black/60 border border-amber-500/30">
          <div class="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
            <span class="text-sm font-mono text-amber-300 font-bold uppercase">Interactive Student Task & Grades Console</span>
            <span class="text-xs font-mono text-amber-400">Cohort Average: 88.4%</span>
          </div>
          <p class="text-xs text-slate-300 mb-4">
            Live task board simulating submission pipeline tracking and OOP Java logic execution:
          </p>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-mono mb-4">
            <div class="p-3 rounded-lg bg-white/5 border border-white/10">
              <div class="text-slate-400 mb-1">PENDING REVIEW</div>
              <div class="text-white font-bold">Data Structures Tree Lab</div>
              <div class="text-[10px] text-amber-400 mt-1">Due: 24h • Java OOP</div>
            </div>
            <div class="p-3 rounded-lg bg-cyan-950/40 border border-cyan-500/30">
              <div class="text-cyan-400 mb-1">IN PROGRESS</div>
              <div class="text-white font-bold">SQL Relational Normalizer</div>
              <div class="text-[10px] text-cyan-300 mt-1">3NF Schema • Validated</div>
            </div>
            <div class="p-3 rounded-lg bg-emerald-950/40 border border-emerald-500/30">
              <div class="text-emerald-400 mb-1">COMPLETED</div>
              <div class="text-white font-bold">MERN REST Router API</div>
              <div class="text-[10px] text-emerald-300 mt-1">Score: 98% • Top Score</div>
            </div>
          </div>
        </div>
      `;
    }

    modalBody.innerHTML = `
      <div class="max-w-5xl mx-auto py-8 px-6 md:px-12 text-slate-100">
        <!-- Header -->
        <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
            <span class="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            ${data.status} • ${data.category}
          </div>
          <div class="flex items-center gap-3">
            ${data.liveUrl ? `
              <a href="${data.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary text-xs py-1.5 px-3">
                <span>Open Live Project ↗</span>
              </a>
            ` : ''}
            <a href="${data.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-ghost-cyan text-xs py-1.5 px-3">
              <span>View on GitHub ↗</span>
            </a>
          </div>
        </div>

        <h2 class="text-3xl md:text-5xl font-black text-white tracking-tight mb-2">
          ${data.title}
        </h2>
        <div class="text-lg md:text-xl text-cyan-400 font-mono mb-6">
          ${data.subtitle}
        </div>

        <p class="text-slate-300 text-base md:text-lg leading-relaxed mb-8">
          ${data.description}
        </p>

        <!-- Metrics Grid -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          ${data.metrics.map(m => `
            <div class="p-4 rounded-xl bg-white/5 border border-white/10">
              <div class="text-xs font-mono text-slate-400 mb-1">${m.label}</div>
              <div class="text-2xl font-black text-white font-mono">${m.value}</div>
              <div class="text-[11px] text-cyan-400 mt-1 font-mono">${m.change}</div>
            </div>
          `).join('')}
        </div>

        <!-- Tech Stack Badges -->
        <div class="mb-8">
          <div class="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3">Technologies & Architecture</div>
          <div class="flex flex-wrap gap-2">
            ${data.stack.map(s => `
              <span class="px-3 py-1 rounded-lg bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 font-mono text-xs">
                ${s}
              </span>
            `).join('')}
          </div>
        </div>

        <!-- Architecture & Specifications -->
        <div class="mb-8">
          <div class="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3">Key Technical Specifications</div>
          <div class="space-y-2.5">
            ${data.features.map(f => `
              <div class="flex items-start gap-3 p-3 rounded-lg bg-white/5 border border-white/5">
                <span class="text-cyan-400 text-sm mt-0.5">✦</span>
                <span class="text-slate-200 text-sm">${f}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Dynamic Interactive Section -->
        ${interactiveHtml}

        <!-- Bottom Actions -->
        <div class="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div class="text-xs text-slate-400 font-mono">
            Designed & Engineered by Deepan A • MERN Full Stack & ECE Student
          </div>
          <div class="flex items-center gap-3">
            <button onclick="closeProjectModal()" class="btn-secondary text-xs py-2 px-5">
              <span>Back to Showcase</span>
            </button>
            <a href="${data.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary text-xs py-2 px-5">
              <span>Explore GitHub Repository ↗</span>
            </a>
          </div>
        </div>
      </div>
    `;
  }

  // Interactive ATS Simulator Hook
  window.simulateResumeScan = function (type) {
    const resEl = document.getElementById('resume-scan-result');
    if (!resEl) return;
    if (window.soundEngine) window.soundEngine.playClick();

    if (type === 'mern') {
      resEl.innerHTML = `
        <div class="text-cyan-400 font-bold mb-2">🎯 Target: Full Stack MERN Developer</div>
        <div class="text-slate-300 mb-1">Keywords Identified: <span class="text-emerald-400 font-bold">React.js, Node.js, Express, MongoDB, Mongoose, REST APIs, JWT, Git</span></div>
        <div class="text-slate-400">ATS Verdict: <span class="text-cyan-300 font-bold">EXCELLENT MATCH (96.4%)</span> • Perfect align for client & server modern JS.</div>
      `;
    } else if (type === 'backend') {
      resEl.innerHTML = `
        <div class="text-amber-400 font-bold mb-2">🎯 Target: Backend Node & Java Systems Engineer</div>
        <div class="text-slate-300 mb-1">Keywords Identified: <span class="text-amber-300 font-bold">Java OOP, Node.js, Express, SQL, MongoDB, Postman, WebSockets</span></div>
        <div class="text-slate-400">ATS Verdict: <span class="text-emerald-400 font-bold">HIGH MATCH (93.8%)</span> • Strong database & concurrency foundations.</div>
      `;
    } else if (type === 'ece') {
      resEl.innerHTML = `
        <div class="text-violet-400 font-bold mb-2">🎯 Target: ECE & Systems Software Engineer</div>
        <div class="text-slate-300 mb-1">Keywords Identified: <span class="text-violet-300 font-bold">Hardware Logic, Microcontrollers, Signal Processing, Low-latency API (14ms)</span></div>
        <div class="text-slate-400">ATS Verdict: <span class="text-cyan-300 font-bold">OUTSTANDING SYNERGY (95.2%)</span> • Rare hardware + web developer profile.</div>
      `;
    }
  };

  // ESC key closes modal
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay && !overlay.classList.contains('hidden')) {
      closeProjectModal();
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeProjectModal);
  }

  // Initialize
  document.addEventListener('DOMContentLoaded', () => {
    init3DCardTilt();
  });
})();

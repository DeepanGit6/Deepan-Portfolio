/**
 * JourneyTimeline - Interactive Animated Career & Learning Path
 * Powers the scroll-driven timeline and 3D depth reveals for:
 * 1. Education (B.E. ECE)
 * 2. Technical Learning (MERN, Systems, Java)
 * 3. Projects (CuraQueue, Resume Project, Student Track)
 * 4. Certifications
 */

(function () {
  const journeyMilestones = [
    {
      id: 'education',
      phase: 'FOUNDATION',
      title: 'B.E. in Electronics and Communication Engineering',
      institution: 'Anna University Affiliated College',
      status: 'In Progress (Undergraduate)',
      badge: 'Academic Core',
      color: '#00f2fe',
      icon: '🎓',
      desc: 'Grounding analytical logic in digital signal processing, microcontrollers, and boolean switching theory. Blending hardware-level precision with scalable modern software engineering.',
      skills: ['Digital Logic', 'Microcontrollers', 'Signals & Systems', 'Computer Networks']
    },
    {
      id: 'learning',
      phase: 'ARCHITECTURE',
      title: 'Full-Stack MERN & Systems Learning',
      institution: 'Self-Directed & Applied Engineering',
      status: 'Deep Competency',
      badge: 'Software Stack',
      color: '#00f5a0',
      icon: '⚡',
      desc: 'Mastering the full JavaScript lifecycle across frontend and backend. Developing component-driven UI with React, high-throughput asynchronous services in Node.js/Express, and robust MongoDB/Mongoose data schemas.',
      skills: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'JWT']
    },
    {
      id: 'projects',
      phase: 'PRODUCTION',
      title: 'Flagship Systems Engineering & Deployments',
      institution: 'Independent & Collaborative Products',
      status: 'Production Tested',
      badge: 'Real-World Products',
      color: '#38bdf8',
      icon: '🚀',
      desc: 'Engineered CuraQueue with real-time WebSockets queue syncing for healthcare facilities (14ms latency, 99.98% uptime). Built AI ATS Resume Parser and Student Track task management dashboards.',
      skills: ['CuraQueue', 'WebSockets', 'Resume Project', 'Student Track', 'Git/GitHub']
    },
    {
      id: 'certifications',
      phase: 'CREDENTIALS',
      title: 'Certified Full-Stack & Database Credentials',
      institution: 'Verified Industry Standards',
      status: 'Verified Badges',
      badge: 'Industry Certifications',
      color: '#a855f7',
      icon: '📜',
      desc: 'Achieved formal competencies in full-stack MERN development, database modeling, and Object-Oriented Java software engineering, establishing verified architectural practices.',
      skills: ['Full Stack MERN Path', 'OOP Java Credential', 'Database Modeling', 'API Validation'],
      certificate: {
        previewUrl: 'https://res.cloudinary.com/durp4i12/image/upload/c_limit,w_1400,q_auto,f_auto/v1796733534/smarted_certificate.png',
        fullUrl: 'https://res.cloudinary.com/durp4i12/image/upload/v1796733534/smarted_certificate.png',
        alt: 'SmartED certificate'
      }
    }
  ];

  function renderTimeline() {
    const container = document.getElementById('journey-timeline-container');
    if (!container) return;

    container.innerHTML = journeyMilestones.map((m, index) => {
      const isEven = index % 2 === 0;
      return `
        <div class="timeline-step relative flex items-start md:items-center gap-6 mb-12 opacity-0 translate-y-8 transition-all duration-700 ease-out" data-step="${index}">
          <!-- Timeline Pin & Glow Dot -->
          <div class="timeline-marker flex flex-col items-center flex-shrink-0 z-10">
            <div class="w-12 h-12 rounded-2xl flex items-center justify-center text-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 shadow-[0_0_20px_rgba(0,242,254,0.15)] group-hover:scale-110 transition-transform">
              ${m.icon}
            </div>
            <div class="timeline-connector-line w-0.5 h-16 bg-gradient-to-b from-cyan-400/40 via-violet-500/20 to-transparent mt-2"></div>
          </div>

          <!-- Timeline Card -->
          <div class="timeline-card-content flex-1 glass-card-interactive p-6 md:p-8 border-white/10 hover:border-cyan-500/30 transition-all">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span class="text-xs font-mono text-cyan-400 font-bold tracking-wider">${m.phase}</span>
              <span class="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono text-slate-300">
                ${m.badge} • ${m.status}
              </span>
            </div>

            <h3 class="text-xl md:text-2xl font-bold text-white mb-2">${m.title}</h3>
            <div class="text-xs font-mono text-slate-400 mb-4">${m.institution}</div>

            <p class="text-slate-300 text-sm leading-relaxed mb-4">${m.desc}</p>

            ${m.certificate ? `
              <a class="certificate-preview-link" href="${m.certificate.fullUrl}" target="_blank" rel="noopener noreferrer">
                <img class="certificate-preview" src="${m.certificate.previewUrl}" alt="${m.certificate.alt}" loading="lazy" decoding="async">
                <span class="certificate-view-label">View full-size certificate</span>
              </a>
            ` : ''}

            <div class="flex flex-wrap gap-2 pt-3 border-t border-white/5">
              ${m.skills.map(s => `
                <span class="px-2.5 py-1 rounded bg-black/40 border border-white/10 text-xs font-mono text-cyan-200">
                  ${s}
                </span>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Setup Intersection Observer for Scroll Reveals
    const steps = container.querySelectorAll('.timeline-step');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('opacity-0', 'translate-y-8');
          entry.target.classList.add('opacity-100', 'translate-y-0');
        }
      });
    }, { threshold: 0.15 });

    steps.forEach(step => observer.observe(step));
  }

  document.addEventListener('DOMContentLoaded', renderTimeline);
})();

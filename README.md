# Deepan A — Premium 3D Motion Portfolio

A state-of-the-art interactive 3D motion portfolio for **Deepan A**, MERN Full Stack Developer and Electronics & Communication Engineering (ECE) student.

Built strictly from Deepan's verified engineering credentials, metrics, and project architectures.

---

## 🌟 Key Features

1. **Cinematic 3D Developer Workspace (Hero)**:
   - Three.js WebGL canvas rendering a floating matte-black developer workstation, illuminated keyboard grid, angled code terminal lid, rotating telemetry data rings, ECE microchips, and ambient particle field.
   - Smooth mouse parallax and camera damping.
   - Dual Primary CTAs: "View Projects" and "Download Resume".
   - Procedural Canvas fallback if WebGL is unavailable.

2. **Unique Hero-to-About Motion Slide**:
   - Scroll-driven 3D camera flight gliding into the digital layers of the scene.
   - Smooth transformation of the 3D core and holographic rings.
   - Dynamic rearrangement of hero typography with depth blur.
   - Seamless reveal of the About section and its 4 interactive 3D cards.

3. **Interactive 3D Skill Orbit (All 14 Required Skills)**:
   - 3D spherical constellation of technical skills distributed via Fibonacci lattice.
   - Interactive 360° mouse drag, touch controls, and auto-rotation toggle.
   - Real-time **Skill Telemetry Inspector** dynamically displaying category, project usage, and proficiency details on hover/click.
   - Interactive category filter tabs: All, Frontend, Backend, Database, Languages, Tools.
   - Complete 14-skill roster: Java, JavaScript, HTML5, CSS3, React.js, Node.js, Express.js, MongoDB, Mongoose, REST APIs, JWT, Git, GitHub, Postman.

4. **Production Projects Showcase (3D Cards + Full-Screen Motion Transitions)**:
   - Interactive 3D tilt cards with specular glare and expanding hover states.
   - Smooth full-screen FLIP motion expand transitions into dedicated interactive views.
   - **FLAGSHIP: CURAQUEUE**:
     - Live healthcare queue simulator: `14 Patients` baseline, `18 mins` wait time, real-time ticket generation (`#CQ-1082`), doctor consultation room tracking, simulated WebSockets stream log, and instant SMS/Email alerts.
   - **RESUME PROJECT**:
     - AI & ATS resume analyzer with interactive benchmark scanning, keyword coverage, and JSON schema parsing.
   - **STUDENT TRACK / TASK MANAGEMENT**:
     - Academic dashboard and task management system with Java OOP models, relational database schemas, and grade progress charts.
   - **AI CHATBOT**:
     - Conversational companion with natural language intent processing and quick prompt chips.

5. **Experience / Journey Animated Timeline**:
   - Scroll-driven 4-stage progression with glowing connector lines:
     1. B.E. in Electronics and Communication Engineering (In Progress)
     2. Full-Stack MERN Architecture & Systems Learning
     3. Production Projects & Flagship Deployments
     4. Verified Industry Certifications

6. **Dedicated Resume CTA Section**:
   - Radiant quote: *"Let's build something meaningful."*
   - Dual actions: **View Resume** (PDF preview) and **Download Resume** (PDF).

7. **Contact & Collaboration Section**:
   - Direct communication channels: Email (`deepandeepan52594@gmail.com` with 1-click clipboard copy), LinkedIn, GitHub.
   - Glassmorphic direct message form with server-side validation and email delivery through Resend.

8. **Performance Switch**:
   - **Performance Mode Toggle**: Switch between "Cinematic 3D" and "Eco Mode / Battery Saver" (optimized for mobile and low-spec devices).
9. **Cinematic Scroll Storytelling**:
   - Scroll-synchronized section depth, headline accents, parallax atmosphere, and progressive education timeline reveals.
   - Smooth anchor navigation and reduced-motion accessibility support.
10. **Champagne-Gold Luxury Theme**:
   - Warm metallic accents, restrained gold lighting, animated navigation highlights, and a two-line hero headline reveal.

---

## 🚀 How to Run Locally

Create a local environment file from the template, then add your Resend API key:

```bash
cp .env.example .env
# Edit .env and set RESEND_API_KEY
npm run dev
```

Open `http://localhost:3000`. The Node server serves the site and handles `/api/contact`; no npm packages need to be installed. Press `Ctrl+C` to stop it.

### Email delivery setup

The contact form sends messages to `CONTACT_EMAIL` (defaults to `deepandeepan52594@gmail.com`) through the Resend API. Keep `RESEND_API_KEY` private; never put it in browser code or commit `.env`.

For production, deploy this project as a Node.js web service (Node 22.9 or newer) and set `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `CONTACT_EMAIL` in the host's environment settings. The host should run `npm start` and provide its `PORT`. Configure `RESEND_FROM_EMAIL` with a sender address on a domain verified in Resend. Resend's `onboarding@resend.dev` sender is for testing and is restricted by Resend.

---

## 📂 File Architecture

```
deepan-portfolio/
├── index.html                  # Semantic, accessible HTML5 structure with all sections
├── server.js                   # Static site server and Resend-backed contact endpoint
├── styles/
│   └── main.css                # Gold visual system, glassmorphism, cinematic scroll effects, 3D card tilt
├── scripts/
│   ├── three-scene.js          # Three.js 3D floating workstation & scroll-driven motion slide
│   ├── character-avatar.js     # 3D portrait tilt and reflection
│   ├── skill-orbit.js          # 3D interactive skill constellation with 14 skills & filters
│   ├── queue-simulator.js      # CuraQueue interactive live clinic queue module
│   ├── journey-timeline.js     # Scroll-driven animated timeline with 4 milestones
│   ├── project-showcase.js     # 3D card tilt & smooth full-screen FLIP motion transitions
│   ├── cinematic-scroll.js     # Scroll-synced section depth & journey timeline reveals
│   └── main.js                 # Magnetic buttons, performance mode toggle, ATS resume exporter
├── assets/
│   └── resume-data.json        # ATS-ready JSON resume data asset
└── README.md                   # Documentation and quick start guide
```

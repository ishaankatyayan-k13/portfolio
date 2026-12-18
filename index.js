(() => {
  const header = String.raw`<header class="site-header" id="site-header">
    <nav class="glass-nav" id="glass-nav" aria-label="Primary Navigation">
      <a href="#hero" class="nav-brand" aria-label="Ishaan Katyayan Home">
        <span class="brand-dot" aria-hidden="true"></span>
        <span class="mono">IK_</span>
      </a>

      <div class="glass-tabs-wrap" id="glass-tabs-wrap">
        <div class="glass-indicator" id="glass-indicator" aria-hidden="true"></div>
        <ul class="glass-tabs">
          <li><a href="#hero" class="glass-tab is-active" data-section="hero" aria-current="location">Home</a></li>
          <li><a href="#about" class="glass-tab" data-section="about">About</a></li>
          <li><a href="#skills" class="glass-tab" data-section="skills">Skills</a></li>
          <li><a href="#projects" class="glass-tab" data-section="projects">Projects</a></li>
          <li><a href="${studio.route}" class="glass-tab" data-section="freelancing">Freelancing</a></li>
          <li><a href="#experience" class="glass-tab" data-section="experience">Journey</a></li>
          <li><a href="#vision" class="glass-tab" data-section="vision">Vision</a></li>
          <li><a href="#contact" class="glass-tab" data-section="contact">Contact</a></li>
        </ul>
      </div>

      <div class="nav-actions">
        <!-- Lather-Inspired Dark/Light Theme Toggle -->
        <button
          id="theme-toggle"
          class="lather-toggle"
          type="button"
          aria-label="Toggle dark and light theme"
          aria-pressed="false"
          title="Switch theme"
        >
          <span class="lather-blob" aria-hidden="true"></span>
          <svg class="lather-icon icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
          </svg>
          <svg class="lather-icon icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4"></circle>
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"></path>
          </svg>
        </button>

        <!-- Mobile Hamburger Button -->
        <button
          id="mobile-menu-btn"
          class="mobile-menu-btn"
          type="button"
          aria-label="Open navigation menu"
          aria-expanded="false"
          aria-controls="mobile-drawer"
        >
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>

    <!-- Mobile Navigation Drawer -->
    <div id="mobile-drawer" class="mobile-drawer" hidden>
      <a href="#hero" class="mobile-link">Home</a>
      <a href="#about" class="mobile-link">About</a>
      <a href="#skills" class="mobile-link">Skills</a>
      <a href="#projects" class="mobile-link">Projects</a>
      <a href="${studio.route}" class="mobile-link">Freelancing</a>
      <a href="#experience" class="mobile-link">Experience &amp; Education</a>
      <a href="#vision" class="mobile-link">Vision</a>
      <a href="#contact" class="mobile-link">Contact</a>
    </div>
  </header>`;

  const hero = String.raw`<section id="hero" class="hero-section" aria-label="Introduction">
      <!-- Architectural Fluted Glass Forest Refraction Backdrop -->
      <div class="hero-fluted-bg" aria-hidden="true">
        <img class="hero-fluted-fallback" src="assets/forest-bg.jpg" alt="" decoding="async" />
        <canvas id="hero-fluted-canvas" class="hero-fluted-canvas"></canvas>
        <div class="hero-fluted-mask"></div>
      </div>

      <!-- 3D Perspective Corridor Environment -->
      <div class="tunnel-viewport" aria-hidden="true">
        <div class="tunnel-stage" id="tunnel-stage">
          <div class="tunnel-grid-floor"></div>
          <div class="tunnel-grid-ceiling"></div>

          <!-- Depth Corridor Frames -->
          <div class="tunnel-frame frame-1"></div>
          <div class="tunnel-frame frame-2"></div>
          <div class="tunnel-frame frame-3"></div>

          <!-- Left Corridor Floating Exhibition Cards -->
          <a href="#project-edusync" class="tunnel-card card-left-1" tabindex="-1">

            <strong>EduSync</strong>
            <span>AI Agent School OS</span>
          </a>
          <a href="#skills" class="tunnel-card card-left-2" tabindex="-1">

            <strong>Python &amp; Analytics</strong>
            <span>Cleaning &bull; Stats &bull; DB</span>
          </a>

          <!-- Right Corridor Floating Exhibition Cards -->
          <a href="#project-sheetless" class="tunnel-card card-right-1" tabindex="-1">

            <strong>Sheetless</strong>
            <span>AI Excel Automation</span>
          </a>
          <a href="#vision" class="tunnel-card card-right-2" tabindex="-1">

            <strong>Ethical Hacking</strong>
            <span>Secure-by-Design</span>
          </a>
        </div>
      </div>

      <!-- Foreground Hero Identity -->
      <div class="container hero-content">
        <div class="hero-badge mono">
          <span class="status-pulse" aria-hidden="true"></span>
          BS Data Science @ IIT Madras (Expected 2029)
        </div>

        <h1 class="hero-title">Ishaan Katyayan</h1>

        <div class="hero-role mono" aria-live="polite">
          <span class="prompt-prefix">&gt;_</span>
          <span id="typing-text">Software Developer</span>
          <span class="typing-cursor" aria-hidden="true"></span>
        </div>

        <p class="hero-tagline">
          I build software, automate workflows, design interfaces in Figma and edit videos that show products in action.
        </p>

        <div class="hero-cta">
          <a href="#projects" class="btn btn-primary">
            <span>View Projects</span>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
          </a>
          <a href="#contact" class="btn btn-glass">Contact Me</a>
          <a href="assets/resume.pdf" class="btn btn-outline" download>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
            <span>Download Resume</span>
          </a>
        </div>

        <div class="scroll-cue mono" aria-hidden="true">
          <span>SCROLL TO ENTER GALLERY</span>
          <div class="scroll-line"></div>
        </div>
      </div>
    </section>`;

  const about = String.raw`<section id="about" class="section reveal-section" aria-labelledby="about-heading">
      <div class="container">
        <div class="section-header">

          <h2 id="about-heading" class="section-title">About Me</h2>
        </div>

        <div class="about-grid">
          <div class="glass-panel about-bio">
            <p>
              I am pursuing a BS in Data Science at <strong>IIT Madras</strong> and a BSc in Mathematics at <strong>IGNOU</strong>. I build software that turns raw data and repetitive tasks into automated workflows.
            </p>
            <p>
              I design user journeys and interactive prototypes in Figma, develop software with Python, and edit videos that explain how the finished product works.
            </p>
            <p>
              I am on a path toward becoming a startup founder while actively learning ethical hacking and cybersecurity fundamentals so the products I build are reliable and secure from day one.
            </p>
          </div>

          <aside class="glass-panel currently-card" aria-label="Current Focus">
            <div class="panel-top mono">
              <span class="status-pulse" aria-hidden="true"></span>
              CURRENTLY
            </div>
            <ul class="currently-list">
              <li>
                <span class="curr-icon" aria-hidden="true">01</span>
                <div>
                  <strong>Studying Data Science</strong>
                  <p>BS Data Science @ IIT Madras<br />BSc Mathematics @ IGNOU</p>
                </div>
              </li>
              <li>
                <span class="curr-icon" aria-hidden="true">02</span>
                <div>
                  <strong>Building AI Agent Products</strong>
                  <p>Autonomous workflows for schools &amp; businesses</p>
                </div>
              </li>
              <li>
                <span class="curr-icon" aria-hidden="true">03</span>
                <div>
                  <strong>Learning Cybersecurity Fundamentals</strong>
                  <p>Ethical hacking, networking &amp; secure systems</p>
                </div>
              </li>
            </ul>
          </aside>
        </div>
      </div>
    </section>`;

  const skills = String.raw`<section id="skills" class="section reveal-section" aria-labelledby="skills-heading">
      <div class="container">
        <div class="section-header">

          <h2 id="skills-heading" class="section-title">Skills &amp; Toolkit</h2>
          <p class="section-subtitle">${studio.roles.join(' · ')}</p>
        </div>

        <div class="skills-grid">
          <article class="glass-panel skill-group">
            <h3 class="skill-group-title mono">Languages</h3>
            <div class="chip-list">
              <span class="chip">Python</span>
              <span class="chip">HTML</span>
            </div>
          </article>

          <article class="glass-panel skill-group skill-group-wide">
            <h3 class="skill-group-title mono">Data &amp; Analytics</h3>
            <div class="chip-list">
              <span class="chip">Advanced Excel</span>
              <span class="chip">Data Analysis</span>
              <span class="chip">Database Management</span>
              <span class="chip">Data Cleaning &amp; Preparation</span>
              <span class="chip">Data Sorting</span>
              <span class="chip">Data Filtration</span>
              <span class="chip">Clearing / Removing Bad Data</span>
              <span class="chip">Statistics &amp; Probability</span>
            </div>
          </article>

          <article class="glass-panel skill-group">
            <h3 class="skill-group-title mono">Artificial Intelligence</h3>
            <div class="chip-list">
              <span class="chip">Agentic AI</span>
              <span class="chip">Prompt Engineering</span>
            </div>
          </article>

          <article class="glass-panel skill-group">
            <h3 class="skill-group-title mono">Tools</h3>
            <div class="chip-list">
              <span class="chip">Git</span>
              <span class="chip">GitHub</span>
              <span class="chip">VS Code</span>
              <span class="chip">AI Models on Local Servers</span>
              <span class="chip">Workflow Automation (n8n)</span>
            </div>
          </article>

          ${studio.creative}
          <article class="glass-panel skill-group skill-group-learning">
            <div class="learning-head">
              <h3 class="skill-group-title mono">Currently Learning</h3>
              <span class="learning-badge mono">IN PROGRESS</span>
            </div>
            <div class="chip-list">
              <span class="chip chip-learning">Data Structures &amp; Algorithms (DSA)</span>
              <span class="chip chip-learning">Data Science</span>
              <span class="chip chip-learning">Ethical Hacking</span>
              <span class="chip chip-learning">Cybersecurity Fundamentals</span>
              <span class="chip chip-learning">Networking</span>
            </div>
          </article>
        </div>
      </div>
    </section>`;

  const projects = String.raw`<section id="projects" class="section reveal-section" aria-labelledby="projects-heading">
      <div class="projects-iso-bg" aria-hidden="true">
        <canvas id="projects-iso-canvas" class="projects-iso-canvas"></canvas>
        <div class="projects-iso-vignette"></div>
      </div>
      <div class="container">
        <div class="section-header">

          <h2 id="projects-heading" class="section-title">Featured Projects</h2>
          <p class="section-subtitle">
            Interact with each product in the foreground while observing its underlying architecture, data flow, and simulated execution trace in real time.
          </p>
        </div>

        <!-- =======================================================
             PROJECT 1: EDUSYNC (FEATURED)
             ======================================================= -->
        <article class="showcase-card showcase-featured" id="project-edusync" data-mode="product">
          <!-- Top Bar -->
          <div class="showcase-header">
            <div class="showcase-title-wrap">
              <span class="featured-tag mono">FEATURED PROJECT</span>
              <h3 class="showcase-name">EduSync — AI Agent-Powered School Management System</h3>
              <p class="showcase-desc">
                A software system built around AI agents that runs a whole school: students, teachers, and their daily routines. It tracks attendance and campus entry/exit, and automatically reshuffles the timetable with substitute assignments whenever a teacher is on leave.
              </p>
            </div>
            <div class="showcase-status mono">
              <span class="status-pulse" aria-hidden="true"></span>
              Operational &bull; Interactive Sandbox
            </div>
          </div>

          <!-- Viewing Mode Controls -->
          <div class="mode-bar" role="tablist" aria-label="EduSync Viewing Modes">
            <div class="mode-tabs">
              <button type="button" class="mode-btn is-active" role="tab" aria-selected="true" data-project="edusync" data-target-mode="product">Product Mode</button>
              <button type="button" class="mode-btn" role="tab" aria-selected="false" data-project="edusync" data-target-mode="algorithm">Algorithm Mode</button>
              <button type="button" class="mode-btn" role="tab" aria-selected="false" data-project="edusync" data-target-mode="architecture">Architecture Mode</button>
              <button type="button" class="mode-btn" role="tab" aria-selected="false" data-project="edusync" data-target-mode="developer">Developer Mode</button>
            </div>
            <button type="button" class="autodemo-btn mono" id="edusync-autodemo" aria-pressed="false">
              <span class="auto-dot" aria-hidden="true"></span>
              Auto-Demo: OFF
            </button>
          </div>

          <!-- DUAL-LAYER ENGINE -->
          <div class="dual-layer-stage">
            <!-- BACKGROUND LAYER: Engineering Intelligence -->
            <div class="intel-layer" id="edusync-intel" aria-label="EduSync Engineering Pipeline">
              <div class="intel-header mono">
                <span>LIVE PIPELINE VISUALIZATION (SANDBOX SIMULATION)</span>
                <span id="edusync-pipeline-state" class="pipeline-state">IDLE — INTERACT WITH PORTAL</span>
              </div>

              <!-- Animated SVG Flowchart -->
              <svg class="pipeline-svg" viewBox="0 0 920 150" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
                <defs>
                  <linearGradient id="accentLine" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.25" />
                    <stop offset="50%" stop-color="var(--accent)" stop-opacity="0.95" />
                    <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.25" />
                  </linearGradient>
                </defs>
                <!-- Connection Paths -->
                <path class="pipe-path" d="M 135 75 L 220 75" />
                <path class="pipe-path" d="M 340 75 L 425 75" />
                <path class="pipe-path" d="M 555 75 L 640 75" />
                <path class="pipe-path" d="M 760 75 L 820 75" />

                <!-- Moving Data Packet -->
                <circle class="data-packet" id="edusync-packet" cx="75" cy="75" r="5" />

                <!-- Nodes -->
                <g class="pipe-node" data-step="input">
                  <rect x="15" y="45" width="120" height="60" rx="10" />
                  <text x="75" y="72" text-anchor="middle">1. Portal Event</text>
                  <text x="75" y="90" text-anchor="middle" class="node-sub">Leave / Attend</text>
                </g>
                <g class="pipe-node" data-step="validate">
                  <rect x="220" y="45" width="120" height="60" rx="10" />
                  <text x="280" y="72" text-anchor="middle">2. Role Guard</text>
                  <text x="280" y="90" text-anchor="middle" class="node-sub">RBAC Check</text>
                </g>
                <g class="pipe-node" data-step="agent">
                  <rect x="425" y="45" width="130" height="60" rx="10" />
                  <text x="490" y="72" text-anchor="middle">3. AI Agent</text>
                  <text x="490" y="90" text-anchor="middle" class="node-sub">Decision Engine</text>
                </g>
                <g class="pipe-node" data-step="data">
                  <rect x="640" y="45" width="120" height="60" rx="10" />
                  <text x="700" y="72" text-anchor="middle">4. State Store</text>
                  <text x="700" y="90" text-anchor="middle" class="node-sub">Roster / Routine</text>
                </g>
                <g class="pipe-node" data-step="ui">
                  <rect x="820" y="45" width="90" height="60" rx="10" />
                  <text x="865" y="72" text-anchor="middle">5. Sync</text>
                  <text x="865" y="90" text-anchor="middle" class="node-sub">All Portals</text>
                </g>
              </svg>

              <!-- Architecture / Developer Inspection Panels -->
              <div class="mode-detail-grid">
                <div class="detail-box architecture-box">
                  <h4 class="mono">System Architecture</h4>
                  <ul class="arch-list">
                    <li><strong>Role Portals:</strong> Separate Principal, Teacher, and Student views with scoped permissions.</li>
                    <li><strong>Agent Orchestrator:</strong> Evaluates free periods, subject fit, and teacher availability on leave triggers.</li>
                    <li><strong>Campus &amp; Routine Store:</strong> Tracks daily attendance, campus entry/exit status, and read-only student diaries.</li>
                  </ul>
                </div>

                <div class="detail-box developer-box">
                  <h4 class="mono">Agent Rescheduling Logic (Illustrative)</h4>
<pre class="code-block"><code>def resolve_teacher_leave(teacher_id, timetable, staff_pool):
    affected = [slot for slot in timetable if slot.teacher == teacher_id]
    for slot in affected:
        free_staff = find_available_staff(staff_pool, slot.period)
        slot.substitute = rank_best_substitute(free_staff, slot.subject)
    return sync_portals(timetable)</code></pre>
                </div>

                <div class="detail-box log-box">
                  <h4 class="mono">Sandbox Execution Log</h4>
                  <ul class="exec-log mono" id="edusync-log" aria-live="polite">
                    <li>[READY] Waiting for portal interaction...</li>
                  </ul>
                </div>
              </div>
            </div>

            <!-- FOREGROUND LAYER: Floating Application Window -->
            <div class="app-window" id="edusync-window">
              <div class="window-chrome">
                <div class="window-dots" aria-hidden="true">
                  <span></span><span></span><span></span>
                </div>
                <span class="window-title mono">edusync.app // role-based-sandbox (generic sample data)</span>
                <span class="window-badge mono">3 PORTALS</span>
              </div>

              <div class="edusync-body">
                <!-- Interactive Portal Tabs Mini-Preview -->
                <div class="portal-preview">
                  <div class="portal-tabs" role="tablist" aria-label="EduSync Role Portals">
                    <button type="button" class="portal-tab is-active" role="tab" aria-selected="true" data-portal="principal">Principal Portal</button>
                    <button type="button" class="portal-tab" role="tab" aria-selected="false" data-portal="teacher">Teacher Portal</button>
                    <button type="button" class="portal-tab" role="tab" aria-selected="false" data-portal="student">Student Portal</button>
                  </div>

                  <!-- Principal Panel -->
                  <div class="portal-panel is-active" id="portal-principal" role="tabpanel">
                    <div class="mini-kpi-row">
                      <div class="mini-kpi">
                        <span class="mono">CAMPUS STATUS</span>
                        <strong id="kpi-campus">On Campus: 18 / 20</strong>
                      </div>
                      <div class="mini-kpi">
                        <span class="mono">LEAVE &amp; SUBS</span>
                        <strong id="kpi-subs">0 Active Substitutions</strong>
                      </div>
                    </div>

                    <div class="mini-table-wrap">
                      <div class="mini-toolbar">
                        <span class="mono">MASTER TIMETABLE — CLASS 3-A</span>
                        <button type="button" class="mini-action-btn" id="trigger-leave-btn">
                          Simulate Teacher 02 Leave
                        </button>
                      </div>
                      <table class="mini-table">
                        <thead>
                          <tr>
                            <th>Period</th>
                            <th>Subject</th>
                            <th>Assigned</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>P1</td>
                            <td>Mathematics</td>
                            <td>Teacher 01</td>
                            <td><span class="pill pill-ok">On Duty</span></td>
                          </tr>
                          <tr id="reshuffle-row">
                            <td>P2</td>
                            <td>Science</td>
                            <td id="p2-teacher">Teacher 02</td>
                            <td id="p2-status"><span class="pill pill-ok">On Duty</span></td>
                          </tr>
                          <tr>
                            <td>P3</td>
                            <td>English</td>
                            <td>Teacher 03</td>
                            <td><span class="pill pill-ok">On Duty</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div class="portal-modules mono">
                      <span>School Pulse</span>
                      <span>Leave &amp; Subs</span>
                      <span>Master Timetable</span>
                      <span>Staff Directory</span>
                      <span>Student Directory</span>
                      <span>Attendance &amp; Diaries</span>
                      <span>School Settings</span>
                    </div>
                  </div>

                  <!-- Teacher Panel -->
                  <div class="portal-panel" id="portal-teacher" role="tabpanel" hidden>
                    <div class="mini-toolbar">
                      <span class="mono">CLASS 3-A ATTENDANCE</span>
                      <span class="mono" id="attendance-summary">Present: 3 | Absent: 0 | Late: 0</span>
                    </div>

                    <div class="attendance-list" id="attendance-list">
                      <div class="attend-row" data-student="Student 01">
                        <span><strong>Student 01</strong> <small class="mono">ID-001</small></span>
                        <div class="attend-btns">
                          <button type="button" class="att-btn is-selected" data-state="Present">Present</button>
                          <button type="button" class="att-btn" data-state="Absent">Absent</button>
                          <button type="button" class="att-btn" data-state="Late">Late</button>
                        </div>
                      </div>
                      <div class="attend-row" data-student="Student 02">
                        <span><strong>Student 02</strong> <small class="mono">ID-002</small></span>
                        <div class="attend-btns">
                          <button type="button" class="att-btn is-selected" data-state="Present">Present</button>
                          <button type="button" class="att-btn" data-state="Absent">Absent</button>
                          <button type="button" class="att-btn" data-state="Late">Late</button>
                        </div>
                      </div>
                      <div class="attend-row" data-student="Student 03">
                        <span><strong>Student 03</strong> <small class="mono">ID-003</small></span>
                        <div class="attend-btns">
                          <button type="button" class="att-btn is-selected" data-state="Present">Present</button>
                          <button type="button" class="att-btn" data-state="Absent">Absent</button>
                          <button type="button" class="att-btn" data-state="Late">Late</button>
                        </div>
                      </div>
                    </div>

                    <div class="diary-editor">
                      <label for="diary-input" class="mono">HOMEWORK &amp; STUDY DIARY (PUBLISHES TO STUDENT PORTAL)</label>
                      <div class="diary-input-row">
                        <input id="diary-input" type="text" value="Chapter 4 Practice Questions (1-5)" aria-label="Homework assignment text" />
                        <button type="button" class="mini-action-btn" id="publish-diary-btn">Publish Diary</button>
                      </div>
                    </div>
                  </div>

                  <!-- Student Panel -->
                  <div class="portal-panel" id="portal-student" role="tabpanel" hidden>
                    <div class="readonly-banner mono">
                      READ-ONLY MODE &bull; CLASS 3-A &bull; STUDENT 01
                    </div>
                    <div class="student-diary-card">
                      <span class="mono">TODAY'S HOMEWORK &amp; DIARY</span>
                      <p id="student-diary-output">Chapter 4 Practice Questions (1-5)</p>
                    </div>
                    <div class="student-routine-card">
                      <span class="mono">DAILY ROUTINE</span>
                      <ul>
                        <li><strong>P1:</strong> Mathematics (Teacher 01)</li>
                        <li><strong>P2:</strong> Science (<span id="student-p2-teacher">Teacher 02</span>)</li>
                        <li><strong>P3:</strong> English (Teacher 03)</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <!-- Cedro-Inspired Interactive Product Demo Card -->
                <div
                  class="project-demo-card"
                  id="edusync-demo-card"
                  data-project-demo-card
                  data-accent="#a78bfa"
                  data-status="PRODUCT DEMO"
                  data-intensity="1"
                >
                  <div class="project-demo-ambient" aria-hidden="true"></div>
                  <div class="project-demo-stage">
                    <div class="project-demo-frame">
                      <div class="project-demo-spotlight" aria-hidden="true"></div>
                      <div class="project-demo-reflection" aria-hidden="true"></div>

                      <div class="project-demo-status mono" aria-hidden="true">
                        <span class="project-demo-dot"></span>
                        <span>PRODUCT DEMO</span>
                      </div>

                      <video
                        class="project-demo-video"
                        autoplay
                        muted
                        loop
                        playsinline
                        disablepictureinpicture
                        preload="auto"
                        aria-label="EduSync working demo showing Principal and Teacher portals"
                      >
                        <source src="assets/edusync-demo.mp4" type="video/mp4" />
                        Your browser does not support HTML5 video.
                      </video>
                    </div>

                    <div class="project-demo-caption-bar" aria-live="polite">
                      <div class="project-demo-caption-track">
                        <span class="project-demo-caption-item is-active mono">01 — Teacher Dashboard</span>
                      </div>
                      <span class="project-demo-subcaption">Principal &amp; Teacher portals &bull; Live workflow</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Key Features Icon List -->
          <div class="feature-grid">
            <div class="feature-item">
              <span class="feat-icon" aria-hidden="true">&#9670;</span>
              <span>Student &amp; teacher directory management</span>
            </div>
            <div class="feature-item">
              <span class="feat-icon" aria-hidden="true">&#9670;</span>
              <span>Daily routine &amp; master timetable control</span>
            </div>
            <div class="feature-item">
              <span class="feat-icon" aria-hidden="true">&#9670;</span>
              <span>Class attendance tracking (Present / Absent / Late)</span>
            </div>
            <div class="feature-item">
              <span class="feat-icon" aria-hidden="true">&#9670;</span>
              <span>Campus entry/exit tracking (who stays, who leaves)</span>
            </div>
            <div class="feature-item">
              <span class="feat-icon" aria-hidden="true">&#9670;</span>
              <span>Automatic timetable rescheduling &amp; substitute assignment</span>
            </div>
            <div class="feature-item">
              <span class="feat-icon" aria-hidden="true">&#9670;</span>
              <span>AI agents making operational decisions automatically</span>
            </div>
          </div>

          <!-- Footer: Tech Stack + Actions -->
          <div class="showcase-footer">
            <div class="chip-list">
              <span class="chip">AI Agents</span>
              <span class="chip">Agentic AI</span>
              <span class="chip">Python</span>
              <span class="chip">Google AI Studio</span>
            </div>
            <div class="showcase-actions">
              <button type="button" class="btn btn-primary" id="open-live-app-btn" data-url="https://myschool001.ai.studio">
                Open Live App
              </button>
              <a href="https://myschool001.ai.studio" target="_blank" rel="noopener noreferrer" class="btn btn-glass">
                Live Demo &#8599;
              </a>
              <a href="https://github.com/ishaankatyayan-k13/EDUSync.git" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
                GitHub
              </a>
            </div>
          </div>
        </article>

        <!-- =======================================================
             PROJECT 2: SHEETLESS
             ======================================================= -->
        <article class="showcase-card" id="project-sheetless" data-mode="product">
          <div class="showcase-header">
            <div class="showcase-title-wrap">
              <span class="featured-tag mono">BUSINESS AUTOMATION</span>
              <h3 class="showcase-name">Sheetless — One workspace. From raw data to decisions.</h3>
              <p class="showcase-desc">
                Sheetless brings spreadsheet editing, data transformation, formulas, business intelligence and automation into a unified workspace, reducing the need to constantly switch between different applications.
              </p>
            </div>
            <div class="showcase-status mono">
              <span class="status-pulse" aria-hidden="true"></span>
              Live Web App &bull; Interactive Sandbox
            </div>
          </div>

          <!-- Viewing Mode Controls -->
          <div class="mode-bar" role="tablist" aria-label="Sheetless Viewing Modes">
            <div class="mode-tabs">
              <button type="button" class="mode-btn is-active" role="tab" aria-selected="true" data-project="sheetless" data-target-mode="product">Product Mode</button>
              <button type="button" class="mode-btn" role="tab" aria-selected="false" data-project="sheetless" data-target-mode="algorithm">Algorithm Mode</button>
              <button type="button" class="mode-btn" role="tab" aria-selected="false" data-project="sheetless" data-target-mode="architecture">Architecture Mode</button>
              <button type="button" class="mode-btn" role="tab" aria-selected="false" data-project="sheetless" data-target-mode="developer">Developer Mode</button>
            </div>
          </div>

          <div class="dual-layer-stage">
            <!-- Background Engineering Layer -->
            <div class="intel-layer" id="sheetless-intel" aria-label="Sheetless Engineering Pipeline">
              <div class="intel-header mono">
                <span>DATA AUTOMATION PIPELINE (SANDBOX SIMULATION)</span>
                <span id="sheetless-pipeline-state" class="pipeline-state">IDLE — RUN A SHEET ACTION</span>
              </div>

              <svg class="pipeline-svg" viewBox="0 0 920 140" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
                <path class="pipe-path" d="M 165 70 L 270 70" />
                <path class="pipe-path" d="M 420 70 L 525 70" />
                <path class="pipe-path" d="M 675 70 L 765 70" />
                <circle class="data-packet" id="sheetless-packet" cx="90" cy="70" r="5" />

                <g class="pipe-node" data-step="ingest">
                  <rect x="25" y="40" width="140" height="60" rx="10" />
                  <text x="95" y="67" text-anchor="middle">1. Raw Sheet</text>
                  <text x="95" y="85" text-anchor="middle" class="node-sub">CSV / XLSX</text>
                </g>
                <g class="pipe-node" data-step="clean">
                  <rect x="270" y="40" width="150" height="60" rx="10" />
                  <text x="345" y="67" text-anchor="middle">2. Bad Data Filter</text>
                  <text x="345" y="85" text-anchor="middle" class="node-sub">Nulls / Dupes</text>
                </g>
                <g class="pipe-node" data-step="transform">
                  <rect x="525" y="40" width="150" height="60" rx="10" />
                  <text x="600" y="67" text-anchor="middle">3. AI Transform</text>
                  <text x="600" y="85" text-anchor="middle" class="node-sub">Sort &amp; Format</text>
                </g>
                <g class="pipe-node" data-step="output">
                  <rect x="765" y="40" width="130" height="60" rx="10" />
                  <text x="830" y="67" text-anchor="middle">4. Clean Output</text>
                  <text x="830" y="85" text-anchor="middle" class="node-sub">Ready to Export</text>
                </g>
              </svg>

              <div class="mode-detail-grid">
                <div class="detail-box architecture-box">
                  <h4 class="mono">System Architecture</h4>
                  <ul class="arch-list">
                    <li><strong>Ingestion Layer:</strong> Parses tabular rows and detects malformed, blank, or duplicate records.</li>
                    <li><strong>Automation Engine:</strong> Applies natural-language AI rules for sorting, filtering, and cleanup.</li>
                    <li><strong>Export Layer:</strong> Outputs clean, structured business data ready for reporting.</li>
                  </ul>
                </div>

                <div class="detail-box developer-box">
                  <h4 class="mono">Cleanup Pipeline (Illustrative)</h4>
<pre class="code-block"><code>def clean_business_sheet(rows):
    valid = [r for r in rows if r["amount"] is not None]
    deduped = remove_duplicate_ids(valid)
    return sorted(deduped, key=lambda r: r["amount"], reverse=True)</code></pre>
                </div>

                <div class="detail-box log-box">
                  <h4 class="mono">Sandbox Execution Log</h4>
                  <ul class="exec-log mono" id="sheetless-log" aria-live="polite">
                    <li>[READY] Sample business ledger loaded (5 rows).</li>
                  </ul>
                </div>
              </div>
            </div>

            <!-- Foreground Cedro-Inspired Emerald Interactive Workspace -->
            <div
              class="project-demo-card project-demo-card--emerald"
              id="sheetless-demo-card"
              data-project-demo-card
              data-accent="#10b981"
              data-status="INTERACTIVE DEMO"
              data-intensity="1"
            >
              <div class="project-demo-ambient" aria-hidden="true"></div>
              <div class="project-demo-stage">
                <div class="project-demo-frame sheetless-frame">
                  <div class="project-demo-spotlight" aria-hidden="true"></div>
                  <div class="project-demo-reflection" aria-hidden="true"></div>

                  <div class="project-demo-status mono" aria-hidden="true">
                    <span class="project-demo-dot"></span>
                    <span>INTERACTIVE DEMO</span>
                  </div>

                  <!-- Minimal Browser-Style Header -->
                  <div class="sheetless-browser-bar">
                    <div class="window-dots" aria-hidden="true">
                      <span></span><span></span><span></span>
                    </div>
                    <span class="sheetless-browser-title mono">Sheetless / Sales Workspace</span>
                    <button
                      type="button"
                      class="sheetless-mode-pill mono"
                      id="sheetless-toggle-demo-btn"
                      title="Switch between Automatic Demo and Interactive Sandbox"
                    >
                      AUTO DEMO
                    </button>
                  </div>

                  <!-- 6 All-in-One Workspace Glass Tabs -->
                  <div class="sheetless-ws-tabs" role="tablist" aria-label="Sheetless Workspace Tabs">
                    <button type="button" class="sheetless-ws-tab is-active" role="tab" aria-selected="true" data-ws-tab="spreadsheet">Spreadsheet</button>
                    <button type="button" class="sheetless-ws-tab" role="tab" aria-selected="false" data-ws-tab="formulas">Formulas</button>
                    <button type="button" class="sheetless-ws-tab" role="tab" aria-selected="false" data-ws-tab="tools">Data Tools</button>
                    <button type="button" class="sheetless-ws-tab" role="tab" aria-selected="false" data-ws-tab="analytics">Analytics</button>
                    <button type="button" class="sheetless-ws-tab" role="tab" aria-selected="false" data-ws-tab="command">Command Studio</button>
                    <button type="button" class="sheetless-ws-tab" role="tab" aria-selected="false" data-ws-tab="export">Export</button>
                  </div>

                  <!-- Shared Reactive Workspace Body -->
                  <div class="sheetless-ws-body" id="sheetless-ws-body">
                    <!-- Tab 1: Spreadsheet -->
                    <div class="sheetless-ws-panel is-active" data-ws-panel="spreadsheet">
                      <div class="sheetless-ws-toolbar">
                        <div class="sheetless-ws-actions">
                          <button type="button" class="mini-action-btn" id="sl-add-row-btn">+ Add Row</button>
                          <button type="button" class="mini-action-btn btn-subtle" id="sl-undo-btn" disabled>Undo</button>
                          <button type="button" class="mini-action-btn btn-subtle" id="sl-redo-btn" disabled>Redo</button>
                          <button type="button" class="mini-action-btn btn-subtle" id="sl-reset-btn">Reset Sample</button>
                        </div>
                        <span class="sheetless-total-badge mono" id="sl-total-badge">Total: ₹19,300</span>
                      </div>

                      <div class="mini-table-wrap sheetless-table-wrap">
                        <table class="mini-table sheet-table">
                          <thead>
                            <tr>
                              <th>Product</th>
                              <th>Units</th>
                              <th>Price (₹)</th>
                              <th>Revenue</th>
                              <th class="sl-col-action" aria-label="Actions"></th>
                            </tr>
                          </thead>
                          <tbody id="sl-tbody"></tbody>
                        </table>
                      </div>
                    </div>

                    <!-- Tab 2: Formulas -->
                    <div class="sheetless-ws-panel" data-ws-panel="formulas" hidden>
                      <div class="sl-formula-bar mono">
                        <span class="sl-fx">fx</span>
                        <span id="sl-active-formula">=SUM(D2:D5) &rarr; ₹19,300</span>
                      </div>
                      <div class="sl-kpi-grid" id="sl-formula-grid"></div>
                    </div>

                    <!-- Tab 3: Data Tools -->
                    <div class="sheetless-ws-panel" data-ws-panel="tools" hidden>
                      <div class="sl-tools-row">
                        <button type="button" class="mini-action-btn" id="sl-sort-desc-btn">Sort Revenue ↓</button>
                        <button type="button" class="mini-action-btn" id="sl-sort-asc-btn">Sort Revenue ↑</button>
                        <button type="button" class="mini-action-btn" id="sl-filter-5k-btn">Filter &gt; ₹5,000</button>
                        <button type="button" class="mini-action-btn" id="sl-clean-text-btn">Clean Text</button>
                        <button type="button" class="mini-action-btn btn-subtle" id="sl-clear-filter-btn">Show All</button>
                      </div>
                      <div class="sl-tools-status mono" id="sl-tools-status">
                        Showing all 4 products • Ready for transformation
                      </div>
                      <div class="sl-mini-preview" id="sl-tools-preview"></div>
                    </div>

                    <!-- Tab 4: Analytics -->
                    <div class="sheetless-ws-panel" data-ws-panel="analytics" hidden>
                      <div class="sl-analytics-kpis" id="sl-analytics-kpis"></div>
                      <div class="sl-chart-wrap" id="sl-chart-wrap" aria-label="Revenue by Product Bar Chart"></div>
                    </div>

                    <!-- Tab 5: Command Studio -->
                    <div class="sheetless-ws-panel" data-ws-panel="command" hidden>
                      <div class="sl-cmd-header mono">
                        <span>SAMPLE LOCAL COMMAND INTERPRETER</span>
                        <span class="sl-cmd-badge">LOCAL SANDBOX</span>
                      </div>
                      <form class="sl-cmd-form" id="sl-cmd-form">
                        <input
                          type="text"
                          id="sl-cmd-input"
                          class="sl-cmd-input mono"
                          placeholder="Try: Show total revenue. / Find highest selling product."
                          aria-label="Enter a Sheetless sample command"
                        />
                        <button type="submit" class="mini-action-btn">Run</button>
                      </form>
                      <div class="sl-cmd-chips">
                        <button type="button" class="sl-cmd-chip" data-cmd="Show total revenue.">Total revenue</button>
                        <button type="button" class="sl-cmd-chip" data-cmd="Find the highest selling product.">Top product</button>
                        <button type="button" class="sl-cmd-chip" data-cmd="Sort revenue from highest to lowest.">Sort ↓</button>
                        <button type="button" class="sl-cmd-chip" data-cmd="Filter products above ₹5,000 revenue.">Filter &gt; ₹5k</button>
                        <button type="button" class="sl-cmd-chip" data-cmd="Calculate average revenue.">Avg revenue</button>
                        <button type="button" class="sl-cmd-chip" data-cmd="Reset the dataset.">Reset</button>
                      </div>
                      <div class="sl-cmd-output mono" id="sl-cmd-output" aria-live="polite">
                        Ready. Run a command against the live sales dataset.
                      </div>
                    </div>

                    <!-- Tab 6: Export -->
                    <div class="sheetless-ws-panel" data-ws-panel="export" hidden>
                      <div class="sl-export-top">
                        <span class="mono">CSV EXPORT PREVIEW (UTF-8)</span>
                        <button type="button" class="mini-action-btn" id="sl-download-csv-btn">Download CSV &#8595;</button>
                      </div>
                      <pre class="sl-csv-preview mono" id="sl-csv-preview"></pre>
                    </div>
                  </div>
                </div>

                <!-- Dynamic Auto-Demo Caption -->
                <div class="project-demo-caption-bar" aria-live="polite">
                  <div class="project-demo-caption-track">
                    <span class="project-demo-caption-item is-active mono" id="sheetless-demo-caption">01 — Live Sales Spreadsheet</span>
                  </div>
                  <span class="project-demo-subcaption" id="sheetless-demo-subcaption">Auto-playing 18s workflow • Click any tab or "Try it yourself" to edit</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Sheetless Feature Showcase -->
          <div class="sheetless-feature-showcase" aria-label="Sheetless Capabilities">
            <span class="sl-feat-pill"><span aria-hidden="true">&#10022;</span> Spreadsheet Management</span>
            <span class="sl-feat-pill"><span aria-hidden="true">&#10022;</span> Formula Engine</span>
            <span class="sl-feat-pill"><span aria-hidden="true">&#10022;</span> Business Intelligence</span>
            <span class="sl-feat-pill"><span aria-hidden="true">&#10022;</span> Data Cleaning</span>
            <span class="sl-feat-pill"><span aria-hidden="true">&#10022;</span> Workflow Automation</span>
            <span class="sl-feat-pill"><span aria-hidden="true">&#10022;</span> Table Matching</span>
            <span class="sl-feat-pill"><span aria-hidden="true">&#10022;</span> Command Studio</span>
            <span class="sl-feat-pill"><span aria-hidden="true">&#10022;</span> Data Export</span>
          </div>

          <div class="showcase-footer">
            <div class="chip-list">
              <span class="chip">Python</span>
              <span class="chip">AI</span>
              <span class="chip">Excel Automation</span>
            </div>
            <div class="showcase-actions">
              <button type="button" class="btn btn-glass" id="sheetless-try-btn">
                Try it yourself &#8599;
              </button>
              <a href="https://sheetless-7r3pozjum-ishaan-d492.vercel.app/" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                Launch Sheetless &#8599;
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>`;

  const experience = String.raw`<section id="experience" class="section reveal-section" aria-labelledby="experience-heading">
      <div class="container">
        <div class="section-header">

          <h2 id="experience-heading" class="section-title">Experience &amp; Education</h2>
        </div>

        <ol class="timeline">
          <li class="timeline-item glass-panel">
            <span class="timeline-node" aria-hidden="true"></span>
            <div class="timeline-meta mono">EXPERIENCE &bull; 1 MONTH</div>
            <h3 class="timeline-title">Intern — Muskurahat Foundation</h3>
            <p class="timeline-desc">Completed a 1-month internship contributing to foundation initiatives.</p>
          </li>

          <li class="timeline-item glass-panel">
            <span class="timeline-node" aria-hidden="true"></span>
            <div class="timeline-meta mono">EDUCATION &bull; PURSUING (EXPECTED 2029)</div>
            <div class="edu-brand-row">
              <div class="edu-logo-wrap" data-edu-logo>
                <img
                  src="assets/iitm-logo.png"
                  alt="Official emblem of Indian Institute of Technology Madras"
                  class="edu-logo-img"
                  width="64"
                  height="64"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div class="edu-brand-text">
                <h3 class="timeline-title">BS in Data Science — Indian Institute of Technology Madras</h3>
                <p class="timeline-desc">Pursuing the Bachelor of Science degree in Data Science and Applications at IIT Madras.</p>
              </div>
            </div>
          </li>

          <li class="timeline-item glass-panel">
            <span class="timeline-node" aria-hidden="true"></span>
            <div class="timeline-meta mono">EDUCATION &bull; PURSUING</div>
            <h3 class="timeline-title">BSc in Mathematics &mdash; Indira Gandhi National Open University (IGNOU)</h3>
          </li>

          <li class="timeline-item glass-panel">
            <span class="timeline-node" aria-hidden="true"></span>
            <div class="timeline-meta mono">EDUCATION &bull; 2025</div>
            <h3 class="timeline-title">Class XII, Science (PCM), CBSE — Convent of Gagan Bharti Public School</h3>
            <p class="timeline-desc">Completed senior secondary education in Physics, Chemistry, and Mathematics.</p>
          </li>
        </ol>
      </div>
    </section>`;

  const vision = String.raw`<section id="vision" class="section reveal-section" aria-labelledby="vision-heading">
      <div class="container">
        <div class="vision-panel glass-panel">

          <h2 id="vision-heading" class="vision-quote">
            Build startups that solve real operational problems with AI—and learn ethical hacking to engineer secure products from day one.
          </h2>
          <p class="vision-sub">
            No hype, no shortcuts: ship practical software for real users, understand how systems break, and make every product stronger than the last.
          </p>
        </div>
      </div>
    </section>`;

  const contact = String.raw`<section id="contact" class="section reveal-section" aria-labelledby="contact-heading">
      <div class="container">
        <div class="section-header">

          <h2 id="contact-heading" class="section-title">Get in Touch</h2>
        </div>

        <div class="contact-grid">
          <!-- Direct Links -->
          <div class="glass-panel contact-info">
            <h3 class="mono contact-subhead">DIRECT CHANNELS</h3>
            <p class="contact-note">
              Open to collaborations, internship opportunities, and conversations around AI automation, data science, and cybersecurity.
            </p>

            <ul class="contact-links">
              <li>
                <span class="mono link-label">EMAIL</span>
                <a href="${studio.gmail()}" target="_blank" rel="noopener noreferrer" class="contact-link">ishaankatyayan108@gmail.com</a>
              </li>
              <li>
                <span class="mono link-label">GITHUB</span>
                <a href="https://github.com/ishaankatyayan-k13" target="_blank" rel="noopener noreferrer" class="contact-link">@ishaankatyayan-k13</a>
              </li>
              <li>
                <span class="mono link-label">LINKEDIN</span>
                <a href="https://www.linkedin.com/in/ishaan-katyayan-50607a353/" target="_blank" rel="noopener noreferrer" class="contact-link">Ishaan Katyayan</a>
              </li>
            </ul>
          </div>

          <!-- Interactive Form with Taffy Buttons -->
          <form id="contact-form" class="glass-panel contact-form" novalidate>
            <div class="form-row">
              <div class="form-group">
                <label for="sender-name" class="mono">YOUR NAME</label>
                <input id="sender-name" name="name" type="text" placeholder="Alex Sharma" required autocomplete="name" />
              </div>
              <div class="form-group">
                <label for="sender-email" class="mono">YOUR EMAIL</label>
                <input id="sender-email" name="email" type="email" placeholder="alex@example.com" required autocomplete="email" />
              </div>
            </div>

            <div class="form-group">
              <label for="sender-message" class="mono">MESSAGE</label>
              <textarea id="sender-message" name="description" maxlength="5000" rows="4" placeholder="Tell me about your project, idea, or opportunity..." required></textarea>
            </div>

            <p class="contact-note">Optional résumé · PDF, DOC or DOCX up to 5 MB</p>
<div class="pick-row"><input name="attachment" id="resume-file-input" type="file" hidden accept=".pdf,.doc,.docx" aria-label="Choose attachment"><button type="button" data-pick class="liquid" id="taffy-upload-btn"><span class="taffy-content">Upload Resume</span></button><button type="button" data-remove hidden>Remove file</button></div>
<div class="send-row"><button type="submit" class="liquid" id="taffy-submit-btn"><span class="taffy-content">Send message</span></button></div>
<p id="form-feedback" class="form-feedback mono" role="status" aria-live="polite"></p>
${studio.drafts}
          </form>
        </div>
      </div>
    </section>`;

  document.body.innerHTML = String.raw`
<!-- Skip link for keyboard accessibility -->
  <a href="#main-content" class="skip-link">Skip to main content</a>

  <!-- Lather Liquid Theme Transition Overlay (Fallback for browsers without View Transitions) -->
  <div id="lather-overlay" class="lather-overlay" aria-hidden="true"></div>

  <!-- =========================================================
       FLOATING LIQUID GLASS TABS NAVIGATION
       ========================================================= -->
  ${header}

  <main id="main-content">
    <!-- =========================================================
         1. HERO — NORD 3D CARD TUNNEL ENTRANCE
         ========================================================= -->
    ${studio.freelance ? studio.page() : hero}
    ${studio.freelance ? '' : `

    <!-- =========================================================
         2. ABOUT
         ========================================================= -->
    ${about}

    <!-- =========================================================
         3. SKILLS
         ========================================================= -->
    ${skills}

    <!-- =========================================================
         4. WORKING PROJECTS SHOWCASE (DUAL-LAYER EXHIBITION)
         ========================================================= -->
    ${projects}

    <!-- =========================================================
         5. EXPERIENCE AND EDUCATION (TIMELINE)
         ========================================================= -->
    ${experience}

    <!-- =========================================================
         6. VISION
         ========================================================= -->
    ${vision}

    <!-- =========================================================
         7. CONTACT (WITH TAFFY-STYLE ELASTIC BUTTONS)
         ========================================================= -->
    ${contact}
    `}
  </main>

  <!-- =========================================================
       FOOTER
       ========================================================= -->
  <footer id="ik-footer"></footer>

  <!-- =========================================================
       LIVE APP MODAL (LAZY-LOADED IFRAME + FALLBACK)
       ========================================================= -->
  <div id="live-app-modal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-title" hidden>
    <div class="modal-dialog glass-panel">
      <div class="modal-header">
        <div>
          <h3 id="modal-title" class="mono">EduSync — Live App Preview</h3>
          <p class="modal-sub">If embedding is restricted by the host, open the live application directly in a new tab.</p>
        </div>
        <div class="modal-actions">
          <a id="modal-external-link" href="https://myschool001.ai.studio" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
            Open in New Tab &#8599;
          </a>
          <button type="button" id="modal-close-btn" class="modal-close" aria-label="Close modal">&times;</button>
        </div>
      </div>
      <div class="modal-body">
        <iframe id="live-app-iframe" title="EduSync Live Application" loading="lazy" referrerpolicy="no-referrer"></iframe>
      </div>
    </div>
  </div>
`;
  studio.mount()
})();

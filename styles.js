(function () {
  try {
    var saved = localStorage.getItem('ik-theme');
    var systemLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
    var theme = saved ? saved : (systemLight ? 'light' : 'dark');
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();

(() => {
  const style = document.createElement("style");
  style.textContent = String.raw`
/* ==========================================================================
   DESIGN TOKENS — ESPRESSO SLATE (DARK) & LILAC (LIGHT)
   ========================================================================== */
:root {
  --font-display: 'Space Grotesk', system-ui, -apple-system, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;

  /* Dark Mode Default (Espresso Slate) */
  --bg-base: #141210;
  --bg-elevated: #1F1B18;
  --bg-glass: rgba(31, 27, 24, 0.68);
  --bg-glass-strong: rgba(31, 27, 24, 0.86);
  --bg-window: rgba(31, 27, 24, 0.92);
  --text-primary: #F2ECE4;
  --text-secondary: #d0c4b7;
  --text-muted: #b3a493;
  --border-subtle: rgba(255, 255, 255, 0.09);
  --border-strong: rgba(255, 255, 255, 0.18);
  --accent: #f5b449;
  --on-accent: #141210;
  --warning: #ffca78;
  --halo: rgba(192, 120, 35, 0.09);
  --accent-soft: rgba(245, 180, 73, 0.14);
  --accent-glow: rgba(245, 180, 73, 0.35);
  --grid-line: rgba(255, 255, 255, 0.045);
  --shadow-lg: 0 24px 64px rgba(0, 0, 0, 0.55);
  --shadow-glass: 0 10px 32px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.09);
  --danger: #ff5c72;

  --radius-sm: 8px;
  --radius-md: 14px;
  --radius-lg: 22px;
  --radius-pill: 999px;

  --ease-spring: cubic-bezier(0.22, 1.28, 0.36, 1);
  --ease-smooth: cubic-bezier(0.22, 1, 0.36, 1);
}

[data-theme="light"] {
  /* Light Mode (Lilac) */
  --bg-base: #f7f6ff;
  --bg-elevated: #ebe9fa;
  --bg-glass: rgba(255, 255, 255, 0.72);
  --bg-glass-strong: rgba(255, 255, 255, 0.9);
  --bg-window: rgba(253, 252, 255, 0.95);
  --text-primary: #1c1839;
  --text-secondary: #504c70;
  --text-muted: #615d7e;
  --border-subtle: rgba(47, 36, 96, 0.1);
  --border-strong: rgba(47, 36, 96, 0.2);
  --accent: #5834bc;
  --on-accent: #fff;
  --warning: #804400;
  --halo: rgba(94, 116, 255, 0.10);
  --accent-soft: rgba(88, 52, 188, 0.12);
  --accent-glow: rgba(88, 52, 188, 0.25);
  --grid-line: rgba(47, 36, 96, 0.055);
  --shadow-lg: 0 24px 60px rgba(47, 36, 96, 0.1);
  --shadow-glass: 0 10px 28px rgba(47, 36, 96, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.9);
  --danger: #a4153f;
}

/* ==========================================================================
   BASE & RESET
   ========================================================================== */
*, *::before, *::after { box-sizing: border-box; }

html {
  scroll-behavior: smooth;
  scroll-padding-top: 90px;
  font-size: 16px;
}

body {
  margin: 0;
  font-family: var(--font-display);
  background-color: var(--bg-base);
  color: var(--text-primary);
  line-height: 1.6;
  overflow-x: hidden;
  transition: background-color 0.45s var(--ease-smooth), color 0.45s var(--ease-smooth);
}

/* Subtle engineering grid backdrop */
body::before {
  content: '';
  position: fixed;
  inset: 0;
  background-image:
    linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
  background-size: 48px 48px;
  pointer-events: none;
  z-index: -1;
}

a { color: inherit; text-decoration: none; }
button, input, textarea { font: inherit; color: inherit; }

.mono { font-family: var(--font-mono); }

.container {
  width: min(1140px, 92vw);
  margin-inline: auto;
}

.skip-link {
  position: absolute;
  top: -60px;
  left: 16px;
  padding: 10px 16px;
  background: var(--accent);
  color: var(--on-accent);
  font-weight: 600;
  border-radius: var(--radius-sm);
  z-index: 9999;
}
.skip-link:focus { top: 16px; }

:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

/* ==========================================================================
   LATHER FLUID THEME OVERLAY & VIEW TRANSITIONS
   ========================================================================== */
.lather-overlay {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 9000;
  clip-path: circle(0px at var(--lx, 90%) var(--ly, 32px));
  opacity: 0;
  transition: clip-path 0.72s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease;
}
.lather-overlay.is-expanding {
  opacity: 1;
  clip-path: circle(150vmax at var(--lx, 90%) var(--ly, 32px));
}

::view-transition-old(root),
::view-transition-new(root) {
  animation: none;
  mix-blend-mode: normal;
}

/* ==========================================================================
   FLOATING LIQUID GLASS TABS NAVIGATION
   ========================================================================== */
.site-header {
  position: fixed;
  top: 16px;
  left: 0;
  right: 0;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-inline: 16px;
  pointer-events: none;
}

.glass-nav {
  pointer-events: auto;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 6px 8px 6px 14px;
  background: var(--bg-glass);
  backdrop-filter: blur(18px) saturate(150%);
  -webkit-backdrop-filter: blur(18px) saturate(150%);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-pill);
  box-shadow: var(--shadow-glass);
  max-width: 100%;
  transition: background 0.4s ease, border-color 0.4s ease;
}

.nav-brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
  font-size: 0.95rem;
  letter-spacing: 0.04em;
  padding-right: 6px;
}

.brand-dot, .status-pulse {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 10px var(--accent-glow);
  display: inline-block;
}

.glass-tabs-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.glass-tabs {
  list-style: none;
  display: flex;
  align-items: center;
  gap: 2px;
  margin: 0;
  padding: 0;
  position: relative;
  z-index: 1;
}

.glass-tab {
  display: inline-flex;
  align-items: center;
  padding: 7px 13px;
  font-size: 0.86rem;
  font-weight: 500;
  color: var(--text-secondary);
  border-radius: var(--radius-pill);
  transition: color 0.25s ease, transform 0.2s var(--ease-spring);
  white-space: nowrap;
}

.glass-tab:hover { color: var(--text-primary); }
.glass-tab.is-active { color: var(--text-primary); }
.glass-tab:active { transform: scale(0.95); }

/* Floating Liquid Glass Pill Indicator */
.glass-indicator {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  border-radius: var(--radius-pill);
  background: linear-gradient(180deg, rgba(255,255,255,0.14), rgba(255,255,255,0.04));
  border: 1px solid var(--border-strong);
  box-shadow: inset 0 1px 1px rgba(255,255,255,0.22), 0 4px 14px rgba(0,0,0,0.15);
  transition:
    transform 0.45s var(--ease-spring),
    width 0.42s var(--ease-spring);
  pointer-events: none;
  z-index: 0;
}

[data-theme="light"] .glass-indicator {
  background: linear-gradient(180deg, rgba(255,255,255,0.95), rgba(236,233,252,0.75));
  box-shadow: 0 3px 12px rgba(47, 36, 96, 0.08), inset 0 1px 0 #fff;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

/* Lather Theme Toggle */
.lather-toggle {
  position: relative;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid var(--border-subtle);
  background: transparent;
  cursor: pointer;
  display: grid;
  place-items: center;
  overflow: hidden;
  transition: transform 0.35s var(--ease-spring), border-color 0.25s ease;
}

.lather-toggle:hover {
  border-color: var(--accent);
  transform: scale(1.06);
}
.lather-toggle:active {
  transform: scale(0.88, 1.08);
}

.lather-blob {
  position: absolute;
  inset: 4px;
  border-radius: 50%;
  background: var(--accent-soft);
  transform: scale(0);
  transition: transform 0.4s var(--ease-spring);
}
.lather-toggle:hover .lather-blob { transform: scale(1); }

.lather-icon {
  position: absolute;
  width: 18px;
  height: 18px;
  transition: transform 0.5s var(--ease-spring), opacity 0.35s ease;
}

[data-theme="dark"] .icon-moon { opacity: 1; transform: rotate(0deg) scale(1); }
[data-theme="dark"] .icon-sun  { opacity: 0; transform: rotate(-90deg) scale(0.4); }
[data-theme="light"] .icon-moon { opacity: 0; transform: rotate(90deg) scale(0.4); }
[data-theme="light"] .icon-sun  { opacity: 1; transform: rotate(0deg) scale(1); }

/* Mobile Menu Button & Drawer */
.mobile-menu-btn {
  display: none;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid var(--border-subtle);
  background: transparent;
  cursor: pointer;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
}
.mobile-menu-btn span {
  width: 16px;
  height: 1.8px;
  background: var(--text-primary);
  border-radius: 2px;
  transition: transform 0.3s ease;
}

.mobile-drawer {
  pointer-events: auto;
  margin-top: 10px;
  width: min(320px, 90vw);
  padding: 12px;
  border-radius: var(--radius-lg);
  background: var(--bg-glass-strong);
  backdrop-filter: blur(20px);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-lg);
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.mobile-drawer[hidden] { display: none; }
.mobile-link {
  padding: 10px 14px;
  border-radius: var(--radius-sm);
  font-size: 0.95rem;
  color: var(--text-secondary);
}
.mobile-link:hover {
  background: var(--accent-soft);
  color: var(--text-primary);
}

/* ==========================================================================
   1. HERO — NORD 3D CARD TUNNEL
   ========================================================================== */
.hero-section {
  position: relative;
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 120px 0 80px;
  overflow: hidden;
}

.hero-fluted-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
  opacity: 0;
  transition: opacity 1000ms var(--ease-smooth);
}

.hero-fluted-bg.is-ready {
  opacity: 1;
}

.hero-fluted-fallback,
.hero-fluted-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  pointer-events: none;
}

.hero-fluted-fallback {
  object-fit: cover;
  filter: saturate(0.75) brightness(0.42);
  transition: filter 1050ms var(--ease-smooth);
}

[data-theme="light"] .hero-fluted-fallback {
  filter: saturate(0.85) brightness(1.06) contrast(0.92);
}

.hero-fluted-bg.has-webgl .hero-fluted-fallback {
  opacity: 0;
}

.hero-fluted-mask {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(
      to bottom,
      var(--bg-base) 0%,
      transparent 20%,
      transparent 78%,
      var(--bg-base) 100%
    ),
    radial-gradient(
      ellipse 62% 54% at 50% 48%,
      rgba(11, 15, 14, 0.42) 0%,
      transparent 72%
    );
  transition: background 1050ms var(--ease-smooth);
}

[data-theme="light"] .hero-fluted-mask {
  background:
    linear-gradient(
      to bottom,
      var(--bg-base) 0%,
      transparent 20%,
      transparent 78%,
      var(--bg-base) 100%
    ),
    radial-gradient(
      ellipse 64% 56% at 50% 48%,
      rgba(247, 245, 239, 0.62) 0%,
      transparent 74%
    );
}

.tunnel-viewport {
  background: radial-gradient(ellipse at 25% 30%, var(--accent-soft), transparent 55%),
              radial-gradient(ellipse at 80% 70%, var(--halo), transparent 52%);
  position: absolute;
  inset: 0;
  z-index: 1;
  perspective: 1100px;
  overflow: hidden;
  pointer-events: none;
}

.tunnel-stage {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
  transition: transform 0.25s ease-out;
}

.tunnel-grid-floor,
.tunnel-grid-ceiling {
  position: absolute;
  left: -25%;
  width: 150%;
  height: 60%;
  background-image:
    linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
  background-size: 64px 64px;
  opacity: 0.7;
}
.tunnel-grid-floor {
  bottom: -10%;
  transform: rotateX(76deg) translateZ(-120px);
}
.tunnel-grid-ceiling {
  top: -10%;
  transform: rotateX(-76deg) translateZ(-120px);
}

.tunnel-frame {
  position: absolute;
  inset: 14% 12%;
  border: 1px solid var(--border-subtle);
  border-radius: 28px;
  pointer-events: none;
}
.frame-1 { transform: translateZ(-120px); opacity: 0.5; }
.frame-2 { transform: translateZ(-360px); opacity: 0.32; }
.frame-3 { transform: translateZ(-620px); opacity: 0.16; }

.tunnel-card {
  position: absolute;
  width: 210px;
  padding: 16px 18px;
  border-radius: var(--radius-md);
  background: var(--bg-glass);
  backdrop-filter: blur(12px);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-glass);
  display: flex;
  flex-direction: column;
  gap: 4px;
  pointer-events: auto;
  transition: border-color 0.3s ease, transform 0.4s var(--ease-spring);
}
.tunnel-card:hover {
  border-color: var(--accent);
}
.tunnel-card .card-code {
  font-size: 0.68rem;
  color: var(--accent);
  letter-spacing: 0.08em;
}
.tunnel-card strong { font-size: 0.98rem; }
.tunnel-card span:last-child { font-size: 0.8rem; color: var(--text-secondary); }

.card-left-1  { left: 4%;  top: 24%; transform: rotateY(28deg) translateZ(-60px); }
.card-left-2  { left: 8%;  bottom: 20%; transform: rotateY(30deg) translateZ(-220px); opacity: 0.82; }
.card-right-1 { right: 4%; top: 24%; transform: rotateY(-28deg) translateZ(-60px); }
.card-right-2 { right: 8%; bottom: 20%; transform: rotateY(-30deg) translateZ(-220px); opacity: 0.82; }

.hero-content {
  position: relative;
  z-index: 2;
  text-align: center;
  max-width: 760px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 7px 16px;
  border-radius: var(--radius-pill);
  background: var(--bg-glass);
  border: 1px solid var(--border-subtle);
  font-size: 0.78rem;
  color: var(--text-secondary);
  margin-bottom: 22px;
}

.hero-title {
  margin: 0;
  font-size: clamp(2.6rem, 6.2vw, 4.7rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.06;
}

.hero-role {
  margin-top: 16px;
  font-size: clamp(1rem, 2.2vw, 1.25rem);
  color: var(--accent);
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 1.8em;
}

.prompt-prefix { color: var(--text-muted); }

.typing-cursor {
  width: 2px;
  height: 1.15em;
  background: var(--accent);
  display: inline-block;
  animation: blink 0.9s step-end infinite;
}
@keyframes blink { 50% { opacity: 0; } }

.hero-tagline {
  margin: 18px 0 32px;
  font-size: clamp(1.02rem, 1.8vw, 1.2rem);
  color: var(--text-secondary);
  max-width: 600px;
}

.hero-cta {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}

.scroll-cue {
  margin-top: 56px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  font-size: 0.7rem;
  letter-spacing: 0.14em;
  color: var(--text-muted);
}
.scroll-line {
  width: 1px;
  height: 36px;
  background: linear-gradient(to bottom, var(--accent), transparent);
}

/* ==========================================================================
   BUTTONS & GLASS PANELS
   ========================================================================== */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 22px;
  border-radius: var(--radius-pill);
  font-size: 0.92rem;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid transparent;
  transition: transform 0.25s var(--ease-spring), background 0.25s ease, border-color 0.25s ease;
}
.btn:hover { transform: translateY(-2px); }
.btn:active { transform: scale(0.97); }
.btn-sm { padding: 8px 14px; font-size: 0.82rem; }

.btn-primary {
  background: var(--accent);
  color: var(--on-accent);
}
.btn-primary:hover { filter: brightness(1.08); }

.btn-glass {
  background: var(--bg-glass);
  border-color: var(--border-subtle);
  backdrop-filter: blur(12px);
}
.btn-glass:hover { border-color: var(--border-strong); }

.btn-outline {
  background: transparent;
  border-color: var(--border-strong);
  color: var(--text-primary);
}
.btn-outline:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.glass-panel {
  background: var(--bg-glass);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-glass);
  transition: border-color 0.3s ease, transform 0.35s var(--ease-smooth);
}

/* ==========================================================================
   SECTIONS & SCROLL REVEAL
   ========================================================================== */
.section {
  padding: 96px 0;
}

.section-header {
  margin-bottom: 40px;
}

.section-eyebrow {
  display: block;
  font-size: 0.76rem;
  letter-spacing: 0.14em;
  color: var(--accent);
  margin-bottom: 8px;
}

.section-title {
  margin: 0;
  font-size: clamp(1.9rem, 3.6vw, 2.7rem);
  letter-spacing: -0.025em;
}

.section-subtitle {
  margin: 12px 0 0;
  color: var(--text-secondary);
  max-width: 660px;
}

.reveal-section {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.7s var(--ease-smooth), transform 0.7s var(--ease-smooth);
}
.reveal-section.is-visible {
  opacity: 1;
  transform: translateY(0);
}

/* ==========================================================================
   2. ABOUT
   ========================================================================== */
.about-grid {
  display: grid;
  grid-template-columns: 1.45fr 1fr;
  gap: 24px;
}

.about-bio {
  padding: 32px;
  font-size: 1.04rem;
  color: var(--text-secondary);
}
.about-bio p { margin: 0 0 16px; }
.about-bio p:last-child { margin-bottom: 0; }
.about-bio strong { color: var(--text-primary); }

.currently-card {
  padding: 28px;
}
.panel-top {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.76rem;
  letter-spacing: 0.12em;
  color: var(--accent);
  margin-bottom: 18px;
}
.currently-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.currently-list li {
  display: flex;
  gap: 14px;
  align-items: flex-start;
}
.curr-icon {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--accent);
  background: var(--accent-soft);
  padding: 4px 8px;
  border-radius: 6px;
}
.currently-list strong { display: block; font-size: 0.96rem; }
.currently-list p { margin: 2px 0 0; font-size: 0.85rem; color: var(--text-secondary); }

/* ==========================================================================
   3. SKILLS
   ========================================================================== */
.skills-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.skill-group { padding: 24px; }
.skill-group:hover { border-color: var(--border-strong); transform: translateY(-3px); }
.skill-group-wide { grid-column: span 2; }
.skill-group-learning {
  grid-column: span 2;
  border-style: dashed;
  border-color: var(--accent-glow);
}

.skill-group-title {
  margin: 0 0 16px;
  font-size: 0.82rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-secondary);
}

.learning-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
}
.learning-head .skill-group-title { margin-bottom: 0; }

.learning-badge {
  font-size: 0.7rem;
  padding: 4px 10px;
  border-radius: var(--radius-pill);
  background: var(--accent-soft);
  color: var(--accent);
}

.chip-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chip {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  padding: 6px 12px;
  border-radius: var(--radius-pill);
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  color: var(--text-primary);
}
[data-theme="dark"] .chip {
  color: #edb961;
  background: rgba(201, 137, 40, 0.1);
  border-color: rgba(201, 137, 40, 0.32);
}
.chip-learning {
  border-color: var(--accent-glow);
  color: var(--accent);
}

/* ==========================================================================
   4. WORKING PROJECTS SHOWCASE (DUAL-LAYER VITRINE + ROADMAP)
   ========================================================================== */
#projects {
  position: relative;
  overflow: hidden;
  isolation: isolate;
}

#projects > .container {
  position: relative;
  z-index: 1;
}

.projects-iso-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}

.projects-iso-canvas {
  display: block;
  width: 100%;
  height: 100%;
  opacity: 0.65;
}

.projects-iso-vignette {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      to bottom,
      var(--bg-base) 0%,
      transparent 14%,
      transparent 86%,
      var(--bg-base) 100%
    ),
    radial-gradient(
      ellipse 85% 75% at 50% 50%,
      transparent 40%,
      var(--bg-base) 100%
    );
}

.showcase-card {
  background: var(--bg-glass);
  backdrop-filter: blur(12px);
  border: 1px solid var(--border-subtle);
  border-radius: 26px;
  padding: 32px;
  box-shadow: var(--shadow-lg);
  margin-bottom: 40px;
  position: relative;
}
.showcase-featured {
  border-color: var(--border-strong);
}

.showcase-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 20px;
  margin-bottom: 22px;
}

.featured-tag {
  display: inline-block;
  font-size: 0.72rem;
  letter-spacing: 0.12em;
  color: var(--accent);
  margin-bottom: 8px;
}

.showcase-name {
  margin: 0 0 10px;
  font-size: clamp(1.4rem, 2.5vw, 1.9rem);
  letter-spacing: -0.02em;
}

.showcase-desc {
  margin: 0;
  color: var(--text-secondary);
  max-width: 720px;
  font-size: 0.97rem;
}

.showcase-status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.74rem;
  padding: 7px 14px;
  border-radius: var(--radius-pill);
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
  white-space: nowrap;
}

/* Viewing Mode Bar */
.mode-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 8px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  margin-bottom: 22px;
}

.mode-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.mode-btn {
  padding: 7px 14px;
  border-radius: var(--radius-sm);
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-secondary);
  font-size: 0.82rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.25s ease;
}
.mode-btn:hover { color: var(--text-primary); }
.mode-btn.is-active {
  background: var(--bg-glass-strong);
  border-color: var(--border-strong);
  color: var(--accent);
}

.autodemo-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 12px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  background: transparent;
  font-size: 0.75rem;
  color: var(--text-secondary);
  cursor: pointer;
}
.autodemo-btn[aria-pressed="true"] {
  border-color: var(--accent);
  color: var(--accent);
  background: var(--accent-soft);
}
.auto-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: currentColor;
}

/* Dual-Layer Stage */
.dual-layer-stage {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

/* Background Engineering Intelligence Layer */
.intel-layer {
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  padding: 18px;
  transition: all 0.45s var(--ease-smooth);
}

.intel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 0.72rem;
  color: var(--text-muted);
  margin-bottom: 10px;
}
.pipeline-state { color: var(--accent); }

.pipeline-svg {
  width: 100%;
  height: auto;
  max-height: 145px;
  display: block;
}

.pipe-path {
  fill: none;
  stroke: var(--border-strong);
  stroke-width: 2;
  stroke-dasharray: 6 6;
  animation: dashFlow 14s linear infinite;
}
@keyframes dashFlow { to { stroke-dashoffset: -120; } }

.pipe-node rect {
  fill: var(--bg-window);
  stroke: var(--border-strong);
  stroke-width: 1.5;
  transition: stroke 0.3s ease, fill 0.3s ease;
}
.pipe-node text {
  fill: var(--text-primary);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
}
.pipe-node .node-sub {
  fill: var(--text-muted);
  font-size: 9.5px;
  font-weight: 400;
}
.pipe-node.is-active rect {
  stroke: var(--accent);
  fill: var(--accent-soft);
}

.data-packet {
  fill: var(--accent);
  opacity: 0;
  transition: cx 0.35s var(--ease-smooth), opacity 0.2s ease;
}
.data-packet.is-moving { opacity: 1; }

/* Mode-specific details inside Intel Layer */
.mode-detail-grid {
  display: none;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 14px;
  margin-top: 14px;
}

.showcase-card[data-mode="algorithm"] .mode-detail-grid,
.showcase-card[data-mode="architecture"] .mode-detail-grid,
.showcase-card[data-mode="developer"] .mode-detail-grid {
  display: grid;
}

.showcase-card[data-mode="algorithm"] .architecture-box,
.showcase-card[data-mode="algorithm"] .developer-box { display: none; }

.showcase-card[data-mode="architecture"] .developer-box { display: none; }
.showcase-card[data-mode="developer"] .architecture-box { display: none; }

.detail-box {
  background: var(--bg-window);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  padding: 14px;
}
.detail-box h4 {
  margin: 0 0 10px;
  font-size: 0.74rem;
  color: var(--accent);
  text-transform: uppercase;
}
.arch-list {
  margin: 0;
  padding-left: 16px;
  font-size: 0.84rem;
  color: var(--text-secondary);
}
.arch-list li { margin-bottom: 6px; }

.code-block {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  line-height: 1.5;
  color: var(--text-primary);
  overflow-x: auto;
}

.exec-log {
  list-style: none;
  margin: 0;
  padding: 0;
  font-size: 0.74rem;
  color: var(--text-secondary);
  max-height: 118px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.exec-log li:first-child { color: var(--accent); }

/* Foreground Application Window */
.app-window {
  background: var(--bg-window);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: var(--shadow-lg);
  transition: transform 0.45s var(--ease-smooth), opacity 0.35s ease;
}

.showcase-card[data-mode="architecture"] .app-window,
.showcase-card[data-mode="developer"] .app-window {
  transform: scale(0.985);
}

.window-chrome {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 16px;
  background: var(--bg-elevated);
  border-bottom: 1px solid var(--border-subtle);
}
.window-dots { display: flex; gap: 6px; }
.window-dots span {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--border-strong);
}
.window-title { font-size: 0.74rem; color: var(--text-secondary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.window-badge { font-size: 0.68rem; color: var(--accent); background: var(--accent-soft); padding: 3px 8px; border-radius: 6px; }

/* EduSync Window Layout */
.edusync-body {
  display: grid;
  grid-template-columns: 1.15fr 0.95fr;
  gap: 20px;
  padding: 20px;
}

.portal-tabs {
  display: flex;
  gap: 6px;
  margin-bottom: 14px;
}
.portal-tab {
  flex: 1;
  padding: 8px 10px;
  font-size: 0.8rem;
  font-weight: 600;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  background: var(--bg-elevated);
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.2s ease;
}
.portal-tab.is-active {
  border-color: var(--accent);
  background: var(--accent-soft);
  color: var(--accent);
}

.portal-panel[hidden] { display: none; }

.mini-kpi-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-bottom: 12px;
}
.mini-kpi {
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
}
.mini-kpi span { display: block; font-size: 0.68rem; color: var(--text-muted); }
.mini-kpi strong { font-size: 0.88rem; }

.mini-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 10px;
  font-size: 0.74rem;
  color: var(--text-secondary);
}

.mini-action-btn {
  padding: 6px 12px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--accent);
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}
.mini-action-btn:hover { background: var(--accent); color: var(--on-accent); }
.btn-subtle {
  border-color: var(--border-strong);
  background: transparent;
  color: var(--text-secondary);
}
.btn-subtle:hover { background: var(--bg-elevated); color: var(--text-primary); }

.mini-table-wrap { overflow-x: auto; }
.mini-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.82rem;
}
.mini-table th, .mini-table td {
  padding: 8px 10px;
  text-align: left;
  border-bottom: 1px solid var(--border-subtle);
}
.mini-table th {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--text-muted);
  text-transform: uppercase;
}

.pill {
  display: inline-block;
  padding: 2px 8px;
  border-radius: var(--radius-pill);
  font-size: 0.72rem;
  font-family: var(--font-mono);
}
.pill-ok { background: var(--accent-soft); color: var(--accent); }
.pill-warn { background: rgba(255, 184, 77, 0.16); color: var(--warning); }
.pill-bad { background: rgba(255, 92, 114, 0.16); color: var(--danger); }

.portal-modules {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 12px;
}
.portal-modules span {
  font-size: 0.68rem;
  padding: 3px 8px;
  border-radius: 6px;
  background: var(--bg-elevated);
  color: var(--text-muted);
}

/* Teacher Portal */
.attendance-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 14px;
}
.attend-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 10px;
  border-radius: var(--radius-sm);
  background: var(--bg-elevated);
  font-size: 0.84rem;
}
.attend-row small { color: var(--text-muted); margin-left: 6px; }
.attend-btns { display: flex; gap: 4px; }
.att-btn {
  padding: 4px 8px;
  font-size: 0.72rem;
  border-radius: 6px;
  border: 1px solid var(--border-subtle);
  background: transparent;
  color: var(--text-secondary);
  cursor: pointer;
}
.att-btn.is-selected {
  background: var(--accent);
  color: var(--on-accent);
  border-color: var(--accent);
  font-weight: 600;
}

.diary-editor label {
  display: block;
  font-size: 0.68rem;
  color: var(--text-muted);
  margin-bottom: 6px;
}
.diary-input-row { display: flex; gap: 8px; }
.diary-input-row input {
  flex: 1;
  padding: 7px 10px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  background: var(--bg-elevated);
  font-size: 0.82rem;
}

/* Student Portal */
.readonly-banner {
  padding: 7px 10px;
  border-radius: var(--radius-sm);
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 0.72rem;
  margin-bottom: 12px;
}
.student-diary-card, .student-routine-card {
  padding: 12px;
  border-radius: var(--radius-sm);
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  margin-bottom: 10px;
}
.student-diary-card span, .student-routine-card span {
  display: block;
  font-size: 0.68rem;
  color: var(--text-muted);
  margin-bottom: 6px;
}
.student-diary-card p { margin: 0; font-size: 0.88rem; }
.student-routine-card ul { margin: 0; padding-left: 18px; font-size: 0.84rem; color: var(--text-secondary); }

/* Cedro-Inspired Interactive Product Demo Card */
.project-demo-card {
  --demo-accent: #a78bfa;
  --mx: 50%;
  --my: 50%;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  perspective: 1200px;
  opacity: 0;
  transform: translate3d(0, 25px, 0) scale(0.96);
  transition:
    opacity 700ms var(--ease-smooth),
    transform 700ms var(--ease-smooth);
  will-change: opacity, transform;
}

.project-demo-card.is-in-view {
  opacity: 1;
  transform: translate3d(0, 0, 0) scale(1);
}

.project-demo-ambient {
  position: absolute;
  inset: -14px;
  border-radius: 32px;
  background:
    radial-gradient(65% 55% at 30% 20%, rgba(167, 139, 250, 0.24), transparent 70%),
    radial-gradient(60% 55% at 75% 80%, rgba(139, 92, 246, 0.16), transparent 72%);
  filter: blur(22px);
  opacity: 0;
  pointer-events: none;
  z-index: 0;
  transition: opacity 700ms var(--ease-smooth) 120ms;
}

[data-theme="light"] .project-demo-ambient {
  background:
    radial-gradient(65% 55% at 30% 20%, rgba(139, 92, 246, 0.22), transparent 70%),
    radial-gradient(60% 55% at 75% 80%, rgba(167, 139, 250, 0.18), transparent 72%);
}

.project-demo-card.is-in-view .project-demo-ambient {
  opacity: 1;
}

.project-demo-stage {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.project-demo-frame {
  position: relative;
  border-radius: 24px;
  overflow: hidden;
  border: 1px solid rgba(196, 181, 253, 0.22);
  background: linear-gradient(
    145deg,
    rgba(255, 255, 255, 0.08),
    rgba(167, 139, 250, 0.05) 45%,
    rgba(20, 18, 16, 0.65)
  );
  backdrop-filter: blur(12px) saturate(130%);
  -webkit-backdrop-filter: blur(12px) saturate(130%);
  box-shadow:
    0 22px 50px rgba(0, 0, 0, 0.45),
    0 4px 16px rgba(139, 92, 246, 0.12),
    inset 0 1px 0 rgba(255, 255, 255, 0.2),
    inset 0 -1px 0 rgba(167, 139, 250, 0.1);
  transform-style: preserve-3d;
  will-change: transform, box-shadow;
  transition: box-shadow 350ms var(--ease-smooth), border-color 350ms var(--ease-smooth);
}

[data-theme="light"] .project-demo-frame {
  border-color: rgba(109, 40, 217, 0.18);
  background: linear-gradient(
    145deg,
    rgba(255, 255, 255, 0.88),
    rgba(237, 233, 254, 0.72) 55%,
    rgba(245, 243, 255, 0.82)
  );
  box-shadow:
    0 20px 44px rgba(47, 36, 96, 0.12),
    0 6px 18px rgba(139, 92, 246, 0.14),
    inset 0 1px 0 rgba(255, 255, 255, 0.95),
    inset 0 -1px 0 rgba(109, 40, 217, 0.08);
}

.project-demo-card.is-hovered .project-demo-frame {
  border-color: rgba(196, 181, 253, 0.38);
  box-shadow:
    0 30px 64px rgba(0, 0, 0, 0.54),
    0 8px 26px rgba(167, 139, 250, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.26);
}

[data-theme="light"] .project-demo-card.is-hovered .project-demo-frame {
  border-color: rgba(109, 40, 217, 0.3);
  box-shadow:
    0 28px 56px rgba(47, 36, 96, 0.16),
    0 8px 24px rgba(139, 92, 246, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.98);
}

.project-demo-spotlight {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 2;
  opacity: 0;
  background: radial-gradient(
    360px circle at var(--mx) var(--my),
    rgba(196, 181, 253, 0.16),
    transparent 65%
  );
  transition: opacity 280ms ease;
}

.project-demo-reflection {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 3;
  opacity: 0;
  background: linear-gradient(
    115deg,
    transparent 20%,
    rgba(255, 255, 255, 0.12) 48%,
    transparent 72%
  );
  transform: translate3d(calc((var(--mx) - 50%) * 0.22), calc((var(--my) - 50%) * 0.15), 0);
  transition: opacity 320ms ease;
}

.project-demo-card.is-hovered .project-demo-spotlight,
.project-demo-card.is-hovered .project-demo-reflection {
  opacity: 1;
}

.project-demo-status {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 4;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 10px;
  border-radius: var(--radius-pill);
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: #ecfdf5;
  background: rgba(15, 23, 20, 0.64);
  border: 1px solid rgba(16, 185, 129, 0.34);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.28);
  pointer-events: none;
  user-select: none;
}

[data-theme="light"] .project-demo-status {
  color: #064e3b;
  background: rgba(255, 255, 255, 0.84);
  border-color: rgba(16, 185, 129, 0.38);
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.08);
}

.project-demo-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 8px rgba(16, 185, 129, 0.85);
  animation: demoStatusPulse 2.4s ease-in-out infinite;
}

@keyframes demoStatusPulse {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
    box-shadow: 0 0 6px rgba(16, 185, 129, 0.75);
  }
  50% {
    opacity: 0.55;
    transform: scale(0.84);
    box-shadow: 0 0 12px rgba(16, 185, 129, 0.95);
  }
}

.project-demo-video {
  position: relative;
  z-index: 1;
  width: 100%;
  height: auto;
  display: block;
  object-fit: contain;
  pointer-events: none;
  user-select: none;
}

.project-demo-caption-bar {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  padding: 2px 6px 0;
  text-align: center;
}

.project-demo-caption-track {
  position: relative;
  height: 22px;
  width: 100%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.project-demo-caption-item {
  position: absolute;
  font-size: 0.76rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--text-primary);
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity 320ms var(--ease-smooth),
    transform 320ms var(--ease-smooth);
  white-space: nowrap;
}

.project-demo-caption-item.is-active {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

.project-demo-caption-item.is-exiting {
  opacity: 0;
  transform: translate3d(0, -10px, 0);
}

.project-demo-subcaption {
  font-size: 0.72rem;
  color: var(--text-muted);
}

@media (prefers-reduced-motion: reduce) {
  .project-demo-card {
    opacity: 1;
    transform: none;
    transition: none;
  }
  .project-demo-ambient {
    opacity: 1;
    transition: none;
  }
  .project-demo-dot {
    animation: none;
  }
  .project-demo-caption-item {
    transition: none;
  }
}

/* Sheetless Emerald Cedro Workspace */
.project-demo-card--emerald .project-demo-ambient {
  background:
    radial-gradient(65% 55% at 28% 22%, rgba(16, 185, 129, 0.24), transparent 70%),
    radial-gradient(60% 55% at 76% 80%, rgba(52, 211, 153, 0.16), transparent 72%);
}

[data-theme="light"] .project-demo-card--emerald .project-demo-ambient {
  background:
    radial-gradient(65% 55% at 28% 22%, rgba(16, 185, 129, 0.2), transparent 70%),
    radial-gradient(60% 55% at 76% 80%, rgba(5, 150, 105, 0.14), transparent 72%);
}

.project-demo-card--emerald .project-demo-frame {
  border-color: rgba(52, 211, 153, 0.24);
  background: linear-gradient(
    145deg,
    rgba(16, 185, 129, 0.08),
    rgba(20, 26, 24, 0.86) 45%,
    rgba(16, 20, 18, 0.92)
  );
  box-shadow:
    0 22px 50px rgba(0, 0, 0, 0.45),
    0 4px 18px rgba(16, 185, 129, 0.12),
    inset 0 1px 0 rgba(255, 255, 255, 0.18),
    inset 0 -1px 0 rgba(52, 211, 153, 0.12);
}

[data-theme="light"] .project-demo-card--emerald .project-demo-frame {
  border-color: rgba(5, 150, 105, 0.22);
  background: linear-gradient(
    145deg,
    rgba(255, 255, 255, 0.92),
    rgba(236, 253, 245, 0.82) 55%,
    rgba(240, 253, 250, 0.9)
  );
  box-shadow:
    0 20px 44px rgba(15, 23, 42, 0.1),
    0 6px 18px rgba(16, 185, 129, 0.14),
    inset 0 1px 0 rgba(255, 255, 255, 0.95);
}

.project-demo-card--emerald.is-hovered .project-demo-frame {
  border-color: rgba(52, 211, 153, 0.42);
}

.project-demo-card--emerald .project-demo-spotlight {
  background: radial-gradient(
    380px circle at var(--mx) var(--my),
    rgba(52, 211, 153, 0.14),
    transparent 65%
  );
}

.sheetless-frame {
  display: flex;
  flex-direction: column;
}

.sheetless-browser-bar {
  position: relative;
  z-index: 4;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 150px 10px 16px;
  border-bottom: 1px solid var(--border-subtle);
}

.sheetless-browser-title {
  font-size: 0.74rem;
  color: var(--text-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.sheetless-mode-pill {
  margin-left: auto;
  padding: 3px 9px;
  border-radius: var(--radius-pill);
  border: 1px solid rgba(52, 211, 153, 0.35);
  background: rgba(16, 185, 129, 0.12);
  color: #34d399;
  font-size: 0.64rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  cursor: pointer;
  transition: all 0.2s ease;
}
[data-theme="light"] .sheetless-mode-pill {
  color: #047857;
  background: rgba(16, 185, 129, 0.14);
}
.sheetless-mode-pill:hover {
  background: rgba(16, 185, 129, 0.22);
}

.sheetless-ws-tabs {
  position: relative;
  z-index: 4;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 10px 14px;
  border-bottom: 1px solid var(--border-subtle);
  background: rgba(0, 0, 0, 0.14);
}
[data-theme="light"] .sheetless-ws-tabs {
  background: rgba(16, 185, 129, 0.05);
}

.sheetless-ws-tab {
  padding: 6px 11px;
  border-radius: var(--radius-sm);
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-secondary);
  font-size: 0.75rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.22s var(--ease-smooth);
}
.sheetless-ws-tab:hover {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.05);
}
.sheetless-ws-tab.is-active {
  color: #34d399;
  background: rgba(16, 185, 129, 0.14);
  border-color: rgba(52, 211, 153, 0.35);
}
[data-theme="light"] .sheetless-ws-tab.is-active {
  color: #047857;
  background: rgba(16, 185, 129, 0.16);
  border-color: rgba(5, 150, 105, 0.3);
}

.sheetless-ws-body {
  position: relative;
  z-index: 4;
  padding: 14px 16px 16px;
  min-height: 270px;
}

.sheetless-ws-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 10px;
}

.sheetless-ws-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.sheetless-total-badge {
  font-size: 0.76rem;
  font-weight: 600;
  padding: 5px 10px;
  border-radius: var(--radius-pill);
  background: rgba(16, 185, 129, 0.14);
  border: 1px solid rgba(52, 211, 153, 0.3);
  color: #34d399;
}
[data-theme="light"] .sheetless-total-badge {
  color: #047857;
}

.sheetless-table-wrap {
  overflow-x: auto;
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
}

.sheet-table td, .sheet-table th { padding: 8px 10px; }

.sl-cell-input {
  width: 100%;
  min-width: 56px;
  padding: 4px 6px;
  border-radius: 6px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-primary);
  font-size: 0.8rem;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}
.sl-cell-input:hover,
.sl-cell-input:focus {
  border-color: rgba(52, 211, 153, 0.45);
  background: rgba(16, 185, 129, 0.08);
  outline: none;
}
.sl-cell-num {
  max-width: 72px;
  text-align: right;
}

.sl-row-highlight {
  animation: slCellFlash 1.1s ease;
}
@keyframes slCellFlash {
  0% { background: rgba(16, 185, 129, 0.32); }
  100% { background: transparent; }
}

.sl-del-btn {
  border: none;
  background: transparent;
  color: var(--text-muted);
  cursor: pointer;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 0.85rem;
}
.sl-del-btn:hover {
  color: var(--danger);
  background: rgba(255, 92, 114, 0.12);
}

/* Formulas & Analytics */
.sl-formula-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  background: rgba(0, 0, 0, 0.18);
  font-size: 0.78rem;
  margin-bottom: 12px;
}
[data-theme="light"] .sl-formula-bar {
  background: rgba(16, 185, 129, 0.06);
}
.sl-fx {
  color: #34d399;
  font-weight: 700;
  font-style: italic;
}

.sl-kpi-grid,
.sl-analytics-kpis {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}
.sl-kpi-card {
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  background: var(--bg-elevated);
}
.sl-kpi-card span {
  display: block;
  font-size: 0.66rem;
  letter-spacing: 0.08em;
  color: var(--text-muted);
}
.sl-kpi-card strong {
  display: block;
  margin-top: 4px;
  font-size: 1rem;
  color: var(--text-primary);
}
.sl-kpi-card small {
  display: block;
  margin-top: 2px;
  font-size: 0.68rem;
  color: #34d399;
}
[data-theme="light"] .sl-kpi-card small { color: #047857; }

.sl-tools-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
}
.sl-tools-status {
  font-size: 0.72rem;
  color: var(--text-muted);
  margin-bottom: 10px;
}
.sl-mini-preview {
  display: grid;
  gap: 6px;
}
.sl-preview-row {
  display: flex;
  justify-content: space-between;
  padding: 7px 10px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  background: var(--bg-elevated);
  font-size: 0.78rem;
}

.sl-chart-wrap {
  margin-top: 12px;
  display: grid;
  gap: 8px;
}
.sl-bar-row {
  display: grid;
  grid-template-columns: 88px 1fr 74px;
  align-items: center;
  gap: 8px;
  font-size: 0.74rem;
}
.sl-bar-track {
  height: 12px;
  border-radius: var(--radius-pill);
  background: var(--border-subtle);
  overflow: hidden;
}
.sl-bar-fill {
  height: 100%;
  border-radius: var(--radius-pill);
  background: linear-gradient(90deg, #059669, #34d399);
  transition: width 420ms var(--ease-smooth);
}

/* Command Studio */
.sl-cmd-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.66rem;
  letter-spacing: 0.08em;
  color: var(--text-muted);
  margin-bottom: 8px;
}
.sl-cmd-badge {
  padding: 2px 7px;
  border-radius: var(--radius-pill);
  background: rgba(16, 185, 129, 0.14);
  color: #34d399;
}
[data-theme="light"] .sl-cmd-badge { color: #047857; }

.sl-cmd-form {
  display: flex;
  gap: 8px;
  margin-bottom: 8px;
}
.sl-cmd-input {
  flex: 1;
  padding: 7px 10px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-strong);
  background: var(--bg-elevated);
  font-size: 0.76rem;
}
.sl-cmd-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
}
.sl-cmd-chip {
  padding: 4px 8px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--border-subtle);
  background: var(--bg-elevated);
  color: var(--text-secondary);
  font-size: 0.68rem;
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease;
}
.sl-cmd-chip:hover {
  border-color: rgba(52, 211, 153, 0.45);
  color: var(--text-primary);
}
.sl-cmd-output {
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  border: 1px solid rgba(52, 211, 153, 0.25);
  background: rgba(16, 185, 129, 0.08);
  font-size: 0.74rem;
  line-height: 1.5;
  white-space: pre-wrap;
}

/* Export */
.sl-export-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
  font-size: 0.72rem;
  color: var(--text-muted);
}
.sl-csv-preview {
  margin: 0;
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  background: var(--bg-elevated);
  font-size: 0.74rem;
  line-height: 1.5;
  overflow-x: auto;
}

/* Sheetless Feature Showcase */
.sheetless-feature-showcase {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 20px 0 6px;
}
.sl-feat-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: var(--radius-pill);
  border: 1px solid rgba(52, 211, 153, 0.22);
  background: rgba(16, 185, 129, 0.08);
  color: var(--text-secondary);
  font-size: 0.76rem;
  transition: transform 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}
.sl-feat-pill span {
  color: #34d399;
}
[data-theme="light"] .sl-feat-pill span {
  color: #059669;
}
.sl-feat-pill:hover {
  transform: translateY(-2px);
  border-color: rgba(52, 211, 153, 0.45);
  color: var(--text-primary);
}

@media (max-width: 600px) {
  .sheetless-browser-bar {
    padding-right: 16px;
    flex-wrap: wrap;
  }
  .sl-kpi-grid,
  .sl-analytics-kpis {
    grid-template-columns: 1fr;
  }
}

/* Feature List & Showcase Footer */
.feature-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin: 22px 0;
}
.feature-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 0.86rem;
  color: var(--text-secondary);
}
.feat-icon { color: var(--accent); font-size: 0.75rem; margin-top: 3px; }

.showcase-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-top: 20px;
  border-top: 1px solid var(--border-subtle);
}
.showcase-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

/* ==========================================================================
   5. EXPERIENCE & EDUCATION TIMELINE
   ========================================================================== */
.timeline {
  list-style: none;
  margin: 0;
  padding: 0 0 0 28px;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.timeline::before {
  content: '';
  position: absolute;
  left: 7px;
  top: 12px;
  bottom: 12px;
  width: 2px;
  background: linear-gradient(to bottom, var(--accent), var(--border-subtle));
}

.timeline-item {
  position: relative;
  padding: 24px 28px;
}
.timeline-node {
  position: absolute;
  left: -27px;
  top: 28px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--bg-base);
  border: 3px solid var(--accent);
}
.timeline-meta {
  font-size: 0.74rem;
  color: var(--accent);
  letter-spacing: 0.08em;
  margin-bottom: 6px;
}
.timeline-title { margin: 0 0 6px; font-size: 1.15rem; }
.timeline-desc { margin: 0; color: var(--text-secondary); font-size: 0.94rem; }

/* Education Institution Logo */
.edu-brand-row {
  display: flex;
  align-items: center;
  gap: 16px;
}

.edu-brand-text {
  min-width: 0;
  flex: 1;
}

.edu-logo-wrap {
  flex: 0 0 auto;
  width: 64px;
  height: 64px;
  perspective: 420px;
  opacity: 0;
  transform: scale(0.88);
  transition: opacity 300ms var(--ease-smooth), transform 300ms var(--ease-smooth);
}

.edu-logo-wrap.is-in-view {
  opacity: 1;
  transform: scale(1);
}

.edu-logo-img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: contain;
  border-radius: 50%;
  background: transparent;
  filter: drop-shadow(0 6px 14px rgba(0, 0, 0, 0.45)) drop-shadow(0 0 14px rgba(245, 180, 73, 0.28));
  transition: transform 300ms var(--ease-smooth), filter 300ms var(--ease-smooth);
  will-change: transform;
}

[data-theme="light"] .edu-logo-img {
  filter: drop-shadow(0 6px 14px rgba(120, 72, 24, 0.16));
}

.edu-logo-wrap:hover .edu-logo-img {
  filter: drop-shadow(0 10px 20px rgba(0, 0, 0, 0.5)) drop-shadow(0 0 20px rgba(245, 180, 73, 0.42));
}

[data-theme="light"] .edu-logo-wrap:hover .edu-logo-img {
  filter: drop-shadow(0 10px 20px rgba(120, 72, 24, 0.24));
}

@media (max-width: 1000px) {
  .edu-logo-wrap {
    width: 54px;
    height: 54px;
  }
}

@media (max-width: 600px) {
  .edu-logo-wrap {
    width: 44px;
    height: 44px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .edu-logo-wrap {
    opacity: 1;
    transform: none;
    transition: none;
  }
  .edu-logo-img {
    transition: none;
  }
}

/* ==========================================================================
   6. VISION
   ========================================================================== */
.vision-panel {
  padding: 48px 40px;
  text-align: center;
}
.vision-quote {
  margin: 12px auto 16px;
  max-width: 780px;
  font-size: clamp(1.45rem, 3vw, 2.1rem);
  line-height: 1.3;
  letter-spacing: -0.02em;
}
.vision-sub {
  margin: 0 auto;
  max-width: 580px;
  color: var(--text-secondary);
}

/* ==========================================================================
   7. CONTACT & TAFFY ELASTIC BUTTONS
   ========================================================================== */
.contact-grid {
  display: grid;
  grid-template-columns: 0.9fr 1.3fr;
  gap: 24px;
}

.contact-info { padding: 30px; }
.contact-subhead { font-size: 0.78rem; letter-spacing: 0.12em; color: var(--accent); margin: 0 0 12px; }
.contact-note { color: var(--text-secondary); font-size: 0.94rem; margin: 0 0 24px; }

.contact-links {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.link-label { display: block; font-size: 0.68rem; color: var(--text-muted); margin-bottom: 2px; }
.contact-link {
  font-size: 0.96rem;
  color: var(--text-primary);
  word-break: break-all;
  transition: color 0.2s ease;
}
.contact-link:hover { color: var(--accent); }

.contact-form { padding: 30px; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.form-group { margin-bottom: 16px; }
.form-group label {
  display: block;
  font-size: 0.72rem;
  color: var(--text-secondary);
  margin-bottom: 6px;
  letter-spacing: 0.08em;
}
.form-group input,
.form-group textarea {
  width: 100%;
  padding: 11px 14px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  background: var(--bg-elevated);
  font-size: 0.94rem;
  transition: border-color 0.25s ease;
}
.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: var(--accent);
}

.form-feedback {
  margin: 14px 0 0;
  font-size: 0.8rem;
  min-height: 1.4em;
  color: var(--accent);
}
.contact-form:has([data-state="error"]) .form-feedback { color: var(--danger); }

/* Live App Modal */
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(0, 0, 0, 0.72);
  backdrop-filter: blur(8px);
  display: grid;
  place-items: center;
  padding: 20px;
}
.modal-backdrop[hidden] { display: none; }
.modal-dialog {
  width: min(1040px, 95vw);
  height: min(82vh, 760px);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 20px;
  border-bottom: 1px solid var(--border-subtle);
}
.modal-header h3 { margin: 0; font-size: 0.96rem; }
.modal-sub { margin: 4px 0 0; font-size: 0.8rem; color: var(--text-secondary); }
.modal-actions { display: flex; align-items: center; gap: 10px; }
.modal-close {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid var(--border-subtle);
  background: transparent;
  font-size: 1.3rem;
  cursor: pointer;
}
.modal-body { flex: 1; background: var(--bg-elevated); }
.modal-body iframe { width: 100%; height: 100%; border: 0; }

/* ==========================================================================
   RESPONSIVE & REDUCED MOTION
   ========================================================================== */
@media (max-width: 960px) {
  .tunnel-card { display: none; }
  .about-grid,
  .edusync-body,
  .contact-grid { grid-template-columns: 1fr; }
  .feature-grid { grid-template-columns: repeat(2, 1fr); }
  .skills-grid { grid-template-columns: 1fr; }
  .skill-group-wide, .skill-group-learning { grid-column: auto; }
}

@media (max-width: 760px) {
  .glass-tabs-wrap { display: none; }
  .mobile-menu-btn { display: flex; }
  .showcase-card { padding: 20px; }
  .showcase-header { flex-direction: column; }
  .feature-grid { grid-template-columns: 1fr; }
  .form-row { grid-template-columns: 1fr; }
  .vision-panel { padding: 32px 22px; }
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  .reveal-section { opacity: 1; transform: none; }
}
`;
  document.head.append(style);
})();

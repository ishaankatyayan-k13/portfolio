document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. LATHER FLUID THEME TOGGLE
     ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById('theme-toggle');
  const latherOverlay = document.getElementById('lather-overlay');

  function syncThemeAria(theme) {
    if (!themeToggle) return;
    themeToggle.setAttribute('aria-pressed', String(theme === 'light'));
  }
  syncThemeAria(document.documentElement.getAttribute('data-theme') || 'dark');

  function applyTheme(nextTheme) {
    document.documentElement.setAttribute('data-theme', nextTheme);
    try { localStorage.setItem('ik-theme', nextTheme); } catch (_) {}
    syncThemeAria(nextTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';

      if (prefersReducedMotion) {
        applyTheme(next);
        return;
      }

      const rect = themeToggle.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const maxRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      // Use native View Transitions API when available for seamless fluid reveal
      if (document.startViewTransition) {
        const transition = document.startViewTransition(() => applyTheme(next));
        transition.ready.then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${maxRadius}px at ${x}px ${y}px)`
              ]
            },
            {
              duration: 620,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              pseudoElement: '::view-transition-new(root)'
            }
          );
        }).catch(() => {});
      } else if (latherOverlay) {
        // Fallback radial fluid overlay
        latherOverlay.style.setProperty('--lx', `${x}px`);
        latherOverlay.style.setProperty('--ly', `${y}px`);
        latherOverlay.style.background = next === 'light' ? '#f7f6ff' : '#141210';
        latherOverlay.classList.add('is-expanding');
        setTimeout(() => {
          applyTheme(next);
          latherOverlay.classList.remove('is-expanding');
        }, 380);
      } else {
        applyTheme(next);
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. LIQUID GLASS TABS NAVIGATION + MOBILE DRAWER
     ------------------------------------------------------------------------ */
  const glassTabs = Array.from(document.querySelectorAll('.glass-tab'));
  const glassIndicator = document.getElementById('glass-indicator');
  const glassTabsWrap = document.getElementById('glass-tabs-wrap');

  function moveGlassIndicator(targetTab) {
    if (!targetTab || !glassIndicator || !glassTabsWrap) return;
    const wrapRect = glassTabsWrap.getBoundingClientRect();
    const tabRect = targetTab.getBoundingClientRect();
    if (tabRect.width === 0) return;

    const offsetLeft = tabRect.left - wrapRect.left;
    glassIndicator.style.width = `${tabRect.width}px`;
    glassIndicator.style.transform = `translate3d(${offsetLeft}px, 0, 0)`;
  }

  function setActiveTab(sectionId) {
    glassTabs.forEach((tab) => {
      const match = tab.dataset.section === sectionId;
      tab.classList.toggle('is-active', match);
      if (match) {
        tab.setAttribute('aria-current', 'location');
        moveGlassIndicator(tab);
      } else {
        tab.removeAttribute('aria-current');
      }
    });
  }

  glassTabs.forEach((tab) => {
    tab.addEventListener('click', () => setActiveTab(tab.dataset.section));
  });

  // Initial position & resize sync
  requestAnimationFrame(() => {
    const active = document.querySelector('.glass-tab.is-active');
    if (active) moveGlassIndicator(active);
  });
  window.addEventListener('resize', () => {
    const active = document.querySelector('.glass-tab.is-active');
    if (active) moveGlassIndicator(active);
  });

  // Sync active tab on scroll
  const observedSections = document.querySelectorAll('main section[id]');
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveTab(studio.freelance ? 'freelancing' : entry.target.id);
        }
      });
    },
    { rootMargin: '-38% 0px -50% 0px', threshold: 0 }
  );
  observedSections.forEach((sec) => navObserver.observe(sec));

  // Mobile Menu Drawer
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = !mobileDrawer.hidden;
      mobileDrawer.hidden = isOpen;
      mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.hidden = true;
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. HERO TYPING ANIMATION & NORD 3D CARD TUNNEL PARALLAX
     ------------------------------------------------------------------------ */
  const typingEl = document.getElementById('typing-text');
  const roles = studio.roles;

  if (typingEl && !prefersReducedMotion) {
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let isDeleting = true;

    const tick = () => {
      const currentRole = roles[roleIdx];
      if (isDeleting) {
        charIdx--;
        typingEl.textContent = currentRole.slice(0, charIdx);
        if (charIdx === 0) {
          isDeleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(tick, 350);
          return;
        }
        setTimeout(tick, 42);
      } else {
        charIdx++;
        typingEl.textContent = currentRole.slice(0, charIdx);
        if (charIdx === currentRole.length) {
          isDeleting = true;
          setTimeout(tick, 1800);
          return;
        }
        setTimeout(tick, 75);
      }
    };
    setTimeout(tick, 1600);
  }

  // Subtle 3D corridor parallax (desktop & non-reduced motion, rAF-throttled)
  const tunnelStage = document.getElementById('tunnel-stage');
  if (tunnelStage && !prefersReducedMotion) {
    let targetX = 0;
    let targetY = 0;
    let tunnelRaf = null;

    function updateTunnel() {
      tunnelRaf = null;
      if (window.scrollY > window.innerHeight * 1.2) return;
      const scrollZ = Math.min(window.scrollY * 0.28, 220);
      tunnelStage.style.transform = `translateZ(${scrollZ}px) rotateY(${targetX}deg) rotateX(${targetY}deg)`;
    }

    function scheduleTunnel() {
      if (!tunnelRaf) tunnelRaf = requestAnimationFrame(updateTunnel);
    }

    window.addEventListener('mousemove', (e) => {
      if (window.innerWidth < 960 || window.scrollY > window.innerHeight * 1.2) return;
      targetX = ((e.clientX / window.innerWidth) - 0.5) * -8;
      targetY = ((e.clientY / window.innerHeight) - 0.5) * 6;
      scheduleTunnel();
    }, { passive: true });

    window.addEventListener('scroll', () => {
      if (window.scrollY > window.innerHeight * 1.2) return;
      scheduleTunnel();
    }, { passive: true });
  }

  // Scroll Fade-in Reveal
  const revealEls = document.querySelectorAll('.reveal-section');
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  /* ------------------------------------------------------------------------
     4. WORKING PROJECTS SHOWCASE — VIEWING MODES & DUAL-LAYER PIPELINES
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const project = btn.dataset.project;
      const mode = btn.dataset.targetMode;
      const card = document.getElementById(`project-${project}`);
      if (!card) return;

      card.setAttribute('data-mode', mode);
      card.querySelectorAll('.mode-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
    });
  });

  // Helper to animate background pipeline nodes & log real sandbox events
  function runPipelineAnimation(projectKey, steps, positions, logMessage) {
    const intel = document.getElementById(`${projectKey}-intel`);
    const packet = document.getElementById(`${projectKey}-packet`);
    const stateEl = document.getElementById(`${projectKey}-pipeline-state`);
    const logEl = document.getElementById(`${projectKey}-log`);
    if (!intel) return;

    const nodes = intel.querySelectorAll('.pipe-node');
    if (stateEl) stateEl.textContent = 'EXECUTING WORKFLOW...';

    if (logEl) {
      const li = document.createElement('li');
      const time = new Date().toLocaleTimeString([], { hour12: false });
      li.textContent = `[${time}] ${logMessage}`;
      logEl.prepend(li);
      while (logEl.children.length > 6) logEl.removeChild(logEl.lastChild);
    }

    if (prefersReducedMotion) {
      if (stateEl) stateEl.textContent = 'SYNCED (SANDBOX)';
      return;
    }

    if (packet) packet.classList.add('is-moving');

    steps.forEach((stepName, i) => {
      setTimeout(() => {
        nodes.forEach((n) => n.classList.toggle('is-active', n.dataset.step === stepName));
        if (packet && positions[i] !== undefined) {
          packet.setAttribute('cx', String(positions[i]));
        }
        if (i === steps.length - 1) {
          setTimeout(() => {
            nodes.forEach((n) => n.classList.remove('is-active'));
            if (packet) packet.classList.remove('is-moving');
            if (stateEl) stateEl.textContent = 'SYNCED — READY';
          }, 420);
        }
      }, i * 240);
    });
  }

  /* --- EDUSYNC INTERACTIVE SANDBOX --- */
  const portalTabs = document.querySelectorAll('.portal-tab');
  const portalPanels = document.querySelectorAll('.portal-panel');

  function switchEduSyncPortal(portalKey) {
    portalTabs.forEach((t) => {
      const active = t.dataset.portal === portalKey;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    portalPanels.forEach((p) => {
      p.hidden = p.id !== `portal-${portalKey}`;
    });
  }

  portalTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      switchEduSyncPortal(tab.dataset.portal);
      runPipelineAnimation(
        'edusync',
        ['input', 'validate', 'ui'],
        [75, 280, 865],
        `Switched active view to ${tab.textContent.trim()}.`
      );
    });
  });

  // Principal: Simulate Teacher Leave -> Auto Reshuffle Timetable
  const leaveBtn = document.getElementById('trigger-leave-btn');
  const p2Teacher = document.getElementById('p2-teacher');
  const p2Status = document.getElementById('p2-status');
  const studentP2Teacher = document.getElementById('student-p2-teacher');
  const kpiSubs = document.getElementById('kpi-subs');
  const kpiCampus = document.getElementById('kpi-campus');
  let teacherOnLeave = false;

  if (leaveBtn) {
    leaveBtn.addEventListener('click', () => {
      teacherOnLeave = !teacherOnLeave;
      if (teacherOnLeave) {
        p2Teacher.textContent = 'Substitute 04 (AI Assigned)';
        p2Status.innerHTML = '<span class="pill pill-warn">Reshuffled</span>';
        if (studentP2Teacher) studentP2Teacher.textContent = 'Substitute 04';
        if (kpiSubs) kpiSubs.textContent = '1 Active Substitution';
        if (kpiCampus) kpiCampus.textContent = 'On Campus: 17 / 20';
        leaveBtn.textContent = 'Reset Teacher 02 Duty';
        runPipelineAnimation(
          'edusync',
          ['input', 'validate', 'agent', 'data', 'ui'],
          [75, 280, 490, 700, 865],
          'Teacher 02 marked On Leave -> AI Agent assigned Substitute 04 to P2 Science.'
        );
      } else {
        p2Teacher.textContent = 'Teacher 02';
        p2Status.innerHTML = '<span class="pill pill-ok">On Duty</span>';
        if (studentP2Teacher) studentP2Teacher.textContent = 'Teacher 02';
        if (kpiSubs) kpiSubs.textContent = '0 Active Substitutions';
        if (kpiCampus) kpiCampus.textContent = 'On Campus: 18 / 20';
        leaveBtn.textContent = 'Simulate Teacher 02 Leave';
        runPipelineAnimation(
          'edusync',
          ['input', 'validate', 'data', 'ui'],
          [75, 280, 700, 865],
          'Restored default Class 3-A timetable.'
        );
      }
    });
  }

  // Teacher: Attendance buttons
  const attendanceList = document.getElementById('attendance-list');
  const attendanceSummary = document.getElementById('attendance-summary');

  function updateAttendanceSummary() {
    if (!attendanceList || !attendanceSummary) return;
    const counts = { Present: 0, Absent: 0, Late: 0 };
    attendanceList.querySelectorAll('.att-btn.is-selected').forEach((btn) => {
      counts[btn.dataset.state] = (counts[btn.dataset.state] || 0) + 1;
    });
    attendanceSummary.textContent = `Present: ${counts.Present} | Absent: ${counts.Absent} | Late: ${counts.Late}`;
  }

  if (attendanceList) {
    attendanceList.addEventListener('click', (e) => {
      const btn = e.target.closest('.att-btn');
      if (!btn) return;
      const row = btn.closest('.attend-row');
      row.querySelectorAll('.att-btn').forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      updateAttendanceSummary();
      runPipelineAnimation(
        'edusync',
        ['input', 'validate', 'data', 'ui'],
        [75, 280, 700, 865],
        `Attendance updated: ${row.dataset.student} marked ${btn.dataset.state}.`
      );
    });
  }

  // Teacher: Publish Homework Diary -> Syncs to Student Portal
  const publishDiaryBtn = document.getElementById('publish-diary-btn');
  const diaryInput = document.getElementById('diary-input');
  const studentDiaryOutput = document.getElementById('student-diary-output');

  if (publishDiaryBtn && diaryInput && studentDiaryOutput) {
    publishDiaryBtn.addEventListener('click', () => {
      const text = diaryInput.value.trim() || 'No homework assigned.';
      studentDiaryOutput.textContent = text;
      runPipelineAnimation(
        'edusync',
        ['input', 'validate', 'data', 'ui'],
        [75, 280, 700, 865],
        'Study diary published to Class 3-A Student Portal (read-only).'
      );
    });
  }

  // EduSync Auto-Demo Toggle
  const autoDemoBtn = document.getElementById('edusync-autodemo');
  let autoDemoTimer = null;

  if (autoDemoBtn) {
    autoDemoBtn.addEventListener('click', () => {
      const isRunning = autoDemoBtn.getAttribute('aria-pressed') === 'true';
      if (isRunning) {
        clearInterval(autoDemoTimer);
        autoDemoTimer = null;
        autoDemoBtn.setAttribute('aria-pressed', 'false');
        autoDemoBtn.innerHTML = '<span class="auto-dot" aria-hidden="true"></span> Auto-Demo: OFF';
      } else {
        autoDemoBtn.setAttribute('aria-pressed', 'true');
        autoDemoBtn.innerHTML = '<span class="auto-dot" aria-hidden="true"></span> Auto-Demo: ON';
        let step = 0;
        const sequence = [
          () => { switchEduSyncPortal('principal'); if (leaveBtn) leaveBtn.click(); },
          () => { switchEduSyncPortal('teacher'); },
          () => { switchEduSyncPortal('student'); }
        ];
        sequence[0]();
        autoDemoTimer = setInterval(() => {
          step = (step + 1) % sequence.length;
          sequence[step]();
        }, 3200);
      }
    });
  }

  /* --- SHEETLESS ALL-IN-ONE WORKSPACE & 18s AUTO-DEMO --- */
  const INITIAL_SALES_DATA = [
    { id: 1, product: 'Mouse',    units: 8,  price: 500 },
    { id: 2, product: 'Keyboard', units: 6,  price: 1200 },
    { id: 3, product: 'Notebook', units: 24, price: 150 },
    { id: 4, product: 'Lamp',     units: 5,  price: 900 }
  ];

  const slCard = document.getElementById('sheetless-demo-card');
  const slTbody = document.getElementById('sl-tbody');
  const slTotalBadge = document.getElementById('sl-total-badge');
  const slActiveFormula = document.getElementById('sl-active-formula');
  const slFormulaGrid = document.getElementById('sl-formula-grid');
  const slToolsStatus = document.getElementById('sl-tools-status');
  const slToolsPreview = document.getElementById('sl-tools-preview');
  const slAnalyticsKpis = document.getElementById('sl-analytics-kpis');
  const slChartWrap = document.getElementById('sl-chart-wrap');
  const slCmdForm = document.getElementById('sl-cmd-form');
  const slCmdInput = document.getElementById('sl-cmd-input');
  const slCmdOutput = document.getElementById('sl-cmd-output');
  const slCsvPreview = document.getElementById('sl-csv-preview');
  const slDownloadCsvBtn = document.getElementById('sl-download-csv-btn');
  const slAddRowBtn = document.getElementById('sl-add-row-btn');
  const slUndoBtn = document.getElementById('sl-undo-btn');
  const slRedoBtn = document.getElementById('sl-redo-btn');
  const slResetBtn = document.getElementById('sl-reset-btn');
  const slToggleDemoBtn = document.getElementById('sheetless-toggle-demo-btn');
  const slTryBtn = document.getElementById('sheetless-try-btn');
  const slDemoCaption = document.getElementById('sheetless-demo-caption');
  const slDemoSubcaption = document.getElementById('sheetless-demo-subcaption');
  const slWsTabs = Array.from(document.querySelectorAll('.sheetless-ws-tab'));
  const slWsPanels = Array.from(document.querySelectorAll('.sheetless-ws-panel'));

  if (slCard && slTbody) {
    let rows = INITIAL_SALES_DATA.map((r) => ({ ...r }));
    let filterMinRevenue = 0;
    let highlightId = null;
    let nextId = 5;
    let undoStack = [];
    let redoStack = [];
    let autoDemoActive = !prefersReducedMotion;
    let demoStep = 0;
    let demoTimer = null;
    let typingTimer = null;

    const formatINR = (val) => `₹${Math.round(val).toLocaleString('en-IN')}`;

    function getVisibleRows() {
      return rows.filter((r) => r.units * r.price >= filterMinRevenue);
    }

    function getMetrics(list) {
      const revenues = list.map((r) => r.units * r.price);
      const total = revenues.reduce((s, v) => s + v, 0);
      const avg = list.length ? total / list.length : 0;
      const min = list.length ? Math.min(...revenues) : 0;
      const max = list.length ? Math.max(...revenues) : 0;
      const topRow = list.reduce(
        (best, r) => (!best || r.units * r.price > best.units * best.price ? r : best),
        null
      );
      return { total, avg, min, max, topRow };
    }

    function pushHistory() {
      undoStack.push(rows.map((r) => ({ ...r })));
      if (undoStack.length > 25) undoStack.shift();
      redoStack = [];
      syncHistoryButtons();
    }

    function syncHistoryButtons() {
      if (slUndoBtn) slUndoBtn.disabled = undoStack.length === 0;
      if (slRedoBtn) slRedoBtn.disabled = redoStack.length === 0;
    }

    function switchWsTab(tabName) {
      slWsTabs.forEach((tab) => {
        const active = tab.dataset.wsTab === tabName;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      });
      slWsPanels.forEach((panel) => {
        const active = panel.dataset.wsPanel === tabName;
        panel.classList.toggle('is-active', active);
        panel.hidden = !active;
      });
    }

    function setCaption(title, sub) {
      if (slDemoCaption) slDemoCaption.textContent = title;
      if (slDemoSubcaption && sub) slDemoSubcaption.textContent = sub;
    }

    function renderAll() {
      const visible = getVisibleRows();
      const { total, avg, min, max, topRow } = getMetrics(visible);

      // 1. Spreadsheet Table
      slTbody.innerHTML = visible
        .map((r) => {
          const rev = r.units * r.price;
          const flash = highlightId === r.id ? 'sl-row-highlight' : '';
          return `
            <tr class="${flash}" data-row-id="${r.id}">
              <td><input class="sl-cell-input" type="text" value="${r.product.replace(/"/g, '&quot;')}" data-field="product" data-id="${r.id}" aria-label="Product name" /></td>
              <td><input class="sl-cell-input sl-cell-num mono" type="number" min="0" value="${r.units}" data-field="units" data-id="${r.id}" aria-label="Units sold" /></td>
              <td><input class="sl-cell-input sl-cell-num mono" type="number" min="0" value="${r.price}" data-field="price" data-id="${r.id}" aria-label="Unit price" /></td>
              <td class="mono">${formatINR(rev)}</td>
              <td><button type="button" class="sl-del-btn" data-del-id="${r.id}" title="Delete row" aria-label="Delete ${r.product}">&times;</button></td>
            </tr>
          `;
        })
        .join('');

      if (slTotalBadge) slTotalBadge.textContent = `Total: ${formatINR(total)}`;

      // 2. Formulas
      const lastRowIdx = visible.length + 1;
      if (slActiveFormula) {
        slActiveFormula.textContent = `=SUM(D2:D${Math.max(2, lastRowIdx)}) → ${formatINR(total)}`;
      }
      if (slFormulaGrid) {
        slFormulaGrid.innerHTML = `
          <div class="sl-kpi-card"><span class="mono">SUM(Revenue)</span><strong class="mono">${formatINR(total)}</strong><small class="mono">=SUM(D2:D${Math.max(2, lastRowIdx)})</small></div>
          <div class="sl-kpi-card"><span class="mono">AVERAGE(Revenue)</span><strong class="mono">${formatINR(avg)}</strong><small class="mono">=AVERAGE(D2:D${Math.max(2, lastRowIdx)})</small></div>
          <div class="sl-kpi-card"><span class="mono">MAX(Revenue)</span><strong class="mono">${formatINR(max)}</strong><small class="mono">${topRow ? topRow.product : '—'}</small></div>
          <div class="sl-kpi-card"><span class="mono">MIN(Revenue)</span><strong class="mono">${formatINR(min)}</strong><small class="mono">=MIN(D2:D${Math.max(2, lastRowIdx)})</small></div>
        `;
      }

      // 3. Data Tools Preview
      if (slToolsStatus) {
        slToolsStatus.textContent = filterMinRevenue > 0
          ? `Filtered: ${visible.length} of ${rows.length} products (> ${formatINR(filterMinRevenue)})`
          : `Showing all ${visible.length} products • Shared live state`;
      }
      if (slToolsPreview) {
        slToolsPreview.innerHTML = visible
          .map((r) => `
            <div class="sl-preview-row">
              <span>${r.product} <small class="mono">(${r.units} × ${formatINR(r.price)})</small></span>
              <strong class="mono">${formatINR(r.units * r.price)}</strong>
            </div>
          `)
          .join('');
      }

      // 4. Analytics & Dynamic Bar Chart
      if (slAnalyticsKpis) {
        slAnalyticsKpis.innerHTML = `
          <div class="sl-kpi-card"><span class="mono">TOTAL REVENUE</span><strong class="mono">${formatINR(total)}</strong><small>${visible.length} active SKUs</small></div>
          <div class="sl-kpi-card"><span class="mono">TOP PRODUCT</span><strong>${topRow ? topRow.product : '—'}</strong><small class="mono">${topRow ? formatINR(topRow.units * topRow.price) : '₹0'}</small></div>
        `;
      }
      if (slChartWrap) {
        const sorted = [...visible].sort((a, b) => b.units * b.price - a.units * a.price);
        const peak = sorted.length ? Math.max(1, sorted[0].units * sorted[0].price) : 1;
        slChartWrap.innerHTML = sorted
          .map((r) => {
            const rev = r.units * r.price;
            const pct = Math.round((rev / peak) * 100);
            return `
              <div class="sl-bar-row">
                <span>${r.product}</span>
                <div class="sl-bar-track"><div class="sl-bar-fill" style="width:${pct}%"></div></div>
                <span class="mono" style="text-align:right">${formatINR(rev)}</span>
              </div>
            `;
          })
          .join('');
      }

      // 5. Export CSV Preview
      if (slCsvPreview) {
        const csvLines = ['Product,Units,Price,Revenue'];
        visible.forEach((r) => {
          csvLines.push(`${r.product},${r.units},${r.price},${r.units * r.price}`);
        });
        csvLines.push(`Total,,,${total}`);
        slCsvPreview.textContent = csvLines.join('\n');
      }
    }

    function runLocalCommand(rawCmd) {
      const cmd = (rawCmd || '').trim().toLowerCase();
      if (!cmd) return;
      const visible = getVisibleRows();
      const { total, avg, topRow } = getMetrics(visible);

      if (cmd.includes('reset')) {
        pushHistory();
        rows = INITIAL_SALES_DATA.map((r) => ({ ...r }));
        filterMinRevenue = 0;
        renderAll();
        if (slCmdOutput) slCmdOutput.textContent = 'Dataset reset to initial 4 electronics products (₹19,300).';
        return;
      }

      if (cmd.includes('sort')) {
        pushHistory();
        rows = [...rows].sort((a, b) => b.units * b.price - a.units * a.price);
        renderAll();
        if (slCmdOutput) {
          slCmdOutput.textContent = 'Sorted products by revenue (highest → lowest):\n' +
            getVisibleRows().map((r, i) => `${i + 1}. ${r.product}: ${formatINR(r.units * r.price)}`).join('\n');
        }
        return;
      }

      if (cmd.includes('filter') || cmd.includes('5000') || cmd.includes('5,000')) {
        filterMinRevenue = 5000;
        renderAll();
        const filtered = getVisibleRows();
        if (slCmdOutput) {
          slCmdOutput.textContent = `Filtered products above ₹5,000 (${filtered.length} found):\n` +
            (filtered.length
              ? filtered.map((r) => `• ${r.product} — ${formatINR(r.units * r.price)}`).join('\n')
              : 'No products exceed ₹5,000.');
        }
        return;
      }

      if (cmd.includes('chart') || cmd.includes('bar')) {
        switchWsTab('analytics');
        if (slCmdOutput) slCmdOutput.textContent = 'Generated live revenue bar chart in Analytics tab.';
        return;
      }

      if (cmd.includes('average') || cmd.includes('avg')) {
        if (slCmdOutput) slCmdOutput.textContent = `Average product revenue: ${formatINR(avg)} across ${visible.length} products.`;
        return;
      }

      if (cmd.includes('highest') || cmd.includes('best')) {
        const ranked = [...visible].sort((a, b) => b.units * b.price - a.units * a.price);
        if (slCmdOutput) {
          slCmdOutput.textContent = ranked.length
            ? `Best-selling product: ${ranked[0].product} (${formatINR(ranked[0].units * ranked[0].price)})\nTotal Revenue: ${formatINR(total)}`
            : 'Dataset is empty.';
        }
        return;
      }

      if (cmd.includes('total')) {
        if (slCmdOutput) slCmdOutput.textContent = `Total Revenue: ${formatINR(total)} (${visible.length} products).`;
        return;
      }

      if (slCmdOutput) {
        slCmdOutput.textContent = `Sample interpreter summary:\n• Total Revenue: ${formatINR(total)}\n• Top Product: ${topRow ? `${topRow.product} (${formatINR(topRow.units * topRow.price)})` : '—'}`;
      }
    }

    function stopAutoDemo(enterSandbox = true) {
      autoDemoActive = false;
      if (demoTimer) clearInterval(demoTimer);
      if (typingTimer) clearInterval(typingTimer);
      demoTimer = null;
      typingTimer = null;
      if (slToggleDemoBtn) {
        slToggleDemoBtn.textContent = enterSandbox ? 'SANDBOX LIVE • ↻ Auto' : 'AUTO DEMO';
      }
      if (enterSandbox) {
        setCaption('Interactive Sandbox Active', 'Edit cells, run formulas, test commands, or export CSV');
      }
    }

    function runDemoStep(step) {
      if (!autoDemoActive) return;
      if (step === 0) {
        rows = INITIAL_SALES_DATA.map((r) => ({ ...r }));
        filterMinRevenue = 0;
        highlightId = null;
        switchWsTab('spreadsheet');
        renderAll();
        setCaption('01 — Live Sales Spreadsheet', 'Editable electronics shop dataset • Total ₹19,300');
      } else if (step === 1) {
        const mouse = rows.find((r) => r.product === 'Mouse');
        if (mouse) {
          mouse.units = 20;
          highlightId = mouse.id;
        }
        switchWsTab('formulas');
        renderAll();
        setCaption('02 — Real-Time Formula Engine', 'Mouse units 8 → 20 • Revenue ₹10,000 • Total ₹25,300');
        runPipelineAnimation('sheetless', ['ingest', 'transform', 'output'], [95, 600, 830], 'Auto-demo: Mouse units updated to 20 → Total ₹25,300.');
      } else if (step === 2) {
        highlightId = null;
        rows = [...rows].sort((a, b) => b.units * b.price - a.units * a.price);
        switchWsTab('tools');
        renderAll();
        setCaption('03 — Instant Data Processing', 'Sorted highest to lowest revenue • Clean & structured');
      } else if (step === 3) {
        switchWsTab('analytics');
        renderAll();
        setCaption('04 — Business Intelligence', 'Dynamic revenue chart & top product ranking');
      } else if (step === 4) {
        switchWsTab('command');
        const samplePrompt = 'Show my best-selling products and total revenue.';
        if (slCmdInput) slCmdInput.value = '';
        let charPos = 0;
        if (typingTimer) clearInterval(typingTimer);
        typingTimer = setInterval(() => {
          if (!autoDemoActive || !slCmdInput) {
            clearInterval(typingTimer);
            return;
          }
          charPos++;
          slCmdInput.value = samplePrompt.slice(0, charPos);
          if (charPos >= samplePrompt.length) {
            clearInterval(typingTimer);
            runLocalCommand(samplePrompt);
          }
        }, 36);
        setCaption('05 — Command Studio', 'Natural-language query executed on live dataset');
      } else if (step === 5) {
        switchWsTab('export');
        renderAll();
        setCaption('06 — One-Click CSV Export', 'Clean UTF-8 export ready • Looping smoothly');
      }
    }

    function startAutoDemo() {
      if (prefersReducedMotion) return;
      autoDemoActive = true;
      demoStep = 0;
      if (slToggleDemoBtn) slToggleDemoBtn.textContent = 'AUTO DEMO';
      runDemoStep(0);
      if (demoTimer) clearInterval(demoTimer);
      demoTimer = setInterval(() => {
        demoStep = (demoStep + 1) % 6;
        runDemoStep(demoStep);
      }, 3000);
    }

    // Initial render
    renderAll();
    syncHistoryButtons();

    // Pause auto-demo when off-screen, resume when visible
    const slVisObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && autoDemoActive && !demoTimer && !prefersReducedMotion) {
            startAutoDemo();
          } else if (!entry.isIntersecting && demoTimer) {
            clearInterval(demoTimer);
            demoTimer = null;
          }
        });
      },
      { threshold: 0.15 }
    );
    slVisObserver.observe(slCard);

    // Tab clicks
    slWsTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        stopAutoDemo(true);
        switchWsTab(tab.dataset.wsTab);
      });
    });

    // Try it yourself button
    if (slTryBtn) {
      slTryBtn.addEventListener('click', () => {
        stopAutoDemo(true);
        switchWsTab('spreadsheet');
        slCard.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
        const firstInput = slTbody.querySelector('input');
        if (firstInput) firstInput.focus();
      });
    }

    // Toggle Auto Demo / Sandbox pill
    if (slToggleDemoBtn) {
      slToggleDemoBtn.addEventListener('click', () => {
        if (autoDemoActive) stopAutoDemo(true);
        else startAutoDemo();
      });
    }

    // Inline cell editing
    slTbody.addEventListener('change', (e) => {
      const input = e.target.closest('.sl-cell-input');
      if (!input) return;
      stopAutoDemo(true);
      const id = Number(input.dataset.id);
      const field = input.dataset.field;
      const row = rows.find((r) => r.id === id);
      if (!row) return;

      pushHistory();
      if (field === 'product') {
        row.product = input.value.trim() || 'Untitled';
      } else {
        row[field] = Math.max(0, Number(input.value) || 0);
      }
      highlightId = id;
      renderAll();
      runPipelineAnimation('sheetless', ['ingest', 'transform', 'output'], [95, 600, 830], `Updated ${row.product} → Revenue ${formatINR(row.units * row.price)}.`);
    });

    // Delete row
    slTbody.addEventListener('click', (e) => {
      const btn = e.target.closest('.sl-del-btn');
      if (!btn) return;
      stopAutoDemo(true);
      const id = Number(btn.dataset.delId);
      pushHistory();
      rows = rows.filter((r) => r.id !== id);
      renderAll();
    });

    // Add Row, Undo, Redo, Reset
    if (slAddRowBtn) {
      slAddRowBtn.addEventListener('click', () => {
        stopAutoDemo(true);
        pushHistory();
        const id = nextId++;
        rows.push({ id, product: `Accessory ${id}`, units: 4, price: 750 });
        highlightId = id;
        renderAll();
      });
    }

    if (slUndoBtn) {
      slUndoBtn.addEventListener('click', () => {
        if (!undoStack.length) return;
        stopAutoDemo(true);
        redoStack.push(rows.map((r) => ({ ...r })));
        rows = undoStack.pop();
        syncHistoryButtons();
        renderAll();
      });
    }

    if (slRedoBtn) {
      slRedoBtn.addEventListener('click', () => {
        if (!redoStack.length) return;
        stopAutoDemo(true);
        undoStack.push(rows.map((r) => ({ ...r })));
        rows = redoStack.pop();
        syncHistoryButtons();
        renderAll();
      });
    }

    if (slResetBtn) {
      slResetBtn.addEventListener('click', () => {
        stopAutoDemo(true);
        pushHistory();
        rows = INITIAL_SALES_DATA.map((r) => ({ ...r }));
        filterMinRevenue = 0;
        highlightId = null;
        renderAll();
        runPipelineAnimation('sheetless', ['ingest', 'output'], [95, 830], 'Reset sales workspace to initial 4 products.');
      });
    }

    // Data Tools buttons
    document.getElementById('sl-sort-desc-btn')?.addEventListener('click', () => {
      stopAutoDemo(true);
      pushHistory();
      rows = [...rows].sort((a, b) => b.units * b.price - a.units * a.price);
      renderAll();
    });
    document.getElementById('sl-sort-asc-btn')?.addEventListener('click', () => {
      stopAutoDemo(true);
      pushHistory();
      rows = [...rows].sort((a, b) => a.units * a.price - b.units * b.price);
      renderAll();
    });
    document.getElementById('sl-filter-5k-btn')?.addEventListener('click', () => {
      stopAutoDemo(true);
      filterMinRevenue = 5000;
      renderAll();
    });
    document.getElementById('sl-clear-filter-btn')?.addEventListener('click', () => {
      stopAutoDemo(true);
      filterMinRevenue = 0;
      renderAll();
    });
    document.getElementById('sl-clean-text-btn')?.addEventListener('click', () => {
      stopAutoDemo(true);
      pushHistory();
      rows = rows.map((r) => ({
        ...r,
        product: r.product.trim().replace(/\s+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
      }));
      renderAll();
    });

    // Command Studio form & chips
    if (slCmdForm) {
      slCmdForm.addEventListener('submit', (e) => {
        e.preventDefault();
        stopAutoDemo(true);
        runLocalCommand(slCmdInput?.value || '');
      });
    }
    document.querySelectorAll('.sl-cmd-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        stopAutoDemo(true);
        if (slCmdInput) slCmdInput.value = chip.dataset.cmd || '';
        runLocalCommand(chip.dataset.cmd || '');
      });
    });

    // Download CSV
    if (slDownloadCsvBtn) {
      slDownloadCsvBtn.addEventListener('click', () => {
        stopAutoDemo(true);
        const csv = slCsvPreview?.textContent || '';
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'sheetless-sales-workspace.csv';
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      });
    }
  }

  // Live app modal and external links
  const openLiveAppBtn = document.getElementById('open-live-app-btn');
  const modal = document.getElementById('live-app-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalIframe = document.getElementById('live-app-iframe');
  const modalExternalLink = document.getElementById('modal-external-link');

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    if (modalIframe) modalIframe.removeAttribute('src');
    document.body.style.overflow = '';
    openLiveAppBtn?.focus();
  }

  if (openLiveAppBtn && modal) {
    openLiveAppBtn.addEventListener('click', () => {
      const url = openLiveAppBtn.dataset.url;
      if (modalIframe && url) modalIframe.src = url;
      if (modalExternalLink && url) modalExternalLink.href = url;
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      if (modalCloseBtn) modalCloseBtn.focus();
    });

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) closeModal();
    });
  }

  /* ------------------------------------------------------------------------
     7. PROJECTS ISOMETRIC VOXEL MOSAIC BACKGROUND (SH-ISO-TERRAIN STYLE)
     ------------------------------------------------------------------------ */
  const projectsSection = document.getElementById('projects');
  const isoCanvas = document.getElementById('projects-iso-canvas');

  if (projectsSection && isoCanvas) {
    const ctx = isoCanvas.getContext('2d');
    if (ctx) {
      let width = 0;
      let height = 0;
      let dpr = 1;
      let rafId = null;
      let isVisible = false;
      let startTime = performance.now();
      const pointer = { x: -9999, y: -9999, active: false };

      const DARK_PALETTE = [
        { top: '#1c2b36', left: '#121d26', right: '#16232d', stroke: 'rgba(245, 180, 73, 0.08)' }, // Deep water
        { top: '#243a47', left: '#182832', right: '#1e303c', stroke: 'rgba(245, 180, 73, 0.10)' }, // Shallow water
        { top: '#594936', left: '#3d3124', right: '#4a3c2c', stroke: 'rgba(245, 180, 73, 0.12)' }, // Sand
        { top: '#2e4539', left: '#1e2e26', right: '#25392f', stroke: 'rgba(245, 180, 73, 0.13)' }, // Grass
        { top: '#3d5a49', left: '#293e32', right: '#324b3d', stroke: 'rgba(245, 180, 73, 0.16)' }, // Highland
        { top: '#c48a33', left: '#8a5e1f', right: '#a67328', stroke: 'rgba(255, 224, 166, 0.24)' }, // Amber ridge
        { top: '#f5b449', left: '#b57e24', right: '#d49732', stroke: 'rgba(255, 240, 210, 0.34)' }  // Snow/accent peak
      ];

      const LIGHT_PALETTE = [
        { top: '#d6d2f5', left: '#b8b1e6', right: '#c7c1ee', stroke: 'rgba(88, 52, 188, 0.10)' }, // Deep water
        { top: '#e1dcf8', left: '#c5bee9', right: '#d3ccf1', stroke: 'rgba(88, 52, 188, 0.11)' }, // Shallow water
        { top: '#ece5f9', left: '#d0c6e8', right: '#ded5f0', stroke: 'rgba(88, 52, 188, 0.13)' }, // Sand
        { top: '#c6bded', left: '#a397d9', right: '#b4a9e3', stroke: 'rgba(88, 52, 188, 0.15)' }, // Meadow
        { top: '#ae9fe3', left: '#8b79cc', right: '#9b8ad7', stroke: 'rgba(88, 52, 188, 0.18)' }, // Highland
        { top: '#8369d4', left: '#6449b8', right: '#7357c7', stroke: 'rgba(255, 255, 255, 0.28)' }, // Violet ridge
        { top: '#5834bc', left: '#3e2094', right: '#4a29a8', stroke: 'rgba(255, 255, 255, 0.36)' }  // Peak
      ];

      function getPalette() {
        return document.documentElement.getAttribute('data-theme') === 'light'
          ? LIGHT_PALETTE
          : DARK_PALETTE;
      }

      // Smooth deterministic 2D value noise for organic voxel terrain
      function hash2D(ix, iy) {
        const n = Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453123;
        return n - Math.floor(n);
      }

      function valueNoise(x, y) {
        const ix = Math.floor(x);
        const iy = Math.floor(y);
        const fx = x - ix;
        const fy = y - iy;
        const ux = fx * fx * (3 - 2 * fx);
        const uy = fy * fy * (3 - 2 * fy);

        const a = hash2D(ix, iy);
        const b = hash2D(ix + 1, iy);
        const c = hash2D(ix, iy + 1);
        const d = hash2D(ix + 1, iy + 1);

        return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
      }

      function fbm(x, y) {
        return (
          valueNoise(x, y) * 0.58 +
          valueNoise(x * 2.05 + 13.7, y * 2.05 - 7.3) * 0.29 +
          valueNoise(x * 4.1 - 5.2, y * 4.1 + 19.1) * 0.13
        );
      }

      function resizeCanvas() {
        const rect = projectsSection.getBoundingClientRect();
        width = Math.max(1, Math.floor(rect.width));
        height = Math.max(1, Math.floor(rect.height));
        dpr = 1;
        isoCanvas.width = width;
        isoCanvas.height = height;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
      }

      function drawVoxel(sx, sy, halfW, halfH, vHeight, colors, baseFloorY) {
        const topY = sy - vHeight;
        const bottomY = Math.max(sy + 14, baseFloorY);

        // Top diamond face
        ctx.beginPath();
        ctx.moveTo(sx, topY - halfH);
        ctx.lineTo(sx + halfW, topY);
        ctx.lineTo(sx, topY + halfH);
        ctx.lineTo(sx - halfW, topY);
        ctx.closePath();
        ctx.fillStyle = colors.top;
        ctx.fill();
        ctx.strokeStyle = colors.stroke;
        ctx.lineWidth = 0.85;
        ctx.stroke();

        // Left face
        ctx.beginPath();
        ctx.moveTo(sx - halfW, topY);
        ctx.lineTo(sx, topY + halfH);
        ctx.lineTo(sx, bottomY + halfH);
        ctx.lineTo(sx - halfW, bottomY);
        ctx.closePath();
        ctx.fillStyle = colors.left;
        ctx.fill();

        // Right face
        ctx.beginPath();
        ctx.moveTo(sx + halfW, topY);
        ctx.lineTo(sx, topY + halfH);
        ctx.lineTo(sx, bottomY + halfH);
        ctx.lineTo(sx + halfW, bottomY);
        ctx.closePath();
        ctx.fillStyle = colors.right;
        ctx.fill();
      }

      function renderTerrain(now) {
        if (!width || !height) return;
        const t = (now - startTime) * 0.00028;
        const palette = getPalette();

        ctx.clearRect(0, 0, width, height);

        const tileW = width < 640 ? 54 : 70;
        const halfW = tileW * 0.5;
        const halfH = tileW * 0.25;
        const originX = width * 0.5;
        const originY = 0;
        const maxVoxelH = 52;
        const stepSize = 8;

        // Compute isometric grid bounds that cover the viewport
        const corners = [
          [0, 0],
          [width, 0],
          [0, height + maxVoxelH],
          [width, height + maxVoxelH]
        ];
        let minGx = Infinity, maxGx = -Infinity;
        let minGy = Infinity, maxGy = -Infinity;
        for (const [cx, cy] of corners) {
          const dx = (cx - originX) / halfW;
          const dy = (cy - originY) / halfH;
          const gx = (dx + dy) * 0.5;
          const gy = (dy - dx) * 0.5;
          if (gx < minGx) minGx = gx;
          if (gx > maxGx) maxGx = gx;
          if (gy < minGy) minGy = gy;
          if (gy > maxGy) maxGy = gy;
        }

        minGx = Math.floor(minGx) - 2;
        maxGx = Math.ceil(maxGx) + 2;
        minGy = Math.floor(minGy) - 2;
        maxGy = Math.ceil(maxGy) + 2;

        for (let gy = minGy; gy <= maxGy; gy++) {
          for (let gx = minGx; gx <= maxGx; gx++) {
            const sx = originX + (gx - gy) * halfW;
            const sy = originY + (gx + gy) * halfH;

            if (sx < -tileW || sx > width + tileW || sy < -halfH || sy > height + maxVoxelH + halfH) {
              continue;
            }

            // Slowly morphing voxel terrain + subtle wave
            const n = fbm(gx * 0.16 + t * 0.65, gy * 0.16 - t * 0.45);
            const wave = Math.sin(gx * 0.24 + t * 1.8) * Math.cos(gy * 0.24 - t * 1.3) * 0.08;
            let elev = Math.max(0, Math.min(1, n + wave));

            // Subtle cursor ripple lift
            if (pointer.active) {
              const dist = Math.hypot(sx - pointer.x, sy - pointer.y);
              if (dist < 170) {
                const lift = (1 - dist / 170) * 0.26;
                elev = Math.min(1, elev + lift);
              }
            }

            // Quantize into crisp terraced voxel steps
            const level = Math.min(palette.length - 1, Math.floor(elev * palette.length));
            const vHeight = level * stepSize;
            drawVoxel(sx, sy, halfW, halfH, vHeight, palette[level], sy + stepSize);
          }
        }
      }

      let lastIsoFrame = 0;
      function animate(now) {
        if (!isVisible || prefersReducedMotion) {
          rafId = null;
          return;
        }
        if (now - lastIsoFrame >= 42) {
          lastIsoFrame = now;
          renderTerrain(now);
        }
        rafId = requestAnimationFrame(animate);
      }

      function startLoop() {
        if (prefersReducedMotion) {
          renderTerrain(performance.now());
          return;
        }
        if (!rafId && isVisible) {
          rafId = requestAnimationFrame(animate);
        }
      }

      function stopLoop() {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      }

      resizeCanvas();
      renderTerrain(performance.now());

      const resizeObserver = new ResizeObserver(() => {
        resizeCanvas();
        if (prefersReducedMotion || !isVisible) {
          renderTerrain(performance.now());
        }
      });
      resizeObserver.observe(projectsSection);

      const visObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isVisible = entry.isIntersecting;
            if (isVisible) startLoop();
            else stopLoop();
          });
        },
        { rootMargin: '120px 0px' }
      );
      visObserver.observe(projectsSection);

      // Re-render immediately when dark/light theme toggles
      const themeObserver = new MutationObserver(() => {
        renderTerrain(performance.now());
      });
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme']
      });

      // Subtle pointer interaction over the projects section
      projectsSection.addEventListener('pointermove', (e) => {
        const rect = projectsSection.getBoundingClientRect();
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
        pointer.active = true;
      }, { passive: true });

      projectsSection.addEventListener('pointerleave', () => {
        pointer.active = false;
      }, { passive: true });
    }
  }

  /* ------------------------------------------------------------------------
     8. REUSABLE CEDRO-INSPIRED PROJECT DEMO CARD
     ------------------------------------------------------------------------ */
  const EDUSYNC_CAPTIONS = [
    '01 — Teacher Dashboard',
    '02 — Attendance Management',
    '03 — Homework & Study Diary',
    '04 — Smart Substitution Management',
    '05 — Master Timetable'
  ];

  function initProjectDemoCard(cardEl, options = {}) {
    if (!cardEl || cardEl.dataset.demoInitialized === 'true') return;
    cardEl.dataset.demoInitialized = 'true';

    const frame = cardEl.querySelector('.project-demo-frame');
    const video = cardEl.querySelector('.project-demo-video');
    const captionTrack = cardEl.querySelector('.project-demo-caption-track');
    const statusText = cardEl.querySelector('.project-demo-status span:last-child');

    const accent = options.accent || cardEl.dataset.accent;
    if (accent) cardEl.style.setProperty('--demo-accent', accent);
    if (options.statusLabel && statusText) statusText.textContent = options.statusLabel;

    const intensity = Number(options.intensity ?? cardEl.dataset.intensity ?? 1);
    const captions = Array.isArray(options.captions) && options.captions.length
      ? options.captions
      : EDUSYNC_CAPTIONS;

    // 1. Dynamic Synchronized Feature Captions
    let currentCapIdx = 0;
    let activeSpan = captionTrack ? captionTrack.querySelector('.project-demo-caption-item') : null;

    function setCaption(nextIdx) {
      if (!captionTrack || nextIdx === currentCapIdx || nextIdx < 0 || nextIdx >= captions.length) return;
      currentCapIdx = nextIdx;
      const nextText = typeof captions[nextIdx] === 'string' ? captions[nextIdx] : captions[nextIdx].label;

      if (prefersReducedMotion) {
        if (activeSpan) activeSpan.textContent = nextText;
        return;
      }

      const prevSpan = activeSpan;
      const nextSpan = document.createElement('span');
      nextSpan.className = 'project-demo-caption-item mono';
      nextSpan.textContent = nextText;
      captionTrack.appendChild(nextSpan);

      requestAnimationFrame(() => {
        if (prevSpan) {
          prevSpan.classList.remove('is-active');
          prevSpan.classList.add('is-exiting');
          setTimeout(() => prevSpan.remove(), 340);
        }
        nextSpan.classList.add('is-active');
      });

      activeSpan = nextSpan;
    }

    if (video) {
      video.muted = true;
      video.loop = true;
      video.playsInline = true;

      video.addEventListener('timeupdate', () => {
        const dur = video.duration;
        if (!dur || !Number.isFinite(dur)) return;
        const progress = Math.min(0.9999, Math.max(0, video.currentTime / dur));
        const idx = Math.floor(progress * captions.length);
        setCaption(idx);
      });
    }

    // 2. Scroll Entrance + Viewport Auto-Play / Auto-Pause
    const demoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            cardEl.classList.add('is-in-view');
            if (video && video.paused) {
              video.play().catch(() => {});
            }
          } else {
            if (video && !video.paused) {
              video.pause();
            }
          }
        });
      },
      { threshold: 0.12 }
    );
    demoObserver.observe(cardEl);

    // 3. Cedro-Inspired Spring 3D Tilt & Cursor Spotlight (Desktop Pointer Only)
    const isTouchDevice = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    if (frame && !isTouchDevice && !prefersReducedMotion) {
      const maxTilt = 4 * intensity;
      const state = {
        rx: 0, ry: 0, tz: 0,
        vrx: 0, vry: 0, vtz: 0,
        targetRx: 0, targetRy: 0, targetTz: 0,
        rafId: null
      };

      const stiffness = 0.14;
      const damping = 0.76;

      function stepSpring() {
        state.vrx = (state.vrx + (state.targetRx - state.rx) * stiffness) * damping;
        state.vry = (state.vry + (state.targetRy - state.ry) * stiffness) * damping;
        state.vtz = (state.vtz + (state.targetTz - state.tz) * stiffness) * damping;

        state.rx += state.vrx;
        state.ry += state.vry;
        state.tz += state.vtz;

        frame.style.transform =
          `rotateX(${state.rx.toFixed(3)}deg) rotateY(${state.ry.toFixed(3)}deg) translate3d(0, ${state.tz.toFixed(2)}px, 0)`;

        const settled =
          Math.abs(state.rx - state.targetRx) < 0.01 &&
          Math.abs(state.ry - state.targetRy) < 0.01 &&
          Math.abs(state.tz - state.targetTz) < 0.05 &&
          Math.abs(state.vrx) < 0.01 &&
          Math.abs(state.vry) < 0.01;

        if (!settled) {
          state.rafId = requestAnimationFrame(stepSpring);
        } else {
          state.rafId = null;
          if (state.targetRx === 0 && state.targetRy === 0 && state.targetTz === 0) {
            frame.style.transform = '';
          }
        }
      }

      function ensureSpring() {
        if (!state.rafId) {
          state.rafId = requestAnimationFrame(stepSpring);
        }
      }

      cardEl.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'touch') return;
        const rect = frame.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = (e.clientX - rect.left) / rect.width;
        const ny = (e.clientY - rect.top) / rect.height;

        cardEl.classList.add('is-hovered');
        cardEl.style.setProperty('--mx', `${(nx * 100).toFixed(2)}%`);
        cardEl.style.setProperty('--my', `${(ny * 100).toFixed(2)}%`);

        state.targetRy = (nx - 0.5) * 2 * maxTilt;
        state.targetRx = (0.5 - ny) * 2 * maxTilt;
        state.targetTz = -4 * intensity;
        ensureSpring();
      }, { passive: true });

      cardEl.addEventListener('pointerleave', () => {
        cardEl.classList.remove('is-hovered');
        state.targetRx = 0;
        state.targetRy = 0;
        state.targetTz = 0;
        ensureSpring();
      }, { passive: true });
    }
  }

  window.ProjectDemoCard = { init: initProjectDemoCard };
  document.querySelectorAll('[data-project-demo-card]').forEach((el) => {
    initProjectDemoCard(el);
  });

  /* ------------------------------------------------------------------------
     9. HERO ARCHITECTURAL FLUTED GLASS WEBGL REFRACTION
     ------------------------------------------------------------------------ */
  const heroSection = document.getElementById('hero');
  const flutedBg = heroSection?.querySelector('.hero-fluted-bg');
  const flutedCanvas = document.getElementById('hero-fluted-canvas');

  if (heroSection && flutedBg && flutedCanvas) {
    const gl = flutedCanvas.getContext('webgl', {
      alpha: true,
      antialias: false,
      powerPreference: 'high-performance'
    });

    const isLightTheme = () => document.documentElement.getAttribute('data-theme') === 'light';

    if (!gl) {
      // Static image fallback if WebGL is unavailable
      flutedBg.classList.add('is-ready');
    } else {
      const VERT_SRC = `
        attribute vec2 a_pos;
        varying vec2 v_uv;
        void main() {
          v_uv = a_pos * 0.5 + 0.5;
          gl_Position = vec4(a_pos, 0.0, 1.0);
        }
      `;

      const FRAG_SRC = `
        precision highp float;
        varying vec2 v_uv;

        uniform sampler2D u_tex;
        uniform vec2 u_resolution;
        uniform vec2 u_imgSize;
        uniform vec2 u_mouse;
        uniform float u_hover;
        uniform float u_time;
        uniform float u_themeMix;
        uniform float u_scroll;
        uniform float u_ribCount;

        vec2 getCoverUv(vec2 uv, vec2 res, vec2 imgRes) {
          float resAspect = res.x / max(res.y, 1.0);
          float imgAspect = imgRes.x / max(imgRes.y, 1.0);
          vec2 scale = vec2(1.0);
          if (resAspect > imgAspect) {
            scale.y = imgAspect / resAspect;
          } else {
            scale.x = resAspect / imgAspect;
          }
          return (uv - 0.5) * scale + 0.5;
        }

        void main() {
          vec2 uv = v_uv;
          // 1. Subtle 3% max scroll parallax
          vec2 baseUv = getCoverUv(vec2(uv.x, 1.0 - uv.y), u_resolution, u_imgSize);
          baseUv.y = clamp(baseUv.y + (u_scroll - 0.5) * 0.03, 0.002, 0.998);

          // 2. Cursor distance & travelling optical ripple
          float aspect = u_resolution.x / max(u_resolution.y, 1.0);
          vec2 delta = vec2((uv.x - u_mouse.x) * aspect, uv.y - u_mouse.y);
          float dist = length(delta);
          float ripple = sin(dist * 18.0 - u_time * 3.0) * exp(-dist * 4.5) * u_hover;
          float lensProx = exp(-dist * 3.4) * u_hover;

          // 3. Architectural fluted glass ribs
          float ribCoord = uv.x * u_ribCount + ripple * 1.4 + delta.x * lensProx * 2.2;
          float ribPhase = fract(ribCoord);
          float ribCurve = sin(ribPhase * 6.2831853);
          float ribHighlight = pow(max(0.0, cos((ribPhase - 0.5) * 3.1415926)), 5.0);

          // Calm refraction slightly behind central hero typography
          float centerDist = length((uv - vec2(0.5, 0.48)) * vec2(1.0, 1.25));
          float textCalm = mix(0.45, 1.0, smoothstep(0.14, 0.55, centerDist));

          float refractStrength = (0.011 + 0.014 * lensProx) * textCalm;
          float dispX = ribCurve * refractStrength + delta.x * ripple * 0.012;
          float dispY = ripple * 0.008 * textCalm;

          vec2 sampleUv = clamp(baseUv + vec2(dispX, dispY), 0.002, 0.998);
          float dispersion = 0.0018 * (1.0 + lensProx * 1.5) * textCalm;

          float r = texture2D(u_tex, clamp(sampleUv + vec2(dispersion, 0.0), 0.002, 0.998)).r;
          float g = texture2D(u_tex, sampleUv).g;
          float b = texture2D(u_tex, clamp(sampleUv - vec2(dispersion, 0.0), 0.002, 0.998)).b;
          vec3 texCol = vec3(r, g, b);

          // 4. Dark Mode: Sophisticated Nighttime Forest
          float luma = dot(texCol, vec3(0.299, 0.587, 0.114));
          vec3 desaturated = mix(vec3(luma), texCol, 0.68);
          vec3 darkBase = mix(vec3(0.043, 0.059, 0.055), vec3(0.063, 0.118, 0.098), smoothstep(0.08, 0.65, luma));
          vec3 darkFoliage = mix(darkBase, desaturated * vec3(0.46, 0.58, 0.50), 0.72);
          // Preserve subtle warm amber moonlight/sunlight glints (#C69557)
          float amberMask = smoothstep(0.55, 0.92, texCol.r * 0.7 + texCol.g * 0.3);
          darkFoliage = mix(darkFoliage, vec3(0.776, 0.584, 0.341) * 0.78, amberMask * 0.42);
          // Delicate emerald rib reflection (#253E32)
          darkFoliage += vec3(0.145, 0.243, 0.196) * ribHighlight * (0.28 + 0.35 * lensProx);

          // 5. Light Mode: Golden Morning Forest
          vec3 lightSat = mix(vec3(luma), texCol, 0.88);
          vec3 lightForest = lightSat * vec3(1.06, 1.04, 0.96) + vec3(0.12, 0.11, 0.09);
          // Sage & sunlight gold atmospheric haze (#F7F5EF, #EDE9DF, #E6BF82)
          vec3 morningHaze = mix(vec3(0.929, 0.914, 0.875), vec3(0.902, 0.749, 0.510), amberMask * 0.55);
          lightForest = mix(lightForest, morningHaze, 0.36);
          // Pearl-white rib reflection (#F7F5EF)
          lightForest += vec3(0.969, 0.961, 0.937) * ribHighlight * (0.22 + 0.26 * lensProx);

          // 6. Smooth theme interpolation
          vec3 color = mix(darkFoliage, lightForest, u_themeMix);

          // Subtle edge vignette
          float vig = smoothstep(0.95, 0.28, length(uv - 0.5));
          color *= mix(mix(0.62, 1.0, vig), mix(0.88, 1.0, vig), u_themeMix);

          gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
        }
      `;

      function compileShader(type, src) {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
          gl.deleteShader(s);
          return null;
        }
        return s;
      }

      const vs = compileShader(gl.VERTEX_SHADER, VERT_SRC);
      const fs = compileShader(gl.FRAGMENT_SHADER, FRAG_SRC);
      const prog = gl.createProgram();
      if (vs && fs && prog) {
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.linkProgram(prog);
      }

      if (!vs || !fs || !prog || !gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        flutedBg.classList.add('is-ready');
      } else {
        gl.useProgram(prog);

        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
        const posLoc = gl.getAttribLocation(prog, 'a_pos');
        gl.enableVertexAttribArray(posLoc);
        gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

        const loc = {
          tex: gl.getUniformLocation(prog, 'u_tex'),
          res: gl.getUniformLocation(prog, 'u_resolution'),
          imgSize: gl.getUniformLocation(prog, 'u_imgSize'),
          mouse: gl.getUniformLocation(prog, 'u_mouse'),
          hover: gl.getUniformLocation(prog, 'u_hover'),
          time: gl.getUniformLocation(prog, 'u_time'),
          themeMix: gl.getUniformLocation(prog, 'u_themeMix'),
          scroll: gl.getUniformLocation(prog, 'u_scroll'),
          ribCount: gl.getUniformLocation(prog, 'u_ribCount')
        };

        const texture = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

        const imgSize = { w: 1600, h: 900 };
        let texReady = false;
        let isHeroVisible = true;
        let rafId = null;

        const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, hover: 0, targetHover: 0 };
        const themeState = {
          current: isLightTheme() ? 1 : 0,
          from: isLightTheme() ? 1 : 0,
          target: isLightTheme() ? 1 : 0,
          start: 0,
          duration: 1050
        };

        function resizeFluted() {
          const rect = heroSection.getBoundingClientRect();
          flutedCanvas.width = Math.max(1, Math.floor(rect.width));
          flutedCanvas.height = Math.max(1, Math.floor(rect.height));
          gl.viewport(0, 0, flutedCanvas.width, flutedCanvas.height);
        }

        function drawFrame(now) {
          if (!texReady) return;

          // Smooth 1050ms theme interpolation
          if (themeState.current !== themeState.target) {
            const elapsed = now - themeState.start;
            const p = Math.min(1, elapsed / themeState.duration);
            const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
            themeState.current = themeState.from + (themeState.target - themeState.from) * eased;
            if (p >= 1) themeState.current = themeState.target;
          }

          // Smooth cursor spring easing
          mouse.x += (mouse.tx - mouse.x) * 0.08;
          mouse.y += (mouse.ty - mouse.y) * 0.08;
          mouse.hover += (mouse.targetHover - mouse.hover) * 0.06;

          const rect = heroSection.getBoundingClientRect();
          const scrollNorm = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height)));
          const ribCount = flutedCanvas.width < 900 ? 22.0 : 38.0;

          gl.useProgram(prog);
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, texture);
          gl.uniform1i(loc.tex, 0);
          gl.uniform2f(loc.res, flutedCanvas.width, flutedCanvas.height);
          gl.uniform2f(loc.imgSize, imgSize.w, imgSize.h);
          gl.uniform2f(loc.mouse, mouse.x, mouse.y);
          gl.uniform1f(loc.hover, mouse.hover);
          gl.uniform1f(loc.time, now * 0.001);
          gl.uniform1f(loc.themeMix, themeState.current);
          gl.uniform1f(loc.scroll, scrollNorm);
          gl.uniform1f(loc.ribCount, ribCount);

          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        }

        function needsAnimation() {
          const themeActive = Math.abs(themeState.current - themeState.target) > 0.001;
          const mouseActive =
            mouse.targetHover > 0 ||
            mouse.hover > 0.004 ||
            Math.abs(mouse.tx - mouse.x) > 0.001 ||
            Math.abs(mouse.ty - mouse.y) > 0.001;
          return themeActive || mouseActive;
        }

        function ensureFlutedLoop() {
          if (texReady && isHeroVisible && !prefersReducedMotion && !rafId) {
            rafId = requestAnimationFrame(loop);
          }
        }

        function loop(now) {
          drawFrame(now);
          if (isHeroVisible && !prefersReducedMotion && needsAnimation()) {
            rafId = requestAnimationFrame(loop);
          } else {
            rafId = null;
          }
        }

        const forestImg = new Image();
        forestImg.onload = () => {
          imgSize.w = forestImg.naturalWidth || 1600;
          imgSize.h = forestImg.naturalHeight || 900;
          gl.bindTexture(gl.TEXTURE_2D, texture);
          try {
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, forestImg);
          } catch {
            flutedBg.classList.add('is-ready');
            return;
          }
          texReady = true;
          resizeFluted();
          flutedBg.classList.add('has-webgl', 'is-ready');
          drawFrame(performance.now());
        };
        forestImg.onerror = () => flutedBg.classList.add('is-ready');
        if (location.protocol === 'file:') {
          // Local WebGL textures need an origin-safe image source.
          const local = document.createElement('script');
          window.loadForest = src => {
            forestImg.src = src;
            delete window.loadForest;
          };
          local.src = new URL(location.pathname.includes('/dist/') ? 'assets/forest-local.js' : 'dist/assets/forest-local.js', document.baseURI).href;
          local.onerror = forestImg.onerror;
          document.head.append(local);
        } else {
          forestImg.src = 'assets/forest-bg.jpg';
        }

        window.addEventListener('resize', () => {
          resizeFluted();
          drawFrame(performance.now());
        });

        window.addEventListener('scroll', () => {
          if (isHeroVisible && texReady) {
            requestAnimationFrame(() => drawFrame(performance.now()));
          }
        }, { passive: true });

        const heroVisObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              isHeroVisible = entry.isIntersecting;
              if (isHeroVisible && needsAnimation()) {
                ensureFlutedLoop();
              } else if (!isHeroVisible && rafId) {
                cancelAnimationFrame(rafId);
                rafId = null;
              }
            });
          },
          { threshold: 0.02 }
        );
        heroVisObserver.observe(heroSection);

        const heroThemeObserver = new MutationObserver(() => {
          const nextTarget = isLightTheme() ? 1 : 0;
          if (nextTarget !== themeState.target) {
            themeState.from = themeState.current;
            themeState.target = nextTarget;
            themeState.start = performance.now();
            if (prefersReducedMotion) {
              themeState.current = nextTarget;
              drawFrame(performance.now());
            } else {
              ensureFlutedLoop();
            }
          }
        });
        heroThemeObserver.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ['data-theme']
        });

        if (!prefersReducedMotion) {
          heroSection.addEventListener('pointermove', (e) => {
            if (e.pointerType === 'touch') return;
            const rect = heroSection.getBoundingClientRect();
            mouse.tx = (e.clientX - rect.left) / Math.max(1, rect.width);
            mouse.ty = 1.0 - (e.clientY - rect.top) / Math.max(1, rect.height);
            mouse.targetHover = 1;
            ensureFlutedLoop();
          }, { passive: true });

          heroSection.addEventListener('pointerleave', () => {
            mouse.targetHover = 0;
            ensureFlutedLoop();
          }, { passive: true });
        }
      }
    }
  }

  /* ------------------------------------------------------------------------
     10. EDUCATION LOGO MICRO-INTERACTIONS
     ------------------------------------------------------------------------ */
  const eduLogos = document.querySelectorAll('[data-edu-logo]');
  if (eduLogos.length) {
    const logoObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    const isTouchLogo = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    eduLogos.forEach((wrap) => {
      logoObserver.observe(wrap);
      const img = wrap.querySelector('.edu-logo-img');
      if (!img || isTouchLogo || prefersReducedMotion) return;

      wrap.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'touch') return;
        const rect = wrap.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
        const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
        const rx = (-ny * 16).toFixed(2);
        const ry = (nx * 16).toFixed(2);
        img.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) scale(1.08)`;
      }, { passive: true });

      wrap.addEventListener('pointerleave', () => {
        img.style.transform = '';
      }, { passive: true });
    });
  }

});

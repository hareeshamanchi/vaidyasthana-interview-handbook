(function () {
  const D = window.HANDBOOK_DATA;
  const STORE_KEY = 'vaidyasthana_interview_handbook_v1';

  const loadState = () => {
    try {
      return JSON.parse(localStorage.getItem(STORE_KEY)) || { completed: {}, bookmarks: {}, notes: {}, mockAnswers: {}, dark: false };
    } catch {
      return { completed: {}, bookmarks: {}, notes: {}, mockAnswers: {}, dark: false };
    }
  };
  let state = loadState();
  const saveState = () => localStorage.setItem(STORE_KEY, JSON.stringify(state));

  if (state.dark) document.body.classList.add('dark');

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const SECTIONS = [
    { group: 'Overview', items: [
      { id: 'overview', label: 'Dashboard' },
      { id: 'intro', label: 'A · Project Intro' },
      { id: 'architecture', label: 'B · Architecture & Flows' },
    ]},
    { group: 'Codebase Deep Dive', items: [
      { id: 'files', label: 'C · File Explorer', count: D.files.length },
      { id: 'tech', label: 'D · Tech Stack', count: D.techStack.length },
      { id: 'roles', label: 'Roles & Multi-Tenancy', count: D.rolesMatrix.length },
      { id: 'database', label: 'G · Database & Models', count: D.models.length },
      { id: 'apis', label: 'API Reference', count: D.endpoints.length },
    ]},
    { group: 'Engineering Quality', items: [
      { id: 'security', label: 'Security Analysis' },
      { id: 'performance', label: 'Performance & Cloud/AI' },
    ]},
    { group: 'Interview Practice', items: [
      { id: 'questions', label: 'J · Technical Q&A', count: D.questions.length },
      { id: 'hr', label: 'K · HR & Project Defense', count: D.hrQuestions.length },
      { id: 'mock', label: 'Mock Interview Mode' },
      { id: 'quiz', label: 'Random Quiz' },
      { id: 'revision', label: 'L · Quick Revision' },
    ]},
  ];

  let activeSection = 'overview';
  let activeDiagram = 0;
  let selectedFile = D.files.find(f => f.relPath === 'src/middleware/authMiddleware.js') || D.files[0];
  let qFilters = { diff: 'All', cat: 'All', mode: 'all', search: '' };
  let revealAll = false;
  let openDirs = new Set(['backend:src/controllers', 'backend:src/models', 'backend:src/services', 'frontend:src/components', 'frontend:src/pages']);
  let mockIdx = 0;
  let mockRevealed = false;
  let quizList = [];
  let quizRevealed = {};

  const $nav = document.getElementById('sidebarNav');
  const $content = document.getElementById('content');
  const $sidebar = document.getElementById('sidebar');
  const $backdrop = document.getElementById('drawerBackdrop');

  function updateProgressUI() {
    const doneCount = Object.keys(state.completed).filter(k => state.completed[k]).length;
    const bmCount = Object.keys(state.bookmarks).filter(k => state.bookmarks[k]).length;
    const pct = Math.round((doneCount / D.questions.length) * 100);
    document.getElementById('sidebarPct').textContent = pct + '%';
    document.getElementById('sidebarProgressFill').style.width = pct + '%';
    document.getElementById('sidebarBookmarks').textContent = bmCount + ' bookmarked';
  }

  function renderSidebar() {
    $nav.innerHTML = SECTIONS.map(g => `
      <div class="nav-group-title">${esc(g.group)}</div>
      ${g.items.map(it => `
        <button type="button" class="nav-btn ${activeSection === it.id ? 'active' : ''}" data-sec="${it.id}">
          <span>${esc(it.label)}</span>
          ${it.count ? `<span class="nav-count">${it.count}</span>` : ''}
        </button>
      `).join('')}
    `).join('');
    $nav.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', () => go(btn.dataset.sec));
    });
    updateProgressUI();
  }

  function go(secId) {
    activeSection = secId;
    $sidebar.classList.remove('open');
    $backdrop.classList.remove('open');
    renderSidebar();
    renderContent();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function renderOverview() {
    const doneCount = Object.keys(state.completed).filter(k => state.completed[k]).length;
    const bmCount = Object.keys(state.bookmarks).filter(k => state.bookmarks[k]).length;
    const notesCount = Object.values(state.notes).filter(v => v && v.trim()).length;
    const mockCount = Object.keys(state.mockAnswers).filter(k => state.mockAnswers[k]?.trim()).length;
    const byDiff = ['Beginner', 'Intermediate', 'Advanced', 'Scenario-Based', 'Project-Specific'].map(d => {
      const list = D.questions.filter(q => q.difficulty === d);
      const done = list.filter(q => state.completed[q.id]).length;
      return { d, done, total: list.length, pct: Math.round((done / list.length) * 100) };
    });

    return `
      <div class="hero-banner">
        <span class="badge" style="background:rgba(45,212,191,.18);color:#99f6e4;border:1px solid rgba(45,212,191,.35);">Source-Code Verified • Offline Ready</span>
        <h1>Vaidyasthana — Technical Interview Handbook</h1>
        <p>Every file, endpoint, Mongoose model, security finding, workflow diagram, and 162 interview questions extracted directly from your real frontend and backend repositories. Progress saves locally in your browser.</p>
        <div class="hero-pills">
          <span class="hero-pill">${D.meta.backendFiles} Backend Files</span>
          <span class="hero-pill">${D.meta.frontendFiles} Frontend Files</span>
          <span class="hero-pill">${D.meta.modelCount} Mongoose Models</span>
          <span class="hero-pill">${D.meta.endpointCount} REST Endpoints</span>
          <span class="hero-pill">${D.meta.questionCount} Tech Questions</span>
          <span class="hero-pill">${D.meta.hrCount} HR Questions</span>
        </div>
      </div>

      <div class="grid grid-4" style="margin-bottom:18px;">
        <div class="card"><div class="kpi-val">${doneCount}/${D.questions.length}</div><div class="kpi-lbl">Questions Completed</div></div>
        <div class="card"><div class="kpi-val">${bmCount}</div><div class="kpi-lbl">Bookmarked Difficult Qs</div></div>
        <div class="card"><div class="kpi-val">${notesCount}</div><div class="kpi-lbl">Personal Notes Saved</div></div>
        <div class="card"><div class="kpi-val">${mockCount}</div><div class="kpi-lbl">Mock Interview Answers</div></div>
      </div>

      <div class="grid grid-2">
        <div class="card">
          <h3>Progress by Difficulty</h3>
          ${byDiff.map(b => `
            <div style="margin:10px 0;">
              <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:600;">
                <span>${b.d}</span><span>${b.done}/${b.total} (${b.pct}%)</span>
              </div>
              <div class="mini-progress-bar"><div class="mini-progress-fill" style="width:${b.pct}%"></div></div>
            </div>
          `).join('')}
        </div>
        <div class="card">
          <h3>Quick Jump</h3>
          <div class="grid grid-2" style="gap:8px;margin-top:8px;">
            <button class="btn btn-primary" data-jump="mock">Start Mock Interview</button>
            <button class="btn" data-jump="quiz">Take Random Quiz</button>
            <button class="btn" data-jump="files">Explore 272 Files</button>
            <button class="btn" data-jump="architecture">Interactive Diagrams</button>
            <button class="btn" data-jump="apis">Search 146 APIs</button>
            <button class="btn" data-jump="security">Security Findings</button>
          </div>
          <p style="font-size:12px;color:var(--muted);margin-top:12px;">Zero real passwords, tokens, or patient records are included in this handbook.</p>
        </div>
      </div>
    `;
  }

  function renderIntro() {
    return `
      <div class="section-head">
        <div class="section-eyebrow">Section A</div>
        <h1>Project Introduction & Elevator Pitches</h1>
        <p>Natural, accurate scripts grounded strictly in Vaidyasthana’s real repositories.</p>
      </div>
      <div class="grid grid-3" style="margin-bottom:16px;">
        <div class="card"><h3>30-Second Pitch</h3><p>Vaidyasthana is a full-stack multi-hospital healthcare SaaS platform connecting patients, doctors, and hospital teams. Built with React 19, Node/Express 5, MongoDB Atlas, and Azure AI, it enables isolated hospital onboarding, dynamic slot booking, AI-explained lab reports, and signed PDF prescriptions synced to medication reminders.</p></div>
        <div class="card"><h3>1-Minute Pitch</h3><p>Clinics struggle with scattered paper records, manual scheduling, and isolated software. Vaidyasthana uses a Pool multi-tenant model (hospitalId scoping + 10-role-key RBAC matrix) so separate hospitals share one cloud platform safely. Patients book slots filtered by doctor breaks/leaves, join Jitsi WebRTC video calls, upload reports to private Azure Blob Storage for Document Intelligence OCR + GPT-4 educational summaries, and get Web Push + spoken medication alarms.</p></div>
        <div class="card"><h3>3-Minute Outline</h3><p><strong>1. Problem:</strong> Fragmented records & no tenant isolation.<br><strong>2. Stack:</strong> React 19 → Express 5 → MongoDB + Azure + Socket.IO.<br><strong>3. Security:</strong> SHA-256 invites, tokenVersion revocation, audit redaction.<br><strong>4. Honest Gaps:</strong> Permissive dev CORS, fallback secrets, public Jitsi — clear roadmap to harden.</p></div>
      </div>
      <div class="card">
        <h3>Implementation Status (Honest Breakdown)</h3>
        <div class="table-wrap" style="margin-top:10px;">
          <table>
            <thead><tr><th>Capability</th><th>Status</th><th>Notes</th></tr></thead>
            <tbody>
              <tr><td>Auth, JWT, tokenVersion, Reset Password, 2FA (RFC 6238)</td><td><span class="badge badge-green">Implemented</span></td><td>Live DB check on every protected request.</td></tr>
              <tr><td>Multi-Hospital Onboarding, Invitations & Soft Deactivation</td><td><span class="badge badge-green">Implemented</span></td><td>SHA-256 single-use tokens; preserves history.</td></tr>
              <tr><td>Dynamic Appointments, Working Hours, Leave Tracking</td><td><span class="badge badge-green">Implemented</span></td><td>Partial unique index blocks duplicate active slots.</td></tr>
              <tr><td>Digital Prescriptions (PDFKit) + Reminder Sync</td><td><span class="badge badge-green">Implemented</span></td><td>Doctor sign-off required; no AI auto-prescribing.</td></tr>
              <tr><td>Azure Blob + Document Intelligence + Azure OpenAI</td><td><span class="badge badge-blue">Env-Dependent</span></td><td>Works when Azure env credentials are configured; safe fallback otherwise.</td></tr>
              <tr><td>SMS (Twilio) & WhatsApp Cloud API (Feature 4)</td><td><span class="badge badge-warn">Optional / Uncommitted</span></td><td>Uses native fetch(); stays skipped when unconfigured.</td></tr>
              <tr><td>Local Ollama Nutrition Engine</td><td><span class="badge badge-warn">Optional</span></td><td>Falls back to deterministic BMR/macro calculation.</td></tr>
              <tr><td>Video Consultations (meet.jit.si)</td><td><span class="badge badge-warn">Prototype Only</span></td><td>Public Jitsi lacks clinical compliance guarantees.</td></tr>
              <tr><td>Payments / Razorpay / Live Insurance Claims</td><td><span class="badge badge-danger">Not Implemented</span></td><td>Insurance module is policy-record CRUD only.</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderArchitecture() {
    const diag = D.diagrams[activeDiagram];
    return `
      <div class="section-head">
        <div class="section-eyebrow">Section B</div>
        <h1>Interactive Architecture & Workflows</h1>
        <p>Click any diagram tab and click any box inside the SVG diagram to inspect its exact role in Vaidyasthana.</p>
      </div>
      <div class="filters">
        ${D.diagrams.map((d, i) => `<button class="btn ${i === activeDiagram ? 'btn-primary' : ''}" data-diag="${i}">${esc(d.title)}</button>`).join('')}
      </div>
      <div class="diagram-box">
        <svg viewBox="0 0 850 320" width="100%" style="min-width:680px;display:block;">
          <defs>
            <marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#64748b"></path>
            </marker>
          </defs>
          ${diag.edges.map(([x1, y1, x2, y2]) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#64748b" stroke-width="2" marker-end="url(#arrow)" />`).join('')}
          ${diag.nodes.map((n, i) => `
            <g class="diagram-node" data-node="${i}">
              <rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="10" fill="${n.color}" />
              <text x="${n.x + n.w / 2}" y="${n.y + n.h / 2 - 5}" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">${esc(n.title)}</text>
              <text x="${n.x + n.w / 2}" y="${n.y + n.h / 2 + 13}" text-anchor="middle" fill="#cbd5e1" font-size="10.5">${esc(n.sub)}</text>
            </g>
          `).join('')}
        </svg>
        <div id="nodeInspector" class="node-inspector">Click any node above to inspect its exact implementation details.</div>
      </div>

      <h2 style="margin-top:24px;font-size:19px;">End-to-End Workflows</h2>
      <div class="grid grid-2">
        ${D.workflows.map(wf => `
          <div class="card">
            <div style="display:flex;justify-content:space-between;gap:8px;align-items:start;margin-bottom:8px;">
              <h3 style="margin:0;">${esc(wf.title)}</h3>
              <span class="badge ${wf.status.startsWith('Implemented (') ? 'badge-blue' : wf.status === 'Implemented' ? 'badge-green' : 'badge-warn'}">${esc(wf.status.split(' ')[0])}</span>
            </div>
            <ol style="margin:0;padding-left:18px;font-size:13px;color:var(--text-2);">
              ${wf.steps.map(s => `<li style="margin-bottom:5px;">${esc(s)}</li>`).join('')}
            </ol>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderFileExplorer() {
    const repoFilter = window._fileRepo || 'all';
    const fQuery = (window._fileQuery || '').toLowerCase();
    const filtered = D.files.filter(f => (repoFilter === 'all' || f.repo === repoFilter) && (
      f.relPath.toLowerCase().includes(fQuery) || f.purpose.toLowerCase().includes(fQuery) || f.role.toLowerCase().includes(fQuery)
    ));
    const groups = {};
    filtered.forEach(f => {
      const parts = f.relPath.split('/');
      const dir = parts.length > 1 ? parts.slice(0, -1).join('/') : '(root)';
      const key = `${f.repo}:${dir}`;
      if (!groups[key]) groups[key] = { repo: f.repo, dir, items: [] };
      groups[key].items.push(f);
    });

    const sf = selectedFile;
    return `
      <div class="section-head">
        <div class="section-eyebrow">Section C</div>
        <h1>Searchable File Explorer (${D.files.length} Files)</h1>
        <p>Every scanned file across both repositories (real <code>.env</code> secrets excluded).</p>
      </div>
      <div class="filters">
        <button class="btn ${repoFilter === 'all' ? 'btn-primary' : ''}" data-repo="all">All (${D.files.length})</button>
        <button class="btn ${repoFilter === 'backend' ? 'btn-primary' : ''}" data-repo="backend">Backend (${D.meta.backendFiles})</button>
        <button class="btn ${repoFilter === 'frontend' ? 'btn-primary' : ''}" data-repo="frontend">Frontend (${D.meta.frontendFiles})</button>
        <input id="fileFilterInput" class="small-input" style="min-width:220px;" type="search" placeholder="Filter by path or purpose..." value="${esc(window._fileQuery || '')}" />
      </div>
      <div class="explorer-split">
        <div class="card tree-panel">
          ${Object.entries(groups).sort().map(([key, g]) => {
            const expanded = fQuery ? true : openDirs.has(key);
            return `
              <button class="dir-header" data-dirkey="${esc(key)}">
                <span>${expanded ? '▾' : '▸'} [${g.repo === 'backend' ? 'BE' : 'FE'}] ${esc(g.dir)}</span>
                <span class="badge badge-blue">${g.items.length}</span>
              </button>
              ${expanded ? g.items.map(f => `
                <button class="file-row ${sf?.repo === f.repo && sf?.relPath === f.relPath ? 'selected' : ''}" data-file="${esc(f.repo + '|' + f.relPath)}">
                  <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(f.name)}</span>
                  <span style="font-size:10.5px;color:var(--muted);">${f.lines ? f.lines + 'L' : ''}</span>
                </button>
              `).join('') : ''}
            `;
          }).join('') || '<p style="padding:10px;color:var(--muted);">No matching files.</p>'}
        </div>
        <div class="card" id="fileDetailCard">
          ${sf ? `
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
              <span class="badge ${sf.repo === 'backend' ? 'badge-teal' : 'badge-blue'}">${sf.repo.toUpperCase()}</span>
              <span class="badge badge-green">${esc(sf.role)}</span>
              ${sf.lines ? `<span class="badge badge-blue">${sf.lines} lines</span>` : ''}
            </div>
            <h3 style="word-break:break-all;"><code>${esc(sf.relPath)}</code></h3>
            <h4>Purpose</h4><p>${esc(sf.purpose)}</p>
            <h4>How to Explain This File in an Interview</h4><p>${esc(sf.interview)}</p>
            ${sf.functions?.length ? `<h4>Functions / Components</h4><p>${sf.functions.map(x => `<code style="background:var(--surface-alt);padding:2px 6px;border-radius:4px;margin:2px;display:inline-block;">${esc(x)}</code>`).join(' ')}</p>` : ''}
            ${sf.exports?.length ? `<h4>Exports</h4><p>${sf.exports.map(x => `<code style="background:var(--blue-50);padding:2px 6px;border-radius:4px;margin:2px;display:inline-block;">${esc(x)}</code>`).join(' ')}</p>` : ''}
            ${sf.imports?.length ? `<h4>Imports / Dependencies</h4><p style="font-size:12.5px;">${sf.imports.map(x => `<code>${esc(x)}</code>`).join(', ')}</p>` : ''}
          ` : '<p>Select a file on the left to inspect its details.</p>'}
        </div>
      </div>
    `;
  }

  function renderTech() {
    const cat = window._techCat || 'All';
    const cats = ['All', ...new Set(D.techStack.map(t => t.cat))];
    const list = D.techStack.filter(t => cat === 'All' || t.cat === cat);
    return `
      <div class="section-head">
        <div class="section-eyebrow">Section D</div>
        <h1>Technologies & Libraries (Exact Versions)</h1>
        <p>Every dependency version below comes straight from <code>package.json</code>. Optional/unconfigured integrations are labeled honestly.</p>
      </div>
      <div class="filters">
        ${cats.map(c => `<button class="btn ${cat === c ? 'btn-primary' : ''}" data-techcat="${esc(c)}">${esc(c)}</button>`).join('')}
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Technology</th><th>Version</th><th>Status</th><th>Why Used</th><th>Where Used</th><th>Alternatives</th></tr></thead>
          <tbody>
            ${list.map(t => `
              <tr>
                <td><strong>${esc(t.name)}</strong><br><span style="font-size:11px;color:var(--muted);">${esc(t.cat)}</span></td>
                <td><code>${esc(t.ver)}</code></td>
                <td><span class="badge ${t.status === 'Implemented' ? 'badge-green' : t.status.includes('Optional') ? 'badge-warn' : 'badge-blue'}">${esc(t.status)}</span></td>
                <td>${esc(t.why)}</td>
                <td><code>${esc(t.where)}</code></td>
                <td>${esc(t.alt)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderRoles() {
    return `
      <div class="section-head">
        <div class="section-eyebrow">Roles & Multi-Tenancy</div>
        <h1>RBAC Permission Matrix & Tenant Isolation</h1>
        <p>Defined centrally in <code>src/config/permissions.js</code>. Users are scoped via server-verified <code>hospitalId</code> — client-supplied IDs are never trusted for authorization.</p>
      </div>
      <div class="table-wrap" style="margin-bottom:16px;">
        <table>
          <thead><tr><th>Role Key</th><th>Label</th><th>Scope</th><th>Dashboard</th><th>Can Do</th><th>Cannot Do</th></tr></thead>
          <tbody>
            ${D.rolesMatrix.map(r => `
              <tr>
                <td><code>${esc(r.role)}</code></td>
                <td><strong>${esc(r.label)}</strong></td>
                <td>${esc(r.scope)}</td>
                <td><code>${esc(r.dashboard)}</code></td>
                <td>${esc(r.can)}</td>
                <td>${esc(r.cannot)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      <div class="card">
        <h3>Safe User Lifecycle Rules (MongoDB)</h3>
        <p>• <strong>Deactivation over deletion:</strong> Set <code>status: "suspended" | "inactive"</code> and increment <code>tokenVersion</code> so active JWTs fail immediately with <code>401 SESSION_REVOKED</code> while preserving appointments, reports, and prescriptions.</p>
        <p>• <strong>Superadmin recovery:</strong> Use <code>node scripts/bootstrap_superadmin.js --inspect</code> (read-only) or pass <code>SUPERADMIN_EMAIL</code>/<code>SUPERADMIN_PASSWORD</code> via env vars — never hardcode passwords.</p>
      </div>
    `;
  }

  function renderDatabase() {
    return `
      <div class="section-head">
        <div class="section-eyebrow">Section G</div>
        <h1>Database Documentation (${D.models.length} Mongoose Models)</h1>
        <p>Click any model card to expand its exact schema fields, references, and indexes.</p>
      </div>
      <div class="grid grid-2">
        ${D.models.map(m => `
          <details class="card" ${m.modelName === 'User' || m.modelName === 'Hospital' ? 'open' : ''}>
            <summary style="cursor:pointer;display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:15px;">
              <span>${esc(m.modelName)} <code style="font-size:11px;color:var(--muted);">(${esc(m.collectionGuess)})</code></span>
              <span class="badge ${m.hasHospitalId ? 'badge-teal' : 'badge-blue'}">${m.hasHospitalId ? 'hospitalId' : 'Global/User'}</span>
            </summary>
            <div style="margin-top:10px;font-size:12.5px;color:var(--text-2);">
              <div><strong>File:</strong> <code>${esc(m.file)}</code></div>
              <div><strong>Refs:</strong> ${m.refs.length ? m.refs.join(', ') : 'None'}</div>
              ${m.indexes.length ? `<div><strong>Indexes:</strong> ${m.indexes.map(x => `<code>${esc(x)}</code>`).join(' • ')}</div>` : ''}
              <div class="table-wrap" style="margin-top:8px;">
                <table>
                  <thead><tr><th>Field</th><th>Type</th><th>Req</th><th>Uniq</th><th>Ref/Enum</th></tr></thead>
                  <tbody>
                    ${m.fields.map(f => `
                      <tr>
                        <td><code>${esc(f.name)}</code></td>
                        <td><code>${esc(f.type)}</code></td>
                        <td>${f.required ? 'Yes' : '—'}</td>
                        <td>${f.unique ? 'Yes' : '—'}</td>
                        <td style="font-size:11px;">${f.ref ? 'ref: ' + esc(f.ref) : f.enum ? esc(f.enum.slice(0, 5).join(', ')) + (f.enum.length > 5 ? '…' : '') : '—'}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </details>
        `).join('')}
      </div>
    `;
  }

  function renderAPIs() {
    const mod = window._apiMod || 'All';
    const meth = window._apiMethod || 'All';
    const aq = (window._apiQuery || '').toLowerCase();
    const mods = ['All', ...new Set(D.endpoints.map(e => e.file.replace('src/routes/', '').replace('Routes.js', '')))];
    const list = D.endpoints.filter(e => {
      const m = e.file.replace('src/routes/', '').replace('Routes.js', '');
      return (mod === 'All' || m === mod) && (meth === 'All' || e.method === meth) &&
        (e.fullPath.toLowerCase().includes(aq) || e.handlers.join(' ').toLowerCase().includes(aq));
    });
    return `
      <div class="section-head">
        <div class="section-eyebrow">API Reference</div>
        <h1>Extracted REST Endpoints (${D.endpoints.length})</h1>
        <p>Every route parsed directly from <code>src/routes/*.js</code> with exact middleware and controller handlers.</p>
      </div>
      <div class="filters">
        <select id="apiModSel" class="select">${mods.map(m => `<option ${mod === m ? 'selected' : ''}>${esc(m)}</option>`).join('')}</select>
        <select id="apiMethodSel" class="select">${['All', 'GET', 'POST', 'PUT', 'PATCH', 'DELETE'].map(m => `<option ${meth === m ? 'selected' : ''}>${m}</option>`).join('')}</select>
        <input id="apiSearchInput" class="small-input" style="min-width:220px;" type="search" placeholder="Search path or handler..." value="${esc(window._apiQuery || '')}" />
        <span class="badge badge-blue">${list.length} shown</span>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Method</th><th>Path</th><th>Middleware & Controller Handler</th><th>Route File</th></tr></thead>
          <tbody>
            ${list.map(e => `
              <tr>
                <td><span class="method m-${e.method}">${e.method}</span></td>
                <td><code>${esc(e.fullPath)}</code></td>
                <td><code style="font-size:11.5px;">${esc(e.handlers.join(', '))}</code></td>
                <td style="font-size:11.5px;color:var(--muted);"><code>${esc(e.file)}</code></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderSecurity() {
    return `
      <div class="section-head">
        <div class="section-eyebrow">Security Analysis</div>
        <h1>Implemented Controls & Honest Weaknesses</h1>
        <p>No HIPAA/GDPR compliance claims are made. Every item below links to its exact source file.</p>
      </div>
      <div class="grid grid-2">
        <div class="card">
          <h3>Implemented Security Controls</h3>
          <ul style="padding-left:18px;font-size:13.5px;color:var(--text-2);">
            <li><strong>bcrypt password hashing (cost 10)</strong> — <code>authController.js</code></li>
            <li><strong>JWT + live DB check</strong> (<code>status</code>, <code>role</code>, <code>tokenVersion</code>) — <code>authMiddleware.js</code></li>
            <li><strong>10-role-key RBAC Matrix</strong> (deny-by-default) — <code>src/config/permissions.js</code></li>
            <li><strong>Tenant isolation via server <code>hospitalId</code></strong> — <code>hospitalAdminController.js</code></li>
            <li><strong>SHA-256 single-use invite & reset tokens</strong> — <code>HospitalInvitation.js</code>, <code>User.js</code></li>
            <li><strong>Custom RFC 6238 TOTP 2FA + <code>timingSafeEqual</code></strong> — <code>twoFactorService.js</code></li>
            <li><strong>Salted SHA-256 Phone OTP + TTL index</strong> — <code>phoneOtpService.js</code></li>
            <li><strong>Appointment-linked vault auth</strong> — <code>clinicalAuthorizationService.js</code></li>
            <li><strong>Private Azure Blob + signed SAS URLs</strong> — <code>uploadController.js</code></li>
            <li><strong>AuditLog recursive redaction</strong> — <code>auditService.js</code></li>
            <li><strong>AES-GCM encrypted Gmail refresh token</strong> — <code>EmailIntegration.js</code></li>
          </ul>
        </div>
        <div class="card">
          <h3>Known Gaps & Hardening Roadmap</h3>
          <ul style="padding-left:18px;font-size:13.5px;color:var(--text-2);">
            <li><span class="badge badge-danger">High</span> Permissive CORS fallback (<code>callback(null, true)</code>) — <code>src/app.js</code>, <code>socket.js</code></li>
            <li><span class="badge badge-danger">High</span> Hardcoded fallback JWT secret if env unset — <code>authMiddleware.js</code>, <code>authController.js</code>, <code>socket.js</code></li>
            <li><span class="badge badge-danger">High</span> Hardcoded fallback VAPID keys — <code>pushNotificationService.js</code> (rotate!)</li>
            <li><span class="badge badge-warn">Medium</span> <code>protect()</code> fails open on transient DB errors — <code>authMiddleware.js</code></li>
            <li><span class="badge badge-warn">Medium</span> In-memory rate limiters reset on restart — <code>authController.js</code>, <code>phoneOtpService.js</code></li>
            <li><span class="badge badge-warn">Medium</span> No Multer <code>fileFilter</code> / magic-byte check — <code>uploadRoutes.js</code></li>
            <li><span class="badge badge-warn">Medium</span> Raw <code>err.message</code> returned on 500s — <code>errorHandler.js</code></li>
            <li><span class="badge badge-warn">Medium</span> Public <code>meet.jit.si</code> video rooms — <code>VideoConsultation.js</code></li>
            <li><span class="badge badge-blue">Low</span> <code>socket.js</code> checks <code>"admin"</code> but not <code>"superadmin"</code> for <code>admins</code> room</li>
            <li><span class="badge badge-blue">Low</span> No <code>helmet()</code> headers; JWT in <code>localStorage</code></li>
          </ul>
        </div>
      </div>
    `;
  }

  function renderPerformance() {
    return `
      <div class="section-head">
        <div class="section-eyebrow">Performance & Cloud / AI</div>
        <h1>Measured Build Sizes, Latency Concepts & Cloud Fallbacks</h1>
        <p>No synthetic response times are claimed. End-to-end API latency has not been formally benchmarked yet.</p>
      </div>
      <div class="grid grid-3" style="margin-bottom:16px;">
        <div class="card"><div class="kpi-val">288.65 kB</div><div class="kpi-lbl">Frontend JS (gzipped, measured CRA build)</div></div>
        <div class="card"><div class="kpi-val">58.68 kB</div><div class="kpi-lbl">Frontend CSS (gzipped, measured CRA build)</div></div>
        <div class="card"><div class="kpi-val">4 Workers</div><div class="kpi-lbl">expiry 60s · med 30s · missed 60s · followUp 60s</div></div>
      </div>
      <div class="grid grid-2">
        <div class="card">
          <h3>Cloud & AI Service Fallback Matrix</h3>
          <p>• <strong>Azure Blob Storage:</strong> Private container + signed SAS URLs; checks <code>isAzureStorageConfigured()</code>.</p>
          <p>• <strong>Azure Document Intelligence:</strong> <code>prebuilt-layout</code> OCR, <code>updateIntervalInMs: 1000</code>.</p>
          <p>• <strong>Azure OpenAI:</strong> Temperature 0.1, JSON mode, educational disclaimer; safe fallback on error/unconfigured.</p>
          <p>• <strong>Ollama (Llama 3):</strong> 5s <code>/api/tags</code> check; falls back to deterministic BMR/macro calculator.</p>
          <p>• <strong>Email:</strong> Gmail OAuth HTTPS → Resend HTTPS → Nodemailer SMTP.</p>
          <p>• <strong>SMS / WhatsApp:</strong> Native <code>fetch()</code>; returns <code>status: "skipped"</code> if unconfigured.</p>
        </div>
        <div class="card">
          <h3>Scale Bottlenecks & Key Terms</h3>
          <p>• <strong>Response time</strong> (total end-to-end) vs <strong>Latency</strong> (delay before bytes start) vs <strong>Throughput</strong> (requests/sec) vs <strong>Concurrent users</strong>.</p>
          <p>• Bottlenecks: per-request DB lookup in <code>protect()</code>, 25 MB Multer RAM buffer, in-process <code>setInterval</code> workers across replicas, Render cold starts.</p>
          <p>• See <code>PERFORMANCE_ANALYSIS.md</code> for the optional read-only <code>/api/health</code> p50/p95 benchmark script.</p>
        </div>
      </div>
    `;
  }

  function renderQuestionCard(q, forceShow) {
    const isDone = !!state.completed[q.id];
    const isBm = !!state.bookmarks[q.id];
    const note = state.notes[q.id] || '';
    const open = forceShow || revealAll;
    const diffClass = q.difficulty === 'Beginner' ? 'badge-green' : q.difficulty === 'Intermediate' ? 'badge-blue' : q.difficulty === 'Advanced' ? 'badge-danger' : q.difficulty === 'Scenario-Based' ? 'badge-warn' : 'badge-teal';
    return `
      <article class="q-card ${isDone ? 'done' : ''} ${isBm ? 'bookmarked' : ''}" data-qid="${q.id}">
        <div class="q-meta">
          <span class="badge ${diffClass}">${esc(q.difficulty)}</span>
          <span class="badge badge-blue">${esc(q.category)}</span>
          <code style="font-size:11px;color:var(--muted);">${q.id}</code>
        </div>
        <h3 class="q-title">${esc(q.question)}</h3>
        <div class="q-actions">
          <button class="btn btn-sm btn-primary" data-toggle-ans="${q.id}">${open ? 'Hide Answer' : 'Show Answer'}</button>
          <button class="btn btn-sm ${isDone ? 'active-toggle' : ''}" data-toggle-done="${q.id}">${isDone ? '✓ Completed' : 'Mark Completed'}</button>
          <button class="btn btn-sm ${isBm ? 'active-toggle' : ''}" data-toggle-bm="${q.id}">${isBm ? '★ Bookmarked' : '☆ Bookmark'}</button>
        </div>
        <div class="q-answer" id="ans-${q.id}" ${open ? '' : 'hidden'}>
          <div class="ans-block"><strong>Simple Answer (Speak This First)</strong>${esc(q.simple)}</div>
          <div class="ans-block"><strong>Detailed Technical Answer</strong>${esc(q.detailed)}</div>
          <div class="ans-block"><strong>Vaidyasthana Example</strong>${esc(q.example)}<div style="margin-top:4px;font-size:12px;color:var(--muted);">Ref: <code>${esc(q.files)}</code></div></div>
          <div class="ans-block"><strong>Likely Follow-Up</strong>${esc(q.followUp)}</div>
          <div>
            <label style="font-size:11.5px;font-weight:700;color:var(--muted);">Personal Notes (stored locally in your browser)</label>
            <textarea class="note-box" data-note="${q.id}" placeholder="Write your own wording or reminders...">${esc(note)}</textarea>
          </div>
        </div>
      </article>
    `;
  }

  function renderQuestions() {
    const cats = ['All', ...new Set(D.questions.map(q => q.category))];
    const diffs = ['All', 'Beginner', 'Intermediate', 'Advanced', 'Scenario-Based', 'Project-Specific'];
    const list = D.questions.filter(q => {
      if (qFilters.diff !== 'All' && q.difficulty !== qFilters.diff) return false;
      if (qFilters.cat !== 'All' && q.category !== qFilters.cat) return false;
      if (qFilters.mode === 'bookmarked' && !state.bookmarks[q.id]) return false;
      if (qFilters.mode === 'incomplete' && state.completed[q.id]) return false;
      if (qFilters.search) {
        const s = qFilters.search.toLowerCase();
        if (!`${q.question} ${q.simple} ${q.detailed} ${q.files} ${q.category}`.toLowerCase().includes(s)) return false;
      }
      return true;
    });

    return `
      <div class="section-head">
        <div class="section-eyebrow">Section J</div>
        <h1>Technical Interview Questions (${D.questions.length})</h1>
        <p>Filter by difficulty, category, bookmarks, or completion. Use "Revision Mode" to reveal all answers at once.</p>
      </div>
      <div class="filters">
        <select id="qDiffSel" class="select">${diffs.map(d => `<option ${qFilters.diff === d ? 'selected' : ''}>${d}</option>`).join('')}</select>
        <select id="qCatSel" class="select">${cats.map(c => `<option ${qFilters.cat === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select>
        <select id="qModeSel" class="select">
          <option value="all" ${qFilters.mode === 'all' ? 'selected' : ''}>All Questions</option>
          <option value="incomplete" ${qFilters.mode === 'incomplete' ? 'selected' : ''}>Incomplete Only</option>
          <option value="bookmarked" ${qFilters.mode === 'bookmarked' ? 'selected' : ''}>Bookmarked Only</option>
        </select>
        <input id="qSearchInp" class="small-input" type="search" placeholder="Filter questions..." value="${esc(qFilters.search)}" />
        <button id="toggleRevealAll" class="btn ${revealAll ? 'active-toggle' : ''}">${revealAll ? 'Hide All' : 'Revision Mode (Show All)'}</button>
        <span class="badge badge-blue">${list.length} shown</span>
      </div>
      <div>${list.map(q => renderQuestionCard(q, false)).join('') || '<div class="card">No questions match those filters.</div>'}</div>
    `;
  }

  function renderHR() {
    return `
      <div class="section-head">
        <div class="section-eyebrow">Section K</div>
        <h1>HR & Project Defense (${D.hrQuestions.length} Questions)</h1>
        <p>Honest, natural first-person answers — zero inflated metrics or fake claims.</p>
      </div>
      <div class="grid grid-2">
        ${D.hrQuestions.map(h => `
          <details class="card" open>
            <summary style="cursor:pointer;font-weight:700;font-size:15px;">
              <span class="badge badge-teal" style="margin-right:6px;">${esc(h.category)}</span>${esc(h.question)}
            </summary>
            <p style="margin-top:10px;color:var(--text-2);line-height:1.6;">${esc(h.answer)}</p>
          </details>
        `).join('')}
      </div>
    `;
  }

  function evaluateMock(q, userText) {
    const low = userText.toLowerCase();
    const hits = q.keywords.filter(k => low.includes(k.toLowerCase()));
    const misses = q.keywords.filter(k => !low.includes(k.toLowerCase()));
    const score = q.keywords.length ? Math.round((hits.length / q.keywords.length) * 100) : 0;
    let feedback = 'Strong coverage of the expected technical concepts! Polish your opening with the 1-sentence simple answer.';
    if (score < 40) feedback = 'You covered fewer than half of the core keywords. Try structuring your answer: definition → why it matters → Vaidyasthana example.';
    else if (score < 75) feedback = 'Good direction! Add the missing concepts below to make your answer sharper and more senior.';
    return { hits, misses, score, feedback };
  }

  function renderMock() {
    const q = D.questions[mockIdx];
    const ans = state.mockAnswers[q.id] || '';
    const answeredCount = Object.keys(state.mockAnswers).filter(k => state.mockAnswers[k]?.trim()).length;
    const ev = mockRevealed ? evaluateMock(q, ans) : null;
    return `
      <div class="section-head">
        <div class="section-eyebrow">Interactive Simulator</div>
        <h1>Mock Interview Mode</h1>
        <p><strong>Transparency notice:</strong> Feedback uses <strong>transparent rule-based keyword/concept matching</strong> (not an AI model) stored purely in your browser’s <code>localStorage</code>.</p>
      </div>
      <div class="card">
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <div>
            <span class="badge badge-blue">${esc(q.difficulty)}</span>
            <span class="badge badge-teal">${esc(q.category)}</span>
            <span class="badge badge-green">Question ${mockIdx + 1} / ${D.questions.length}</span>
          </div>
          <span class="badge badge-warn">Answered: ${answeredCount} · Remaining: ${D.questions.length - answeredCount}</span>
        </div>
        <h2 style="margin:6px 0 12px;font-size:20px;">${esc(q.question)}</h2>
        <textarea id="mockAnsInput" class="mock-textarea" placeholder="Type your spoken interview answer here...">${esc(ans)}</textarea>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;">
          <button id="mockCheckBtn" class="btn btn-primary">Reveal Reference & Compare Concepts</button>
          <button id="mockPrevBtn" class="btn">← Previous</button>
          <button id="mockNextBtn" class="btn">Next →</button>
          <button id="mockRandBtn" class="btn">Random Question</button>
        </div>

        ${mockRevealed && ev ? `
          <div style="margin-top:18px;border-top:1px solid var(--border);padding-top:16px;display:grid;gap:12px;">
            <div class="ans-block">
              <strong>Rule-Based Concept Coverage: ${ev.score}%</strong>
              <p style="margin:4px 0 8px;">${esc(ev.feedback)}</p>
              <div>
                ${ev.hits.map(k => `<span class="kw-chip kw-hit">✓ ${esc(k)}</span>`).join('')}
                ${ev.misses.map(k => `<span class="kw-chip kw-miss">Missing: ${esc(k)}</span>`).join('')}
              </div>
            </div>
            <div class="ans-block"><strong>Suggested Spoken Opening (Simple Answer)</strong>${esc(q.simple)}</div>
            <div class="ans-block"><strong>Full Reference Answer</strong>${esc(q.detailed)}<br><br><em>Vaidyasthana Example:</em> ${esc(q.example)} (<code>${esc(q.files)}</code>)</div>
            <div class="ans-block"><strong>Expected Follow-Up Question</strong>${esc(q.followUp)}</div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderQuiz() {
    if (!quizList.length) {
      quizList = [...D.questions].sort(() => Math.random() - 0.5).slice(0, 5);
      quizRevealed = {};
    }
    return `
      <div class="section-head">
        <div class="section-eyebrow">Practice</div>
        <h1>Random Interview Quiz</h1>
        <p>Draw a fresh random set of questions to simulate rapid-fire viva or screening rounds.</p>
      </div>
      <div class="filters">
        <button class="btn btn-primary" data-quizn="5">New 5-Q Quiz</button>
        <button class="btn" data-quizn="10">New 10-Q Quiz</button>
        <button class="btn" data-quizn="15">New 15-Q Quiz</button>
      </div>
      ${quizList.map(q => renderQuestionCard(q, !!quizRevealed[q.id])).join('')}
    `;
  }

  function renderRevision() {
    return `
      <div class="section-head">
        <div class="section-eyebrow">Section L</div>
        <h1>Quick Revision, Glossary & Comparisons</h1>
        <p>Scan key definitions and classic interview comparisons in 60 seconds before walking into the room.</p>
      </div>
      <div class="card" style="margin-bottom:16px;">
        <h3>Classic Comparisons</h3>
        <div class="table-wrap" style="margin-top:10px;">
          <table>
            <thead><tr><th>Concept A</th><th>Concept B</th><th>Key Difference</th></tr></thead>
            <tbody>${D.techComparisons.map(c => `<tr><td><strong>${esc(c.a)}</strong></td><td><strong>${esc(c.b)}</strong></td><td>${esc(c.diff)}</td></tr>`).join('')}</tbody>
          </table>
        </div>
      </div>
      <div class="grid grid-3">
        ${D.glossary.map(g => `
          <div class="card">
            <span class="badge badge-teal" style="margin-bottom:6px;">${esc(g.cat)}</span>
            <h3 style="margin:0 0 6px;">${esc(g.term)}</h3>
            <p style="font-size:13px;">${esc(g.def)}</p>
          </div>
        `).join('')}
      </div>
    `;
  }

  function bindSectionEvents() {
    $content.querySelectorAll('[data-jump]').forEach(b => b.addEventListener('click', () => go(b.dataset.jump)));
    $content.querySelectorAll('[data-diag]').forEach(b => b.addEventListener('click', () => { activeDiagram = Number(b.dataset.diag); renderContent(); }));
    $content.querySelectorAll('[data-node]').forEach(el => el.addEventListener('click', () => {
      const n = D.diagrams[activeDiagram].nodes[Number(el.dataset.node)];
      document.getElementById('nodeInspector').innerHTML = `<strong>${esc(n.title)}</strong> (${esc(n.sub)})<br>${esc(n.detail)}`;
    }));
    $content.querySelectorAll('[data-repo]').forEach(b => b.addEventListener('click', () => { window._fileRepo = b.dataset.repo; renderContent(); }));
    const ff = document.getElementById('fileFilterInput');
    if (ff) ff.addEventListener('input', (e) => { window._fileQuery = e.target.value; renderContent(); const ni = document.getElementById('fileFilterInput'); ni?.focus(); ni?.setSelectionRange(ni.value.length, ni.value.length); });
    $content.querySelectorAll('[data-dirkey]').forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.dirkey;
      if (openDirs.has(k)) openDirs.delete(k); else openDirs.add(k);
      renderContent();
    }));
    $content.querySelectorAll('[data-file]').forEach(b => b.addEventListener('click', () => {
      const [repo, relPath] = b.dataset.file.split('|');
      selectedFile = D.files.find(f => f.repo === repo && f.relPath === relPath);
      renderContent();
    }));
    $content.querySelectorAll('[data-techcat]').forEach(b => b.addEventListener('click', () => { window._techCat = b.dataset.techcat; renderContent(); }));
    const am = document.getElementById('apiModSel');
    if (am) am.addEventListener('change', (e) => { window._apiMod = e.target.value; renderContent(); });
    const amet = document.getElementById('apiMethodSel');
    if (amet) amet.addEventListener('change', (e) => { window._apiMethod = e.target.value; renderContent(); });
    const as = document.getElementById('apiSearchInput');
    if (as) as.addEventListener('input', (e) => { window._apiQuery = e.target.value; renderContent(); const ni = document.getElementById('apiSearchInput'); ni?.focus(); ni?.setSelectionRange(ni.value.length, ni.value.length); });

    const qd = document.getElementById('qDiffSel');
    if (qd) qd.addEventListener('change', (e) => { qFilters.diff = e.target.value; renderContent(); });
    const qc = document.getElementById('qCatSel');
    if (qc) qc.addEventListener('change', (e) => { qFilters.cat = e.target.value; renderContent(); });
    const qm = document.getElementById('qModeSel');
    if (qm) qm.addEventListener('change', (e) => { qFilters.mode = e.target.value; renderContent(); });
    const qs = document.getElementById('qSearchInp');
    if (qs) qs.addEventListener('input', (e) => { qFilters.search = e.target.value; renderContent(); const ni = document.getElementById('qSearchInp'); ni?.focus(); ni?.setSelectionRange(ni.value.length, ni.value.length); });
    const tr = document.getElementById('toggleRevealAll');
    if (tr) tr.addEventListener('click', () => { revealAll = !revealAll; renderContent(); });

    $content.querySelectorAll('[data-toggle-ans]').forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.toggleAns;
      const el = document.getElementById('ans-' + id);
      if (!el) return;
      const nowHidden = !el.hidden;
      el.hidden = nowHidden;
      b.textContent = nowHidden ? 'Show Answer' : 'Hide Answer';
      if (activeSection === 'quiz') quizRevealed[id] = !nowHidden;
    }));
    $content.querySelectorAll('[data-toggle-done]').forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.toggleDone;
      state.completed[id] = !state.completed[id];
      saveState(); updateProgressUI(); renderContent();
    }));
    $content.querySelectorAll('[data-toggle-bm]').forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.toggleBm;
      state.bookmarks[id] = !state.bookmarks[id];
      saveState(); updateProgressUI(); renderContent();
    }));
    $content.querySelectorAll('[data-note]').forEach(t => t.addEventListener('input', (e) => {
      state.notes[t.dataset.note] = e.target.value;
      saveState();
    }));

    // Mock Interview
    const ma = document.getElementById('mockAnsInput');
    if (ma) ma.addEventListener('input', (e) => { state.mockAnswers[D.questions[mockIdx].id] = e.target.value; saveState(); });
    document.getElementById('mockCheckBtn')?.addEventListener('click', () => { mockRevealed = true; renderContent(); });
    document.getElementById('mockPrevBtn')?.addEventListener('click', () => { mockIdx = (mockIdx - 1 + D.questions.length) % D.questions.length; mockRevealed = false; renderContent(); });
    document.getElementById('mockNextBtn')?.addEventListener('click', () => { mockIdx = (mockIdx + 1) % D.questions.length; mockRevealed = false; renderContent(); });
    document.getElementById('mockRandBtn')?.addEventListener('click', () => { mockIdx = Math.floor(Math.random() * D.questions.length); mockRevealed = false; renderContent(); });

    // Quiz
    $content.querySelectorAll('[data-quizn]').forEach(b => b.addEventListener('click', () => {
      const n = Number(b.dataset.quizn);
      quizList = [...D.questions].sort(() => Math.random() - 0.5).slice(0, n);
      quizRevealed = {};
      renderContent();
    }));
  }

  function renderContent() {
    const map = {
      overview: renderOverview,
      intro: renderIntro,
      architecture: renderArchitecture,
      files: renderFileExplorer,
      tech: renderTech,
      roles: renderRoles,
      database: renderDatabase,
      apis: renderAPIs,
      security: renderSecurity,
      performance: renderPerformance,
      questions: renderQuestions,
      hr: renderHR,
      mock: renderMock,
      quiz: renderQuiz,
      revision: renderRevision,
    };
    $content.innerHTML = (map[activeSection] || renderOverview)();
    bindSectionEvents();
  }

  // Global search
  const $search = document.getElementById('globalSearch');
  const $results = document.getElementById('searchResults');
  $search.addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    if (q.length < 2) { $results.hidden = true; return; }
    const hits = [];
    D.questions.filter(x => (x.question + ' ' + x.simple).toLowerCase().includes(q)).slice(0, 6).forEach(x => hits.push({ label: x.question, sub: `Q · ${x.difficulty} · ${x.category}`, act: () => { qFilters = { diff: 'All', cat: 'All', mode: 'all', search: x.id }; go('questions'); } }));
    D.files.filter(x => x.relPath.toLowerCase().includes(q)).slice(0, 5).forEach(x => hits.push({ label: x.relPath, sub: `File · ${x.repo} · ${x.role}`, act: () => { selectedFile = x; window._fileRepo = 'all'; window._fileQuery = x.name; go('files'); } }));
    D.endpoints.filter(x => x.fullPath.toLowerCase().includes(q)).slice(0, 5).forEach(x => hits.push({ label: `${x.method} ${x.fullPath}`, sub: `API · ${x.file}`, act: () => { window._apiQuery = x.fullPath; go('apis'); } }));
    D.models.filter(x => x.modelName.toLowerCase().includes(q)).slice(0, 4).forEach(x => hits.push({ label: x.modelName, sub: `Model · ${x.file}`, act: () => go('database') }));
    D.glossary.filter(x => (x.term + ' ' + x.def).toLowerCase().includes(q)).slice(0, 4).forEach(x => hits.push({ label: x.term, sub: `Glossary · ${x.cat}`, act: () => go('revision') }));

    $results.innerHTML = hits.length
      ? hits.map((h, i) => `<button class="sr-item" data-sri="${i}"><div>${esc(h.label)}</div><div class="sr-sub">${esc(h.sub)}</div></button>`).join('')
      : `<div style="padding:10px;color:var(--muted);font-size:13px;">No matches found.</div>`;
    $results.hidden = false;
    $results.querySelectorAll('[data-sri]').forEach(btn => btn.addEventListener('click', () => {
      $results.hidden = true; $search.value = ''; hits[Number(btn.dataset.sri)].act();
    }));
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.search-wrap')) $results.hidden = true; });

  // Chrome actions
  document.getElementById('menuToggle').addEventListener('click', () => { $sidebar.classList.toggle('open'); $backdrop.classList.toggle('open'); });
  $backdrop.addEventListener('click', () => { $sidebar.classList.remove('open'); $backdrop.classList.remove('open'); });
  const themeBtn = document.getElementById('themeToggle');
  themeBtn.textContent = state.dark ? 'Light mode' : 'Dark mode';
  themeBtn.addEventListener('click', () => {
    state.dark = !state.dark;
    document.body.classList.toggle('dark', state.dark);
    themeBtn.textContent = state.dark ? 'Light mode' : 'Dark mode';
    saveState();
  });
  document.getElementById('printBtn').addEventListener('click', () => window.print());
  document.getElementById('resetProgressBtn').addEventListener('click', () => {
    if (confirm('Reset all completed questions, bookmarks, notes, and mock answers?')) {
      state = { completed: {}, bookmarks: {}, notes: {}, mockAnswers: {}, dark: state.dark };
      saveState(); renderSidebar(); renderContent();
    }
  });

  renderSidebar();
  renderContent();
})();

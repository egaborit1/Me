(function splash() {
  const splash = document.getElementById('splash');
  if (!splash) return;

  document.documentElement.classList.add('splash-lock');
  document.body.classList.add('splash-lock');

  const fill = splash.querySelector('.bar-fill');
  const pct = splash.querySelector('.pct');

  const DURATION = 1600;
  const HOLD = 150;
  let start = null;

  function tick(ts) {
    if (!start) start = ts;
    const t = Math.min(1, (ts - start) / DURATION);
    fill.style.transform = `scaleX(${t})`;
    pct.textContent = `${Math.round(t * 100)}%`;
    if (t < 1) return requestAnimationFrame(tick);
    setTimeout(done, HOLD);
  }
  function done() {
    splash.classList.add('done');
    document.documentElement.classList.remove('splash-lock');
    document.body.classList.remove('splash-lock');
    setTimeout(() => splash.remove(), 450);
  }

  try {
    if (sessionStorage.getItem('egm_splash') === '1') { done(); return; }
    sessionStorage.setItem('egm_splash', '1');
  } catch { }

  requestAnimationFrame(tick);
})();

(() => {
  const items = document.querySelectorAll('.side-nav .nav-btn[data-target]');

  function activate(el) {
    document.querySelectorAll('.side-nav .nav-btn').forEach(b => b.classList.remove('active'));
    el.classList.add('active');
    const id = el.getAttribute('data-target');
    const sec = document.getElementById(id);
    if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  items.forEach(el => {
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0');
    if (!el.hasAttribute('role')) el.setAttribute('role', 'button');

    el.addEventListener('click', () => activate(el));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(el); }
    });
  });
})();


const clockEl = document.getElementById('clockTime');
function tick() {
  const d = new Date();
  clockEl.textContent = d.toLocaleTimeString([], { hour12: false });
}
setInterval(tick, 1000); tick();

const chatWindow = document.getElementById('chatWindow');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const quickBtn = document.getElementById('sendQuick');

function timeStamp() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}
function appendMsg(text, who = 'user') {
  const wrap = document.createElement('div');
  wrap.className = `msg ${who}`;

  const t = document.createElement('div');
  t.className = 'time';
  t.textContent = timeStamp();

  const p = document.createElement('p');
  p.textContent = text;

  wrap.appendChild(t);
  wrap.appendChild(p);
  chatWindow.appendChild(wrap);
  chatWindow.scrollTo({ top: chatWindow.scrollHeight, behavior: 'smooth' });
}

function waitForSplashThen(cb){
  const splash = document.getElementById('splash');
  if (!splash) { cb(); return; }

  if (splash.classList.contains('done')) {
    setTimeout(cb, 200);
    return;
  }

  const obs = new MutationObserver((muts)=>{
    for (const m of muts){
      if (m.type === 'attributes' && splash.classList.contains('done')) {
        setTimeout(()=>{ obs.disconnect(); cb(); }, 200);
        return;
      }
      if (m.type === 'childList'){
        if (!document.getElementById('splash')) {
          obs.disconnect(); cb(); return;
        }
      }
    }
  });
  obs.observe(document.documentElement, {childList:true, subtree:true});
  obs.observe(splash, {attributes:true});
}

function typeMsg(text, who = 'bot', speed = 45) {
  const wrap = document.createElement('div');
  wrap.className = `msg ${who}`;

  const t = document.createElement('div');
  t.className = 'time';
  t.textContent = typeof timeStamp === 'function'
    ? timeStamp()
    : new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});

  const p = document.createElement('p');

  wrap.appendChild(t);
  wrap.appendChild(p);
  chatWindow.appendChild(wrap);

  let i = 0;
  (function type() {
    if (i < text.length) {
      p.textContent += text.charAt(i++);
      chatWindow.scrollTo({ top: chatWindow.scrollHeight, behavior: 'smooth' });
      setTimeout(type, speed);
    }
  })();
}

(function greet() {
  const h = new Date().getHours();
  const part = (h < 12) ? 'Good morning' : (h < 18 ? 'Good afternoon' : 'Good evening');

  const intro  = `${part}. Welcome to my dashboard. `;
  const about  = `I am Eduardo, founder of KeyStrict. I specialize in Quantum and Cyber technologies and bring solutions from my experience working with Big Tech roles. `;
  const invite = `Feel free to ask me any keywords or specific experience you are looking for.`;

  const speed = 45;

  waitForSplashThen(() => {
    typeMsg(intro,  'bot', speed);

    const delay1 = intro.length * speed + 600;
    setTimeout(() => typeMsg(about,  'bot', speed), delay1);

    const delay2 = delay1 + about.length * speed + 800;
    setTimeout(() => typeMsg(invite, 'bot', speed), delay2);
  });
})();



const EdAI = (() => {
  const PROFILE = {
    name: "Eduardo Gaborit",
    currentTitle: "AI/ML Engineer • Researcher",
    location: "Chicago, IL",
    yearsExperience: 7,
    email: "you@domain.com",
    availability: "Open to full-time and select consulting",
    summary: "I design and ship ML-backed products (RAG, real-time inference, eval) with strong full-stack fundamentals.",
    skills: {
      python: [
        "RAG systems with vector DBs (FAISS/pgvector), tool-use chains",
        "FastAPI microservices with auth/metrics/observability",
        "Data pipelines (pandas/Polars, DuckDB), feature stores",
        "Eval harnesses, prompt tests, offline A/B",
        "GPU serving (Triton/Torch), ONNX/TF-Serving basics"
      ],
      cpp: [
        "Perf-critical modules, bindings, SIMD where sensible",
        "Low-latency services & messaging",
        "Interfacing with CV/robotics pipelines"
      ]
    },
    projects: [
      { name: "KeyStrict", role: "Lead", stack: "RAG, FastAPI, pgvector", outcome: "Compliance QA 95% hit@1" },
      { name: "Axis Four", role: "Engineer", stack: "C++/Python, CV", outcome: "Realtime telemetry" },
      { name: "Ed Command", role: "Owner", stack: "TS/Canvas/AI", outcome: "Interactive recruiter hub" }
    ],
    links: { linkedin: "https://linkedin.com/in/yourhandle", github: "https://github.com/yourhandle", resume: "/resume.pdf" }
  };

  const SYN = {
    title: ["title", "position", "role", "job", "what do you do"],
    experience: ["experience", "years", "background"],
    python: ["python", "py", "pytorch", "fastapi"],
    cpp: ["c++", "cpp", "c plus plus"],
    resume: ["resume", "cv"],
    projects: ["projects", "work", "portfolio", "cases", "case studies"],
    contact: ["email", "contact", "reach", "book", "meeting", "call"],
    availability: ["availability", "open", "hiring", "start"],
    education: ["education", "degree", "school"],
    location: ["location", "based", "where"]
  };
  const STOP = new Set(["the", "a", "an", "to", "for", "of", "and", "in", "on", "with", "do", "you", "your", "my", "is", "are", "me"]);
  const tok = s => s.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(w => w && !STOP.has(w));
  function expand(tokens) {
    const out = new Set(tokens);
    tokens.forEach(t => {
      for (const [canon, arr] of Object.entries(SYN)) {
        if (canon === t || arr.includes(t)) out.add(canon);
      }
    });
    return Array.from(out);
  }
  const sim = (a, b) => { const A = new Set(a), B = new Set(b); let i = 0; A.forEach(x => { if (B.has(x)) i++; }); const u = new Set([...A, ...B]).size; return u ? i / u : 0; };

  const INTENTS = [
    {
      name: "title", keywords: ["title", "role", "position"], examples: ["what's your current title", "what do you do", "your role"],
      handler: () => `Current title: ${PROFILE.currentTitle}. ${PROFILE.summary}`
    },
    {
      name: "experience", keywords: ["experience", "years", "background"], examples: ["how many years", "tell me your experience"],
      handler: () => `About ${PROFILE.yearsExperience}+ years building ML systems and full-stack products.`
    },
    {
      name: "python", keywords: ["python", "pytorch", "fastapi"], examples: ["show python work", "what python projects"],
      handler: () => `Python highlights:\n– ${PROFILE.skills.python.join("\n– ")}`
    },
    {
      name: "cpp", keywords: ["c++", "cpp"], examples: ["c++ work", "do you code in c++"],
      handler: () => `C/C++ highlights:\n– ${PROFILE.skills.cpp.join("\n– ")}`
    },
    {
      name: "projects", keywords: ["projects", "portfolio", "work", "case"], examples: ["what projects have you done", "show projects"],
      handler: () => `Recent projects:\n${PROFILE.projects.map(p => `• ${p.name} — ${p.stack} (${p.outcome})`).join("\n")}`
    },
    {
      name: "resume", keywords: ["resume", "cv"], examples: ["open resume", "can i get your resume"],
      handler: () => `You can open my resume here: ${PROFILE.links.resume}`
    },
    {
      name: "contact", keywords: ["email", "contact", "book", "meeting", "call"], examples: ["how do i contact you", "book a call"],
      handler: () => `Email: ${PROFILE.email}. Availability: ${PROFILE.availability}. LinkedIn: ${PROFILE.links.linkedin}`
    },
    {
      name: "availability", keywords: ["availability", "open", "hiring", "start"], examples: ["are you open to roles"],
      handler: () => PROFILE.availability
    },
    {
      name: "education", keywords: ["education", "degree", "school"], examples: ["what did you study"],
      handler: () => `B.S. in Computer Science`
    },
    {
      name: "location", keywords: ["location", "based", "where"], examples: ["where are you based"],
      handler: () => PROFILE.location
    }
  ];

  function handle(input) {
    const t = expand(tok(input));
    if (!t.length) return `You can ask for my title, experience, Python/C++ work, projects, resume, or contact info.`;
    let best = null;
    for (const intent of INTENTS) {
      const kw = intent.keywords || [];
      const keyScore = kw.length ? kw.reduce((acc, k) => acc + (t.includes(k) ? 1 : 0), 0) / kw.length : 0;
      const exScore = (intent.examples || []).reduce((m, ex) => Math.max(m, sim(t, expand(tok(ex)))), 0);
      const score = Math.max(keyScore, exScore);
      if (!best || score > best.score) best = { intent, score };
    }
    if (best && best.score >= 0.18) return best.intent.handler(input);
    if (t.includes("help")) return `You can ask for my title, experience, Python/C++ work, projects, resume, or contact info.`;
    return `I didn't fully catch that. Try “current title”, “show Python work”, “projects”, “resume”, or “contact”.`;
  }

  return { handle };
})();

function botReply(q) {
  const lc = q.toLowerCase();
  if (lc.includes('night ops')) { appendMsg('Night Ops engaged. (placeholder)', 'bot'); return; }
  const text = EdAI.handle(q);
  appendMsg(text, 'bot');
}

chatForm.addEventListener('submit', e => {
  e.preventDefault();
  const val = chatInput.value.trim();
  if (!val) return;
  appendMsg(val, 'user');
  chatInput.value = '';
  setTimeout(() => botReply(val), 250);
});

quickBtn.addEventListener('click', () => {
  appendMsg('Status report', 'user');
  setTimeout(() => appendMsg('All systems nominal.', 'bot'), 250);
});

document.querySelectorAll('.chip').forEach(c => {
  c.addEventListener('click', () => {
    chatInput.value = c.textContent;
    chatForm.dispatchEvent(new Event('submit'));
  });
});

document.querySelectorAll('.nav-btn[data-target]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const el = document.getElementById(btn.getAttribute('data-target'));
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

const retryArchive = document.getElementById('retryArchive');
if (retryArchive) {
  retryArchive.addEventListener('click', () => {
    const a = document.querySelector('#archive .error');
    if (a) a.textContent = 'Still failing (placeholder).';
  });
}

(function initProjectsRadar() {
  'use strict';

  const canvas = document.getElementById('radar');
  if (!canvas || !canvas.getContext) return;

  const ctx = canvas.getContext('2d');
  const base = document.createElement('canvas');
  let bctx = base.getContext('2d');

  const RING_COUNT = 8;
  const R_SCALE = 2;
  const BEAM_WIDTH = Math.PI / 8;
  const BEAM_SPEED = 0.0085;
  const RING_ALPHA = 0.12;
  const GRID_ALPHA = 0.08;
  const PADDING = 12;

  const BLIP_PULSE_SPEED = 2;
  const HALO_MIN_R = 5;
  const HALO_MAX_R = 9;
  const HALO_MIN_A = 0.18;
  const HALO_MAX_A = 0.45;
  const CORE_MIN_A = 0.70;
  const CORE_MAX_A = 1.00;

  const HIT_RADIUS = 20;

  const PROJECTS = [
    { title: "QKD RESEARCH", eta: "JAN 2026", x: 0.08, y: 0.30 },
    { title: "NASA JPL / CALTECH", eta: "MAY 2026", x: 0.26, y: 0.72 },
    { title: "AXIS FOUR", eta: "AUG 2027", x: 0.45, y: 0.33 },
    { title: "Q.U.I.N.N", eta: "FEB 2026", x: 0.62, y: 0.46 },
    { title: "SATELLITE NETWORKS", eta: "MAY 2028", x: 0.75, y: 0.23 }
  ];

  const container = document.getElementById('defense-network');
  const card = document.createElement('div');
  card.className = 'radar-card';
  card.style.display = 'none';
  container.appendChild(card);

  let W = 0, H = 0, center = { x: 0, y: 0 }, R = 0;
  const blips = [];
  let angle = Math.PI * 1.5;
  let openId = null;
  let DPR = 1;

  function resize() {
    const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
    DPR = dpr;
    const cw = canvas.clientWidth | 0, ch = canvas.clientHeight | 0;

    canvas.width = cw * dpr; canvas.height = ch * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    base.width = canvas.width; base.height = canvas.height;
    bctx = base.getContext('2d');

    W = canvas.width; H = canvas.height;

    center = { x: W / 2, y: H - Math.max(18 * dpr, H * 0.10) };

    const Rbase = Math.min(W / 2 - 16 * dpr, center.y - 14 * dpr);
    R = Rbase * R_SCALE;

    blips.length = 0;
    PROJECTS.forEach((p, i) => {
      blips.push({
        ...p,
        id: i,
        px: PADDING * dpr + p.x * (W - PADDING * 2 * dpr),
        py: PADDING * dpr + p.y * (H - PADDING * 2 * dpr),
        phase: Math.random() * Math.PI * 2
      });
    });

    drawBase();
    hideCard();
  }

  function drawBase() {
    bctx.clearRect(0, 0, W, H);

    const bg = bctx.createRadialGradient(center.x, center.y, R * 0.08, center.x, center.y, R * 1.4);
    bg.addColorStop(0, 'rgba(0,40,70,.18)');
    bg.addColorStop(1, 'rgba(0,20,40,0)');
    bctx.fillStyle = bg; bctx.fillRect(0, 0, W, H);

    bctx.strokeStyle = `rgba(255,255,255,${RING_ALPHA})`;
    bctx.lineWidth = 1;
    for (let i = 1; i <= RING_COUNT; i++) {
      const rr = R * (i / RING_COUNT);
      bctx.beginPath();
      bctx.arc(center.x, center.y, rr, Math.PI, Math.PI * 2, false);
      bctx.stroke();
    }

    bctx.fillStyle = `rgba(255,255,255,${GRID_ALPHA})`;
    const stepX = Math.max(80, W / 10);
    const stepY = Math.max(60, H / 6);
    for (let x = 0; x <= W; x += stepX) bctx.fillRect(Math.round(x), 0, 1, H);
    for (let y = 0; y <= H; y += stepY) bctx.fillRect(0, Math.round(y), W, 1);
  }

  function drawBeam(a) {
    const L = Math.hypot(W, H);
    const half = BEAM_WIDTH / 2;

    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const grad = ctx.createLinearGradient(
      center.x, center.y,
      center.x + Math.cos(a) * L, center.y + Math.sin(a) * L
    );
    grad.addColorStop(0.00, 'rgba(75,255,160,0.00)');
    grad.addColorStop(0.40, 'rgba(75,255,160,0.10)');
    grad.addColorStop(1.00, 'rgba(75,255,160,0.28)');
    ctx.fillStyle = grad;

    ctx.beginPath();
    ctx.moveTo(center.x, center.y);
    ctx.arc(center.x, center.y, L, a - half, a + half, false);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(120,255,190,0.6)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(center.x, center.y, L, a + half, a + half + 0.001);
    ctx.stroke();
    ctx.restore();
  }

  function drawBlips(time) {
    blips.forEach(p => {
      const s = (Math.sin(time * BLIP_PULSE_SPEED + p.phase) + 1) / 2;
      const haloR = HALO_MIN_R + (HALO_MAX_R - HALO_MIN_R) * s;
      const haloA = HALO_MIN_A + (HALO_MAX_A - HALO_MIN_A) * s;
      const coreA = CORE_MIN_A + (CORE_MAX_A - CORE_MAX_A) * s;

      ctx.save();
      ctx.globalAlpha = haloA;
      ctx.beginPath();
      ctx.fillStyle = 'rgba(150,255,200,1)';
      ctx.arc(p.px, p.py, haloR, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.globalAlpha = coreA;
      ctx.beginPath();
      ctx.fillStyle = '#9effc5';
      ctx.arc(p.px, p.py, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  let lastTS = 0, elapsed = 0;
  function frame(ts) {
    if (!lastTS) lastTS = ts;
    const dt = (ts - lastTS) / 1000;
    lastTS = ts;
    elapsed += dt;

    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(base, 0, 0);
    drawBlips(elapsed);
    drawBeam(angle);

    angle += BEAM_SPEED;
    if (angle > Math.PI * 2) angle -= Math.PI * 2;

    requestAnimationFrame(frame);
  }

  function cssToCanvas(e) {
    const rect = canvas.getBoundingClientRect();
    const cx = (e.clientX - rect.left) * (canvas.width / rect.width);
    const cy = (e.clientY - rect.top) * (canvas.height / rect.height);
    return { cx, cy };
  }

  canvas.addEventListener('mousemove', (e) => {
    const { cx, cy } = cssToCanvas(e);
    const hr = HIT_RADIUS * DPR;
    let hit = false;
    for (const p of blips) {
      const dx = cx - p.px, dy = cy - p.py;
      if (dx * dx + dy * dy <= hr * hr) { hit = true; break; }
    }
    canvas.style.cursor = hit ? 'pointer' : 'default';
  });

  canvas.addEventListener('click', (e) => {
    if (e.shiftKey) {
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width).toFixed(3);
      const ny = ((e.clientY - rect.top) / rect.height).toFixed(3);
      console.log('PROJECT x:', nx, ' y:', ny);
      return;
    }
    const { cx, cy } = cssToCanvas(e);
    const hr = HIT_RADIUS * DPR;
    let target = null;
    for (const p of blips) {
      const dx = cx - p.px, dy = cy - p.py;
      if (dx * dx + dy * dy <= hr * hr) { target = p; break; }
    }
    if (!target) { hideCard(); return; }
    if (openId === target.id) { hideCard(); return; }
    showCard(target);
  });

  function showCard(p) {
    card.innerHTML = `<div class="rc-title">${p.title}</div><div class="rc-meta">ETA <b>${p.eta}</b></div>`;
    card.style.display = 'block';

    const rect = canvas.getBoundingClientRect();
    const cRect = container.getBoundingClientRect();
    const xCss = (p.px / canvas.width) * rect.width + (rect.left - cRect.left);
    const yCss = (p.py / canvas.height) * rect.height + (rect.top - cRect.top);

    requestAnimationFrame(() => {
      const k = card.getBoundingClientRect();
      const pad = 8;
      const maxL = cRect.width - k.width - pad;
      const maxT = cRect.height - k.height - pad;
      const left = Math.max(pad, Math.min(xCss, maxL));
      const top = Math.max(pad, Math.min(yCss, maxT));
      card.style.left = `${left}px`;
      card.style.top = `${top}px`;
    });

    openId = p.id;
  }

  function hideCard() {
    card.style.display = 'none';
    openId = null;
  }

  resize();
  requestAnimationFrame(frame);
  window.addEventListener('resize', resize, { passive: true });
})();

(function initBadges() {
  const stage = document.getElementById('badgeStage');
  if (!stage) return;

  const BADGES = [
    'src/Resources/azure.png',
    'src/Resources/AWS.png',
    'src/Resources/cissp.png',
    'src/Resources/GCFA.png',
    'src/Resources/google.png',
    'src/Resources/GPEN.png',
    'src/Resources/GXPN.png',
    'src/Resources/network.png',
    'src/Resources/security.png',
    'src/Resources/ccna.png',
    'src/Resources/ccnp.png'
  ];

  const A = new Image(), B = new Image();
  A.draggable = B.draggable = false;
  stage.appendChild(A);
  stage.appendChild(B);

  let cur = 0, showingA = true, timer = null;
  const DUR = 3000;
  const FADE = 600;

  function setSrc(img, idx) {
    img.alt = `Badge ${idx + 1}`;
    img.src = BADGES[idx];
  }

  setSrc(A, 0);
  setSrc(B, 1 % BADGES.length);
  A.classList.add('show');

  function next() {
    const nextIdx = (cur + 1) % BADGES.length;
    const showImg = showingA ? B : A;
    const hideImg = showingA ? A : B;

    setSrc(showImg, nextIdx);


    showImg.offsetHeight;

    hideImg.classList.remove('show');
    showImg.classList.add('show');

    cur = nextIdx;
    showingA = !showingA;

    const afterNext = (cur + 1) % BADGES.length;
    const preloadTarget = showingA ? B : A;
    setTimeout(() => setSrc(preloadTarget, afterNext), FADE + 50);
  }

  function start() { timer = setInterval(next, DUR); }
  function stop() { clearInterval(timer); }

  stage.addEventListener('mouseenter', stop);
  stage.addEventListener('mouseleave', start);

  start();
})();

(function initImpactHeatmap() {
  const canvas = document.getElementById('impactCanvas');
  const tip = document.getElementById('impactTooltip');
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');


  const SIGNALS = [
    { label: 'Chicago • RAG/NASA JPL', x: 0.34, y: 0.36 },
    { label: 'Pasadena • Caltech/JPL', x: 0.17, y: 0.43 },
    { label: 'Toronto • Research Collab', x: 0.37, y: 0.33 },
    { label: 'London • Security Review', x: 0.48, y: 0.30 },
    { label: 'Zurich • Crypto Workshop', x: 0.52, y: 0.36 },
    { label: 'Tokyo • QKD Reading Group', x: 0.83, y: 0.39 },
    { label: 'Bengaluru • ML Systems', x: 0.73, y: 0.52 }
  ];

  let W = 0, H = 0, DPR = 1, t = 0;

  function resize() {
    DPR = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
    const cw = canvas.clientWidth | 0, ch = canvas.clientHeight | 0;
    canvas.width = cw * DPR; canvas.height = ch * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    W = canvas.width; H = canvas.height;
    drawBase();
  }

  function drawBase() {
    ctx.clearRect(0, 0, W, H);
    const g1 = ctx.createLinearGradient(0, 0, 0, H);
    g1.addColorStop(0, 'rgba(12,30,50,.30)');
    g1.addColorStop(1, 'rgba(8,18,30,.05)');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, W / DPR, H / DPR);

    ctx.fillStyle = 'rgba(122,243,255,.06)';
    const col = Math.max(70, (W / DPR) / 10);
    const row = Math.max(42, (H / DPR) / 6);
    for (let x = 0; x <= W / DPR; x += col) ctx.fillRect(Math.round(x), 0, 1, H / DPR);
    for (let y = 0; y <= H / DPR; y += row) ctx.fillRect(0, Math.round(y), W / DPR, 1);

    const vg = ctx.createRadialGradient(W / 2 / DPR, H / 2 / DPR, 10, W / 2 / DPR, H / 2 / DPR, Math.max(W, H) / DPR);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(0,0,0,.35)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W / DPR, H / DPR);
  }

  function drawSignals(time) {
    SIGNALS.forEach((p, i) => {
      const px = p.x * (W / DPR);
      const py = p.y * (H / DPR);

      const s = (Math.sin(time * 2 + i) * 0.5 + 0.5);
      const rCore = 3 + s * 1.5;
      const rHalo = 12 + s * 8;

      const rad = ctx.createRadialGradient(px, py, 0, px, py, rHalo);
      rad.addColorStop(0, 'rgba(88,255,202,.35)');
      rad.addColorStop(1, 'rgba(88,255,202,0)');
      ctx.fillStyle = rad;
      ctx.beginPath(); ctx.arc(px, py, rHalo, 0, Math.PI * 2); ctx.fill();

      ctx.beginPath();
      ctx.fillStyle = '#9effc5';
      ctx.arc(px, py, rCore, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(255,255,255,.85)';
      ctx.fillRect(px - 0.5, py - 0.5, 1, 1);
    });
  }

  function frame(ts) {
    t = ts / 1000;
    drawBase();
    drawSignals(t);
    requestAnimationFrame(frame);
  }

  function cssToCanvas(e) {
    const r = canvas.getBoundingClientRect();
    const cx = (e.clientX - r.left) * (canvas.width / r.width);
    const cy = (e.clientY - r.top) * (canvas.height / r.height);
    return { cx, cy, rect: r };
  }
  canvas.addEventListener('mousemove', (e) => {
    const { cx, cy, rect } = cssToCanvas(e);
    let hit = null;
    const hr = 14 * DPR;
    for (const p of SIGNALS) {
      const px = p.x * W; const py = p.y * H;
      const dx = cx - px, dy = cy - py;
      if (dx * dx + dy * dy <= hr * hr) { hit = p; break; }
    }
    if (hit) {
      tip.textContent = hit.label;
      tip.style.display = 'block';
      tip.style.left = `${e.clientX - rect.left}px`;
      tip.style.top = `${e.clientY - rect.top}px`;
      canvas.style.cursor = 'pointer';
    } else {
      tip.style.display = 'none';
      canvas.style.cursor = 'default';
    }
  });

  resize();
  requestAnimationFrame(frame);
  window.addEventListener('resize', resize, { passive: true });
})();


(function initResearchFeed() {
  const listEl = document.getElementById('feedList');
  if (!listEl) return;

  const SOURCES = [
    'Resources/updates.json',
    './Resources/updates.json',
    'src/Resources/updates.json',
    './src/Resources/updates.json',
    'updates.json',
    './updates.json'
  ];

  function lvlClass(lvl) {
    const u = String(lvl || '').toUpperCase();
    if (u === 'WARN') return 'warn';
    if (u === 'ERR' || u === 'ERROR' || u === 'FAIL') return 'red';
    return 'ok';
  }
  function render(items) {
    listEl.innerHTML = items.map(u => {
      const d = new Date(u.ts);
      const time = `${d.toLocaleDateString()} ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
      const cls = lvlClass(u.lvl);
      const lvl = String(u.lvl || 'OK').toUpperCase();
      return `<li class="feed-item">
        <span class="time">${time}</span>
        <span class="lvl ${cls}">[${lvl}]</span>
        <span class="msg">${u.msg}</span>
      </li>`;
    }).join('');
  }

  async function fetchFirstWorking() {
    let lastErr = null;
    for (const url of SOURCES) {
      try {
        const res = await fetch(`${url}?v=${Date.now()}`, { cache: 'no-store' });
        if (!res.ok) throw new Error(`HTTP ${res.status} @ ${url}`);
        const data = await res.json();
        const items = (Array.isArray(data) ? data : []).slice().sort((a, b) => new Date(b.ts) - new Date(a.ts));
        render(items);
        console.log('updates.json loaded from:', url);
        return;
      } catch (e) { lastErr = e; }
    }
    listEl.innerHTML = `<li class="feed-item dim"><span class="lvl red">[ERR]</span> Failed to load updates.json</li>`;
    console.error('Research feed load error:', lastErr);
  }

  fetchFirstWorking();
})();


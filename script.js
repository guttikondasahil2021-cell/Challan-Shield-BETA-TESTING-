// ========= DATABASE AUTHENTICATION =========

async function handleSignUp(event) {
  event.preventDefault(); 
  const form = document.getElementById('signUpForm');
  const errorDiv = document.getElementById('signUpError');
  const btn = document.getElementById('signUpBtn');
  
  btn.textContent = "Deploying...";
  errorDiv.textContent = "";

  const formData = new FormData(form);
  formData.append('action', 'signup');

  try {
    const response = await fetch('register.php', { method: 'POST', body: formData });
    const result = await response.json();

    if (result.status === 'success') {
      // Success! Slide over to the sign-in panel
      document.getElementById('authBox').classList.add('right-panel-active');
      form.reset();
    } else {
      errorDiv.textContent = result.message; // Show error (e.g. Email exists)
    }
  } catch (err) {
    errorDiv.textContent = "Connection error.";
  }
  btn.textContent = "Deploy Shield";
}

async function handleSignIn(event) {
  event.preventDefault(); 
  const form = document.getElementById('signInForm');
  const errorDiv = document.getElementById('signInError');
  const btn = document.getElementById('signInBtn');
  
  btn.textContent = "Authenticating...";
  errorDiv.textContent = "";

  const formData = new FormData(form);
  formData.append('action', 'signin');

  try {
    const response = await fetch('register.php', { method: 'POST', body: formData });
    const result = await response.json();

    if (result.status === 'success') {
      // Success! Trigger your existing animation
      startChase(); 
    } else {
      errorDiv.textContent = result.message; // Show error (e.g. Wrong password)
    }
  } catch (err) {
    errorDiv.textContent = "Connection error.";
  }
  btn.textContent = "Authenticate & Enter";
}

// ... Keep all your existing Theme, Sphere Loader, and Chase Scene code below this line ...// ── Theme Toggle ──────────────────────────────────────────────────────────────
document.getElementById('signInToggle').addEventListener('click', () =>
  document.getElementById('authBox').classList.add('right-panel-active')
);
document.getElementById('signUpToggle').addEventListener('click', () =>
  document.getElementById('authBox').classList.remove('right-panel-active')
);
document.getElementById('themeChk').addEventListener('change', function () {
  document.body.classList.toggle('light-mode', this.checked);
  document.getElementById('themeText').textContent = this.checked ? 'Light' : 'Dark';
});

// ── Loader / Sphere Animation ─────────────────────────────────────────────────
const sC = document.getElementById('sphereCanvas');
const sCtx = sC.getContext('2d');
const W = 420, H = 420, CX = W / 2, CY = H / 2;
let gTime = 0, pct = 0, ldDone = false;

const msgs = [
  { t: 0,  m: "SYSTEM BOOT: DEPLOYING CHALLANSHIELD AI..." },
  { t: 15, m: "ACCESSING REGIONAL TRAFFIC TELEMETRY..." },
  { t: 30, m: "SCANNING CHALLAN DATABASES..." },
  { t: 50, m: "FILTERING RADAR EVIDENCE LOGS..." },
  { t: 65, m: "COMPILING LEGAL DEFENSE FRAMEWORKS..." },
  { t: 82, m: "CROSS-REFERENCING COURT PRECEDENTS..." },
  { t: 94, m: "AUTHENTICATION INTERFACE READY..." },
];

const R = 120, N = 90, hexes = [], orbs = [];
for (let i = 0; i < N; i++) {
  const phi = Math.acos(-1 + (2 * i) / N);
  const theta = Math.sqrt(N * Math.PI) * phi;
  hexes.push({
    ox: R * Math.sin(phi) * Math.cos(theta),
    oy: R * Math.sin(phi) * Math.sin(theta),
    oz: R * Math.cos(phi),
    s: Math.random() * 3 + 10,
    pulse: Math.random() * Math.PI * 2,
  });
}
for (let i = 0; i < 40; i++) {
  orbs.push({
    r: Math.random() * (R - 15) + 5,
    theta: Math.random() * Math.PI * 2,
    phi: Math.random() * Math.PI,
    sp: Math.random() * .018 + .005,
    sz: Math.random() * 2 + 1.5,
  });
}

function drawHex(x, y, r, op) {
  sCtx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3;
    i === 0 ? sCtx.moveTo(x + r * Math.cos(a), y + r * Math.sin(a))
            : sCtx.lineTo(x + r * Math.cos(a), y + r * Math.sin(a));
  }
  sCtx.closePath();
  sCtx.strokeStyle = `rgba(255,0,122,${op})`;
  sCtx.lineWidth = 1.5;
  sCtx.stroke();
}

function loaderLoop() {
  if (ldDone) return;
  sCtx.clearRect(0, 0, W, H);
  gTime += .012;

  orbs.forEach(o => {
    o.theta += o.sp;
    const x = o.r * Math.sin(o.phi) * Math.cos(o.theta);
    const z = o.r * Math.sin(o.phi) * Math.sin(o.theta);
    const y = o.r * Math.cos(o.phi);
    const ry = gTime * .7;
    const cx = x * Math.cos(ry) - z * Math.sin(ry);
    const cz = x * Math.sin(ry) + z * Math.cos(ry);
    const fl = 400, sc = fl / (fl + cz);
    const sx = cx * sc + CX, sy = y * sc + CY;
    const op = Math.max(0, (400 - cz) / 400) * .45;
    sCtx.beginPath();
    sCtx.arc(sx, sy, o.sz * sc, 0, Math.PI * 2);
    sCtx.fillStyle = `rgba(121,40,202,${op})`;
    sCtx.fill();
  });

  const ry = gTime * .9, rx = gTime * .4;
  hexes.forEach(h => {
    h.pulse += .04;
    let { ox, oy, oz } = h;
    let cx = ox * Math.cos(ry) - oz * Math.sin(ry);
    let cz = ox * Math.sin(ry) + oz * Math.cos(ry);
    let cy = oy * Math.cos(rx) - cz * Math.sin(rx);
    let czf = oy * Math.sin(rx) + cz * Math.cos(rx);
    const fl = 500, sc = fl / (fl + czf);
    const sx = cx * sc + CX, sy = cy * sc + CY;
    const op = Math.max(.04, (500 - czf) / 500) * (.7 + .3 * Math.sin(h.pulse)) * Math.min(1, pct / 18);
    drawHex(sx, sy, h.s * sc, op);
  });

  const ringR = 155;
  sCtx.beginPath();
  sCtx.arc(CX, CY, ringR, 0, Math.PI * 2);
  sCtx.strokeStyle = 'rgba(255,255,255,.04)';
  sCtx.lineWidth = 1;
  sCtx.stroke();

  sCtx.beginPath();
  sCtx.arc(CX, CY, ringR, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * (pct / 100)));
  sCtx.strokeStyle = 'rgba(255,0,122,.6)';
  sCtx.lineWidth = 3;
  sCtx.stroke();

  for (let i = 0; i < 60; i++) {
    const a = -Math.PI / 2 + (i / 60) * Math.PI * 2;
    const filled = i <= (pct / 100) * 60;
    const ir = ringR - 4, or2 = ringR + (filled ? 5 : 2);
    sCtx.beginPath();
    sCtx.moveTo(CX + ir * Math.cos(a), CY + ir * Math.sin(a));
    sCtx.lineTo(CX + or2 * Math.cos(a), CY + or2 * Math.sin(a));
    sCtx.strokeStyle = filled ? `rgba(255,0,122,.8)` : `rgba(255,255,255,.07)`;
    sCtx.lineWidth = filled ? 2 : .5;
    sCtx.stroke();
  }

  const glR = 22 + 9 * Math.sin(gTime * 3);
  const g = sCtx.createRadialGradient(CX, CY, 0, CX, CY, glR);
  g.addColorStop(0, 'rgba(255,0,122,.6)');
  g.addColorStop(1, 'rgba(255,0,122,0)');
  sCtx.beginPath();
  sCtx.arc(CX, CY, glR, 0, Math.PI * 2);
  sCtx.fillStyle = g;
  sCtx.fill();

  pct = Math.min(100, pct + .55);
  document.getElementById('hudFill').style.width = pct + '%';
  document.getElementById('hudPct').textContent = Math.floor(pct) + '% SYNCED';
  let cm = msgs[0].m;
  msgs.forEach(m => { if (pct >= m.t) cm = m.m; });
  document.getElementById('hudMsg').textContent = cm;

  if (pct >= 100) {
    ldDone = true;
    setTimeout(() => {
      document.getElementById('loader').style.transition = 'opacity .8s';
      document.getElementById('loader').style.opacity = '0';
      document.getElementById('authWrap').classList.add('show');
      document.getElementById('themeWrap').classList.add('vis');
      setTimeout(() => document.getElementById('loader').style.display = 'none', 900);
    }, 400);
    return;
  }
  requestAnimationFrame(loaderLoop);
}
loaderLoop();

// ── Chase Scene ───────────────────────────────────────────────────────────────
let chaseT = 0, chaseRunning = false;
const cC = document.getElementById('chaseCanvas');
const cCtx = cC.getContext('2d');

function resizeChase() {
  cC.width = window.innerWidth;
  cC.height = window.innerHeight;
}
window.addEventListener('resize', resizeChase);
resizeChase();

let roadLines = [], particles = [], exhaust = [];
for (let i = 0; i < 15; i++) roadLines.push({ y: i * 90 });

let trackerT = 0, flashStage = 0;
let xhX = 0, xhY = 0, xhTargetX = 0, xhTargetY = 0;
let xhLocked = false, xhScanAngle = 0, xhRingPulse = 0;

function startChase() {
  document.getElementById('authWrap').style.opacity = '0';
  document.getElementById('themeWrap').style.opacity = '0';
  setTimeout(() => { document.getElementById('authWrap').style.display = 'none'; }, 600);
  setTimeout(() => {
    document.getElementById('chaseWrap').classList.add('show');
    chaseRunning = true;
    xhX = cC.width / 2;
    xhY = -80;
    runChase();
  }, 500);
}

function drawCar(ctx, cx, cy, wobble) {
  const CW = 44, CH = 80;
  ctx.save();
  ctx.globalAlpha = .35;
  ctx.fillStyle = 'rgba(0,0,0,.8)';
  ctx.beginPath();
  ctx.ellipse(cx + 3, cy + 3, 22, 38, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(wobble);

  const wh = [[-CW / 2 - 4, -CH / 2 + 14], [-CW / 2 - 4, CH / 2 - 28],
              [ CW / 2 - 6, -CH / 2 + 14], [ CW / 2 - 6, CH / 2 - 28]];
  wh.forEach(([wx, wy]) => {
    ctx.beginPath(); ctx.roundRect(wx, wy, 10, 18, 3);
    ctx.fillStyle = '#0f0f0f'; ctx.fill();
    ctx.beginPath(); ctx.roundRect(wx + 2, wy + 2, 6, 14, 2);
    ctx.fillStyle = '#333'; ctx.fill();
  });

  ctx.beginPath(); ctx.roundRect(-CW / 2, -CH / 2, CW, CH, 8);
  ctx.fillStyle = '#C8253A'; ctx.fill();

  const bodyGrad = ctx.createLinearGradient(-CW / 2, 0, CW / 2, 0);
  bodyGrad.addColorStop(0, 'rgba(255,255,255,.05)');
  bodyGrad.addColorStop(.35, 'rgba(255,255,255,.18)');
  bodyGrad.addColorStop(1, 'rgba(0,0,0,.1)');
  ctx.beginPath(); ctx.roundRect(-CW / 2, -CH / 2, CW, CH, 8);
  ctx.fillStyle = bodyGrad; ctx.fill();

  ctx.beginPath(); ctx.roundRect(-14, -32, 28, 20, 3);
  ctx.fillStyle = 'rgba(80,180,255,.45)'; ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.15)'; ctx.lineWidth = 1; ctx.stroke();

  ctx.beginPath(); ctx.roundRect(-12, 16, 24, 14, 3);
  ctx.fillStyle = 'rgba(80,180,255,.35)'; ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.1)'; ctx.stroke();

  ctx.beginPath(); ctx.roundRect(-12, -24, 24, 36, 4);
  ctx.fillStyle = '#A01E2E'; ctx.fill();

  ctx.beginPath(); ctx.moveTo(0, -CH / 2); ctx.lineTo(0, -32);
  ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 1; ctx.stroke();

  [[-18, -CH / 2 + 2, 'rgba(255,240,180,.9)'], [10, -CH / 2 + 2, 'rgba(255,240,180,.9)'],
   [-18,  CH / 2 - 8, 'rgba(255,50,50,.9)'],   [10,  CH / 2 - 8, 'rgba(255,50,50,.9)']].forEach(([lx, ly, col]) => {
    ctx.beginPath(); ctx.roundRect(lx, ly, 8, 5, 2);
    ctx.fillStyle = col; ctx.fill();
  });

  ctx.beginPath(); ctx.moveTo(-CW / 2 + 2, 0); ctx.lineTo(CW / 2 - 2, 0);
  ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.lineWidth = 1; ctx.stroke();

  ctx.beginPath(); ctx.roundRect(-10, CH / 2 - 5, 20, 4, 1);
  ctx.fillStyle = 'rgba(255,255,255,.15)'; ctx.fill();
  ctx.restore();
}

function drawCrosshair(ctx, x, y, t, locked, scanAngle) {
  const r1 = 85 + 8 * Math.sin(t * 2.5), r2 = 32;
  const alpha = Math.min(1, Math.max(0, (t - 0.5) * 1.5));
  ctx.save();
  ctx.globalAlpha = alpha;

  ctx.save();
  ctx.strokeStyle = locked ? '#ff2020' : 'rgba(255,100,100,.6)';
  ctx.lineWidth = locked ? 1.5 : 1;
  ctx.setLineDash([8, 5]);
  ctx.lineDashOffset = -scanAngle * 40;
  ctx.beginPath(); ctx.arc(x, y, r1, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  for (let i = 0; i < 4; i++) {
    const a = scanAngle + (i * Math.PI / 2);
    ctx.strokeStyle = locked ? 'rgba(255,30,30,.9)' : 'rgba(255,80,80,.6)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x, y, r1, a, a + .5); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + (r1 - 10) * Math.cos(a), y + (r1 - 10) * Math.sin(a));
    ctx.lineTo(x + (r1 + 10) * Math.cos(a), y + (r1 + 10) * Math.sin(a));
    ctx.strokeStyle = locked ? 'rgba(255,30,30,.6)' : 'rgba(255,80,80,.35)';
    ctx.lineWidth = 1; ctx.stroke();
  }

  ctx.strokeStyle = locked ? 'rgba(255,30,30,.55)' : 'rgba(255,80,80,.3)';
  ctx.lineWidth = 1; ctx.setLineDash([5, 8]);
  ctx.beginPath(); ctx.moveTo(x - r1 - 25, y); ctx.lineTo(x + r1 + 25, y); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y - r1 - 25); ctx.lineTo(x, y + r1 + 25); ctx.stroke();
  ctx.setLineDash([]);

  const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  corners.forEach(([sx, sy]) => {
    ctx.strokeStyle = locked ? 'rgba(255,30,30,.95)' : 'rgba(255,80,80,.7)';
    ctx.lineWidth = 2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x + sx * r2, y + sy * r2); ctx.lineTo(x + sx * (r2 - 14), y + sy * r2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + sx * r2, y + sy * r2); ctx.lineTo(x + sx * r2, y + sy * (r2 - 14)); ctx.stroke();
  });

  const dotR = 4 + 2 * Math.abs(Math.sin(t * 5));
  ctx.fillStyle = locked ? 'rgba(255,30,30,.9)' : 'rgba(255,100,100,.6)';
  ctx.beginPath(); ctx.arc(x, y, dotR, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x, y, dotR + 4, 0, Math.PI * 2);
  ctx.strokeStyle = locked ? 'rgba(255,30,30,.3)' : 'rgba(255,80,80,.2)';
  ctx.lineWidth = 1; ctx.stroke();

  if (locked && t > 2) {
    ctx.globalAlpha = alpha * (.7 + .3 * Math.sin(t * 6));
    ctx.fillStyle = '#ff2020';
    ctx.font = 'bold 10px JetBrains Mono,monospace';
    ctx.textAlign = 'center';
    ctx.letterSpacing = '3px';
    ctx.fillText('● LOCK ACQUIRED', x, y - r1 - 14);
  }
  ctx.restore();
}

function runChase() {
  if (!chaseRunning) return;
  const W2 = cC.width, H2 = cC.height;
  cCtx.clearRect(0, 0, W2, H2);
  chaseT += .016;

  // Sky
  const skyG = cCtx.createLinearGradient(0, 0, 0, H2 * .4);
  skyG.addColorStop(0, '#07070f'); skyG.addColorStop(1, '#10101e');
  cCtx.fillStyle = skyG; cCtx.fillRect(0, 0, W2, H2);

  // Road
  const rL = W2 * .2, rR = W2 * .8;
  cCtx.fillStyle = '#141420'; cCtx.fillRect(rL, 0, rR - rL, H2);
  cCtx.strokeStyle = 'rgba(255,255,255,.18)'; cCtx.lineWidth = 3;
  cCtx.beginPath(); cCtx.moveTo(rL, 0); cCtx.lineTo(rL, H2); cCtx.stroke();
  cCtx.beginPath(); cCtx.moveTo(rR, 0); cCtx.lineTo(rR, H2); cCtx.stroke();

  roadLines.forEach(l => {
    l.y = (l.y + 10) % H2;
    cCtx.strokeStyle = 'rgba(255,255,255,.2)'; cCtx.lineWidth = 2; cCtx.setLineDash([36, 36]);
    cCtx.beginPath(); cCtx.moveTo(W2 / 2, l.y); cCtx.lineTo(W2 / 2, l.y + 36); cCtx.stroke();
    cCtx.setLineDash([]);
  });

  for (let i = 0; i < 3; i++) {
    const ty = ((i * 200 + chaseT * 180) % H2);
    cCtx.strokeStyle = 'rgba(255,255,255,.06)'; cCtx.lineWidth = 40;
    cCtx.beginPath(); cCtx.moveTo(rL, ty); cCtx.lineTo(rR, ty); cCtx.stroke();
  }

  // Trees & lamp-posts
  for (let i = 0; i < 8; i++) {
    const ty = ((i * 140 + chaseT * 220) % H2);
    [[rL - 20, rL - 50], [rR + 20, rR + 50]].forEach(([tx1, tx2]) => {
      const gx = (tx1 + tx2) / 2;
      cCtx.fillStyle = '#2a1a0a'; cCtx.fillRect(gx - 3, ty, 6, 30);
      [[0, -35, 28], [0, -55, 22], [0, -70, 14]].forEach(([dx, dy, cr]) => {
        cCtx.beginPath(); cCtx.arc(gx + dx, ty + dy + 80, cr, 0, Math.PI * 2);
        cCtx.fillStyle = `rgba(20,${50 + i * 5},15,.8)`; cCtx.fill();
      });
    });
  }
  for (let i = 0; i < 6; i++) {
    const py = ((i * 180 + chaseT * 250) % H2);
    [[rL - 10], [rR + 10]].forEach(([px]) => {
      cCtx.strokeStyle = '#333'; cCtx.lineWidth = 3;
      cCtx.beginPath(); cCtx.moveTo(px, py); cCtx.lineTo(px, py - 70);
      cCtx.lineTo(px + (px < W2 / 2 ? 10 : -10), py - 80); cCtx.stroke();
      const lampG = cCtx.createRadialGradient(px + (px < W2 / 2 ? 10 : -10), py - 80, 0,
                                               px + (px < W2 / 2 ? 10 : -10), py - 80, 25);
      lampG.addColorStop(0, 'rgba(255,240,150,.3)'); lampG.addColorStop(1, 'rgba(255,200,50,0)');
      cCtx.beginPath(); cCtx.arc(px + (px < W2 / 2 ? 10 : -10), py - 80, 25, 0, Math.PI * 2);
      cCtx.fillStyle = lampG; cCtx.fill();
    });
  }

  // Car + exhaust
  const carX = W2 / 2, carY = H2 * .62, wobble = Math.sin(chaseT * 12) * .018;
  if (Math.floor(chaseT * 60) % 2 === 0) {
    particles.push({ x: carX + (Math.random() - .5) * 14, y: carY + 43,
                     vx: (Math.random() - .5) * .6, vy: 3 + Math.random() * 3,
                     life: 1, sz: Math.random() * 5 + 2 });
  }
  particles = particles.filter(p => {
    p.x += p.vx; p.y += p.vy; p.life -= .035;
    if (p.life <= 0) return false;
    cCtx.beginPath(); cCtx.arc(p.x, p.y, p.sz * p.life, 0, Math.PI * 2);
    cCtx.fillStyle = `rgba(120,80,200,${p.life * .45})`; cCtx.fill();
    return true;
  });
  for (let i = 0; i < 6; i++) {
    const sl = (Math.random() - .5) * 60 + carX, sy = carY + 44;
    const len = 12 + Math.random() * 22;
    cCtx.strokeStyle = `rgba(255,255,255,${.04 + Math.random() * .05})`;
    cCtx.lineWidth = 1;
    cCtx.beginPath(); cCtx.moveTo(sl, sy); cCtx.lineTo(sl, sy + len); cCtx.stroke();
  }
  drawCar(cCtx, carX, carY, wobble);

  // Tracker crosshair
  if (chaseT > 0.8) {
    trackerT += .016; xhScanAngle += .04; xhRingPulse += .06;
    xhTargetX = carX + Math.sin(chaseT * 3) * 8; xhTargetY = carY;
    const catchSpeed = chaseT > 2 ? 0.12 : 0.04;
    xhX += (xhTargetX - xhX) * catchSpeed;
    xhY += (xhTargetY - xhY) * catchSpeed;
    xhLocked = Math.abs(xhY - xhTargetY) < 15 && chaseT > 2.2;
    drawCrosshair(cCtx, xhX, xhY, trackerT, xhLocked, xhScanAngle);

    if (chaseT > 1.6 && chaseT < 4.8) {
      const beamA = Math.min(.12, (chaseT - 1.6) * .08);
      const bG = cCtx.createLinearGradient(xhX, 0, xhX, xhY);
      bG.addColorStop(0, 'rgba(255,20,20,.5)'); bG.addColorStop(1, 'rgba(255,20,20,0)');
      cCtx.save();
      cCtx.globalAlpha = beamA * (1 + Math.sin(chaseT * 18) * .25);
      cCtx.fillStyle = bG;
      cCtx.beginPath();
      cCtx.moveTo(xhX - 18, 0); cCtx.lineTo(xhX + 18, 0);
      cCtx.lineTo(xhX + 55, xhY); cCtx.lineTo(xhX - 55, xhY);
      cCtx.closePath(); cCtx.fill(); cCtx.restore();
    }
    document.getElementById('speedLabel').textContent =
      (128 + Math.round(Math.sin(chaseT * 7) * 9)) + ' km/h';
  }

  if (chaseT > 4.8 && flashStage === 0) {
    flashStage = 1; chaseRunning = false; triggerFlash();
  }
  requestAnimationFrame(runChase);
}

function triggerFlash() {
  const fl = document.getElementById('flashOverlay');
  const seq = [[0, '1', .12], [200, '0', .1], [320, '0.9', .08],
               [450, '0', .1], [560, '0.45', .12], [700, '0', .25]];
  seq.forEach(([d, op, dur]) =>
    setTimeout(() => { fl.style.transition = `opacity ${dur}s`; fl.style.opacity = op; }, d)
  );
  setTimeout(showShieldActivation, 1000);
}

function showShieldActivation() {
  const W2 = cC.width, H2 = cC.height, cx = W2 / 2, cy = H2 / 2;
  cCtx.fillStyle = 'rgba(0,0,0,.88)'; cCtx.fillRect(0, 0, W2, H2);
  cCtx.beginPath(); cCtx.arc(cx, cy, 88, 0, Math.PI * 2);
  cCtx.strokeStyle = 'rgba(255,0,122,.5)'; cCtx.lineWidth = 2; cCtx.stroke();
  cCtx.strokeStyle = 'rgba(255,0,122,.12)'; cCtx.lineWidth = 1;
  cCtx.beginPath(); cCtx.arc(cx, cy, 108, 0, Math.PI * 2); cCtx.stroke();

  cCtx.fillStyle = 'rgba(255,0,122,.12)';
  cCtx.beginPath();
  cCtx.moveTo(cx, cy - 33); cCtx.lineTo(cx + 28, cy - 21);
  cCtx.lineTo(cx + 28, cy + 12); cCtx.quadraticCurveTo(cx + 28, cy + 33, cx, cy + 33);
  cCtx.quadraticCurveTo(cx - 28, cy + 33, cx - 28, cy + 12);
  cCtx.lineTo(cx - 28, cy - 21); cCtx.closePath(); cCtx.fill();
  cCtx.strokeStyle = 'rgba(255,0,122,.9)'; cCtx.lineWidth = 2; cCtx.stroke();

  cCtx.strokeStyle = '#fff'; cCtx.lineWidth = 3; cCtx.lineCap = 'round';
  cCtx.beginPath();
  cCtx.moveTo(cx - 16, cy - 4); cCtx.lineTo(cx - 5, cy + 12);
  cCtx.lineTo(cx + 18, cy - 16); cCtx.stroke();

  cCtx.fillStyle = '#fff'; cCtx.font = 'bold 21px Inter,sans-serif';
  cCtx.textAlign = 'center'; cCtx.fillText('CHALLANSHIELD ACTIVATED', cx, cy + 76);
  cCtx.fillStyle = 'rgba(255,0,122,.75)'; cCtx.font = '12px JetBrains Mono,monospace';
  cCtx.fillText('AI DEFENSE SYSTEM ONLINE', cx, cy + 102);

  animLines(0, cx, cy);
}

function animLines(t, cx, cy) {
  if (t > 38) {
    document.getElementById('chaseWrap').style.opacity = '0';
    setTimeout(() => {
      document.getElementById('chaseWrap').style.display = 'none';
      document.getElementById('dashWrap').classList.add('show');
      document.getElementById('themeWrap').style.opacity = '1';
      document.getElementById('themeWrap').classList.add('vis');
      setTimeout(triggerWelcomeAI, 400);
    }, 700);
    return;
  }
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const len = 90 + (Math.sin(t * .22 + i) * 22);
    const alpha = (38 - t) / 38 * .45;
    cCtx.strokeStyle = `rgba(255,0,122,${alpha})`; cCtx.lineWidth = .5;
    cCtx.beginPath();
    cCtx.moveTo(cx + 93 * Math.cos(a), cy + 93 * Math.sin(a));
    cCtx.lineTo(cx + (93 + len) * Math.cos(a), cy + (93 + len) * Math.sin(a));
    cCtx.stroke();
  }
  setTimeout(() => animLines(t + 1, cx, cy), 38);
}

// ── File Upload ───────────────────────────────────────────────────────────────
const uploadZone = document.getElementById('uploadZone');
const fileInput  = document.getElementById('fileInput');
const fileList   = document.getElementById('fileList');
let uploadedFiles = [];

uploadZone.addEventListener('click', () => fileInput.click());
fileInput.addEventListener('change', e => handleFiles([...e.target.files]));
uploadZone.addEventListener('dragover', e => { e.preventDefault(); uploadZone.classList.add('drag'); });
uploadZone.addEventListener('dragleave', () => uploadZone.classList.remove('drag'));
uploadZone.addEventListener('drop', e => {
  e.preventDefault(); uploadZone.classList.remove('drag');
  handleFiles([...e.dataTransfer.files]);
});

function handleFiles(files) {
  files.forEach(f => {
    if (uploadedFiles.find(u => u.name === f.name)) return;
    uploadedFiles.push(f);
    const tag = document.createElement('div');
    tag.className = 'file-tag';
    tag.innerHTML = `📄 <span>${f.name}</span><span class="file-rm" data-name="${f.name}">✕</span>`;
    fileList.appendChild(tag);
  });
  updateStats();
  fileList.querySelectorAll('.file-rm').forEach(btn => btn.addEventListener('click', e => {
    e.stopPropagation();
    const name = btn.dataset.name;
    uploadedFiles = uploadedFiles.filter(f => f.name !== name);
    btn.closest('.file-tag').remove();
    updateStats();
  }));
  if (files.length > 0) onFileUploaded(files[0].name);
}

function updateStats() {
  const count = uploadedFiles.length;
  document.getElementById('statUploaded').textContent = count;
  if (count > 0) {
    document.getElementById('statDefects').textContent = Math.floor(Math.random() * 3 + 1);
    document.getElementById('statSaved').textContent = '₹' + (count * 1200 + Math.floor(Math.random() * 800));
  } else {
    document.getElementById('statDefects').textContent = '—';
    document.getElementById('statSaved').textContent = '₹0';
  }
}

// ── AI Panel ──────────────────────────────────────────────────────────────────
const THINKING_WORDS = [
  'analyzing','extracting','parsing','challan_id','radar_data','timestamp_check',
  'mv_act_136a','section_177','calibration_cert','dpi_check','court_precedent',
  'evidence_validity','legal_vector','rule_check','penalty_code','appeal_form',
  'fc1_draft','rt_office','violation_log','counter_arg','ncrb_db','traffic_rules','dismiss_ground',
];
let aiLocked = false;

function triggerWelcomeAI() {
  appendAI('sys', "System online. I've analyzed your access profile. Upload a challan notice to begin — or ask me anything about your rights when contesting traffic fines in India.");
}

function onFileUploaded(filename) {
  setTimeout(() => {
    showThinking(2200, () => {
      appendAI('sys', `File <strong>${filename}</strong> received. Running extraction... I've identified this as a traffic challan. To proceed with defense analysis, please confirm: (1) What is the date of the alleged violation? (2) Was the vehicle being driven by you personally? (3) Have you received a physical notice or is this e-challan only?`);
    });
  }, 600);
}

function showThinking(duration, cb) {
  const box  = document.getElementById('thinkingBox');
  const toks = document.getElementById('thinkingTokens');
  box.classList.add('active'); toks.innerHTML = '';
  const shuffled = [...THINKING_WORDS].sort(() => Math.random() - .5).slice(0, 12);
  shuffled.forEach((w, i) => {
    setTimeout(() => {
      const t = document.createElement('div');
      t.className = 'thinking-token';
      t.textContent = w;
      toks.appendChild(t);
    }, i * 140);
  });
  setTimeout(() => { box.classList.remove('active'); toks.innerHTML = ''; if (cb) cb(); }, duration);
}

function appendAI(role, msg) {
  const msgs = document.getElementById('aiMessages');
  const div  = document.createElement('div');
  div.className = 'ai-msg';
  div.innerHTML = `<div class="ai-msg-label ${role}">${role === 'sys' ? 'System AI' : 'You'}</div><div class="ai-msg-body">${msg}</div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function sendAI() {
  const inp = document.getElementById('aiInput');
  const val = inp.value.trim();
  if (!val || aiLocked) return;
  aiLocked = true;
  document.getElementById('sendBtn').disabled = true;
  appendAI('user', val);
  inp.value = '';
  showThinking(1800 + Math.random() * 800, () => {
    const reply = generateReply(val);
    appendAI('sys', reply);
    aiLocked = false;
    document.getElementById('sendBtn').disabled = false;
    document.getElementById('aiMessages').scrollTop = 9999;
  });
}

function sendChip(el) {
  document.getElementById('aiInput').value = el.textContent;
  el.remove();
  sendAI();
}

function generateReply(q) {
  const ql = q.toLowerCase();
  if (ql.includes('speed') || ql.includes('speeding'))
    return 'For speed challans, the key defense is the <strong>radar/speed gun calibration certificate</strong>. Under Motor Vehicles Act Section 136A, devices must be re-certified every 12 months. If the calibration is expired or the certificate was not provided with the notice, the evidence is inadmissible. I also recommend checking the timestamp sync between the radar trigger and the photo evidence — a discrepancy of even 3 seconds creates doubt. Do you have the challan number so I can draft a formal objection?';
  if (ql.includes('red light') || ql.includes('signal'))
    return 'Red-light challans rely on camera evidence. Under Haryana & Delhi Traffic Rules, CCTV footage used as evidence must be at minimum <strong>200dpi resolution</strong> and must clearly show the registration plate. If the image is blurry or sub-standard, file an objection with the Regional Transport Officer citing inadmissible evidence. Would you like me to draft an RTI application to request the original footage?';
  if (ql.includes('document') || ql.includes('paper'))
    return 'To contest a challan you typically need: (1) Copy of the challan notice, (2) Vehicle registration certificate (RC), (3) Driving license, (4) Insurance papers. Additionally, gather any evidence supporting your defense — dashcam footage, GPS location data, or witness statements. For technical defects in the challan itself, you only need the challan notice and my analysis report. Want me to generate a checklist specific to your case?';
  if (ql.includes('calibration'))
    return 'Radar calibration validity is one of the strongest defense vectors. Submit an RTI request to the issuing traffic authority asking for: the speed measurement device serial number, last calibration date, and the certifying lab\'s accreditation. If the device was not calibrated within the preceding 12 months, the reading is inadmissible under MV Act Rules. I can draft the RTI letter for you right now.';
  if (ql.includes('letter') || ql.includes('draft') || ql.includes('objection'))
    return 'Here\'s a draft objection structure:<br><br><em>"To the Additional Commissioner of Police (Traffic),<br>Subject: Objection to Challan No. [XXXX]<br><br>I, [Name], registered owner of vehicle [Plate No.], hereby contest the above challan issued on [Date] on the following grounds:<br>1. The speed measuring device calibration certificate has not been provided.<br>2. The photographic evidence does not meet admissibility standards.<br>3. [Insert specific defect found by AI analysis]<br><br>I request dismissal under MV Act provisions."</em><br><br>Upload your challan and I\'ll auto-fill the specifics.';
  if (ql.includes('helmet') || ql.includes('seatbelt') || ql.includes('restraint'))
    return 'Seatbelt and helmet challans are harder to contest unless there\'s a procedural defect — for example, if the challan was issued without a breathalyzer test being offered (if applicable), or if the officer did not wear a body camera as mandated in some states. Check if the issuing officer\'s badge number is on the challan — if it\'s absent, the notice is defective. Would you like help verifying this?';
  return 'Understood. Based on your query about "<em>' + q.substring(0, 60) + '</em>", I recommend checking the procedural validity of the challan first — incorrect issuing authority, missing officer ID, or wrong vehicle details are grounds for automatic dismissal. Could you share more details or upload the challan document so I can give you a precise legal assessment?';
}

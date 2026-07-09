"use strict";
/* ============================================================
   FOR SHIRLEY — flow: scene sequencing
   ============================================================ */
const scenes = [...document.querySelectorAll(".scene")];
const hint   = document.getElementById("hint");
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

// how long each scene's reveal runs before "tap to continue" appears
const READY_AFTER = { 0: 2800, 1: 6200, 2: 8200, 3: 9200, 4: null, 5: null };

let current = 0;
let ready   = false;
let readyTimer = null;

function setReady(on){
  ready = on;
  // the cover has its own "Tap to open" line — no global hint there
  hint.classList.toggle("show", on && current !== 0);
}

function go(n){
  if (n >= scenes.length) return;
  clearTimeout(readyTimer);
  setReady(false);
  scenes[current].classList.remove("active");
  current = n;
  scenes[current].classList.add("active");
  document.body.dataset.scene = String(n);
  onEnterScene(n);
  const wait = READY_AFTER[n];
  if (wait != null){
    readyTimer = setTimeout(() => setReady(true), reduced ? 600 : wait);
  }
}

document.getElementById("stage").addEventListener("click", (e) => {
  if (e.target.closest("button")) return;
  if (ready) go(current + 1);
});

/* ============================================================
   scene builders
   ============================================================ */
function onEnterScene(n){
  if (n === 2) buildStarField();
  if (n === 3) { buildGarden(); startHearts(); } else { stopHearts(); }
  if (n !== 4) stopLanterns();
}

/* --- scene 2: scattered golden stars --- */
let starsBuilt = false;
function buildStarField(){
  if (starsBuilt) return;
  starsBuilt = true;
  const field = document.getElementById("starField");
  for (let i = 0; i < 26; i++){
    const s = document.createElement("i");
    s.className = "tw-star";
    const size = 3 + Math.random() * 5;
    s.style.width = s.style.height = size + "px";
    s.style.left = (4 + Math.random() * 92) + "%";
    s.style.top  = (4 + Math.random() * 92) + "%";
    s.style.setProperty("--d", (0.8 + Math.random() * 5.5).toFixed(2) + "s");
    s.style.setProperty("--o", (0.35 + Math.random() * 0.5).toFixed(2));
    field.appendChild(s);
  }
}

/* --- scene 3: hand-drawn garden --- */
let gardenBuilt = false;
function buildGarden(){
  if (gardenBuilt) return;
  gardenBuilt = true;
  const garden = document.getElementById("garden");
  // [xPercent, height, curve, petalColor, delay]
  const flowers = [
    [ 12, 150,  26, "#e8b4b8", 1.4],
    [ 26, 105, -20, "#e6d3a8", 2.2],
    [ 72, 130,  22, "#e8b4b8", 1.8],
    [ 86,  95, -18, "#d9a4ae", 2.6],
    [ 48,  80,  14, "#e6d3a8", 3.0],
  ];
  for (const [x, h, c, color, d] of flowers){
    const svg = document.createElementNS("http://www.w3.org/2000/svg","svg");
    svg.setAttribute("viewBox","-40 0 80 160");
    svg.setAttribute("width","80"); svg.setAttribute("height","160");
    svg.style.left = `calc(${x}% - 40px)`;
    const tipY = 160 - h;
    // stem
    const stem = document.createElementNS(svg.namespaceURI,"path");
    stem.setAttribute("d",`M0,160 C ${c},${160-h*0.4} ${-c*0.6},${160-h*0.75} 0,${tipY}`);
    stem.setAttribute("class","stem");
    stem.setAttribute("pathLength","1");
    stem.style.setProperty("--d", d + "s");
    svg.appendChild(stem);
    // leaf
    const leaf = document.createElementNS(svg.namespaceURI,"ellipse");
    leaf.setAttribute("cx", c > 0 ? -7 : 7); leaf.setAttribute("cy", 160 - h*0.45);
    leaf.setAttribute("rx","8"); leaf.setAttribute("ry","3.4");
    leaf.setAttribute("transform",`rotate(${c > 0 ? -32 : 32} ${c > 0 ? -7 : 7} ${160 - h*0.45})`);
    leaf.setAttribute("class","leaf");
    leaf.style.setProperty("--d", d + "s");
    svg.appendChild(leaf);
    // blossom: five petals + centre
    const bloom = document.createElementNS(svg.namespaceURI,"g");
    bloom.setAttribute("class","blossom");
    bloom.style.setProperty("--d", d + "s");
    bloom.style.transformOrigin = `0px ${tipY}px`;
    for (let p = 0; p < 5; p++){
      const petal = document.createElementNS(svg.namespaceURI,"ellipse");
      petal.setAttribute("cx","0"); petal.setAttribute("cy", tipY - 7);
      petal.setAttribute("rx","4.4"); petal.setAttribute("ry","7.5");
      petal.setAttribute("fill", color); petal.setAttribute("opacity","0.9");
      petal.setAttribute("transform",`rotate(${p * 72} 0 ${tipY})`);
      bloom.appendChild(petal);
    }
    const centre = document.createElementNS(svg.namespaceURI,"circle");
    centre.setAttribute("cx","0"); centre.setAttribute("cy", tipY);
    centre.setAttribute("r","3"); centre.setAttribute("fill","#c2a05e");
    bloom.appendChild(centre);
    svg.appendChild(bloom);
    garden.appendChild(svg);
  }
}

/* --- scene 3: floating hearts --- */
let heartTimer = null;
function startHearts(){
  if (reduced) return;
  const box = document.getElementById("hearts");
  const spawn = () => {
    const h = document.createElement("i");
    h.className = "heart";
    h.style.left = (6 + Math.random() * 88) + "%";
    h.style.setProperty("--s",   (9 + Math.random() * 12).toFixed(0) + "px");
    h.style.setProperty("--dur", (9 + Math.random() * 6).toFixed(1) + "s");
    h.style.setProperty("--o",   (0.25 + Math.random() * 0.35).toFixed(2));
    h.style.setProperty("--drift", ((Math.random() - 0.5) * 90).toFixed(0) + "px");
    box.appendChild(h);
    setTimeout(() => h.remove(), 16000);
  };
  spawn();
  heartTimer = setInterval(spawn, 1700);
}
function stopHearts(){ clearInterval(heartTimer); heartTimer = null; }

/* --- scene 4: lantern wishes --- */
const WISHES = ["Happiness","Health","Courage","Peace","Love","Sweet Dreams",
  "Family","Hope","New Adventures","Endless Smiles","Joy","Strength",
  "Gentle Days","Warm Hugs","Laughter","Good Sleep"];
let lanternTimer = null;

document.getElementById("wishBtn").addEventListener("click", (e) => {
  e.stopPropagation();
  e.currentTarget.classList.add("gone");
  releaseWishes();
  playChime();
  readyTimer = setTimeout(() => setReady(true), reduced ? 800 : 9000);
});

function releaseWishes(){
  const box = document.getElementById("lanterns");
  const queue = [];
  for (let round = 0; round < 2; round++){
    queue.push(...WISHES.slice().sort(() => Math.random() - 0.5));
  }
  let i = 0;
  const spawn = () => {
    if (i >= queue.length){ clearInterval(lanternTimer); lanternTimer = null; return; }
    const l = document.createElement("div");
    l.className = "lantern";
    const span = document.createElement("span");
    span.textContent = queue[i++];
    l.appendChild(span);
    l.style.setProperty("--x",   (12 + Math.random() * 76) + "%");
    l.style.setProperty("--dur", (10 + Math.random() * 7).toFixed(1) + "s");
    span.style.setProperty("--fs",  (0.8 + Math.random() * 0.5).toFixed(2) + "rem");
    span.style.setProperty("--sway",(3 + Math.random() * 3).toFixed(1) + "s");
    span.style.setProperty("--amp", (8 + Math.random() * 14).toFixed(0) + "px");
    box.appendChild(l);
    setTimeout(() => l.remove(), 18000);
  };
  spawn(); spawn();
  lanternTimer = setInterval(spawn, reduced ? 200 : 950);
}
function stopLanterns(){ clearInterval(lanternTimer); lanternTimer = null; }

/* ============================================================
   canvas: petals, fireflies, tap-blooms & sparkles
   ============================================================ */
const canvas = document.getElementById("fx");
const ctx = canvas.getContext("2d");
let W = 0, H = 0, DPR = 1;

function resize(){
  DPR = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight;
  canvas.width = W * DPR; canvas.height = H * DPR;
  canvas.style.width = W + "px"; canvas.style.height = H + "px";
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
addEventListener("resize", resize); resize();

const pointer = { x: W/2, y: H/2, live: 0 };
addEventListener("pointermove", (e) => {
  pointer.x = e.clientX; pointer.y = e.clientY; pointer.live = 160;
}, { passive:true });

/* petals */
const PETAL_HUES = [
  [232,180,184],[217,164,175],[230,211,168],[240,214,190]
];
const petals = [];
function newPetal(seedY){
  const c = PETAL_HUES[Math.floor(Math.random()*PETAL_HUES.length)];
  return {
    x: Math.random() * W,
    y: seedY ? Math.random() * H : -20 - Math.random() * 40,
    r: 4 + Math.random() * 6,
    vy: 0.25 + Math.random() * 0.5,
    phase: Math.random() * Math.PI * 2,
    sway: 0.4 + Math.random() * 0.8,
    rot: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.02,
    a: 0.35 + Math.random() * 0.35,
    c
  };
}
for (let i = 0; i < 26; i++) petals.push(newPetal(true));

/* fireflies */
const flies = [];
for (let i = 0; i < 11; i++){
  flies.push({
    x: Math.random() * W, y: Math.random() * H,
    vx: 0, vy: 0,
    tx: Math.random() * W, ty: Math.random() * H,
    phase: Math.random() * Math.PI * 2,
    r: 1.2 + Math.random() * 1.6
  });
}

/* transient particles: sparkles & blooms */
const bursts = [];
function tapBurst(x, y){
  // gold sparkles
  for (let i = 0; i < 10; i++){
    const ang = Math.random() * Math.PI * 2;
    const sp  = 0.6 + Math.random() * 2.2;
    bursts.push({ kind:"spark", x, y,
      vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 0.6,
      life: 1, decay: 0.014 + Math.random() * 0.012,
      r: 1 + Math.random() * 1.8 });
  }
  // a small blossom
  bursts.push({ kind:"bloom", x, y, life: 1, decay: 0.007,
    rot: Math.random() * Math.PI,
    c: PETAL_HUES[Math.floor(Math.random()*PETAL_HUES.length)] });
}
addEventListener("pointerdown", (e) => {
  if (e.target.closest("button")) return;
  tapBurst(e.clientX, e.clientY);
}, { passive:true });

function drawPetal(p){
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.fillStyle = `rgba(${p.c[0]},${p.c[1]},${p.c[2]},${p.a})`;
  ctx.beginPath();
  ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function tick(t){
  ctx.clearRect(0, 0, W, H);
  const night = current === 3 || current === 4;

  // petals (rest gently during the night scenes so the sky can breathe)
  const petalCount = night ? 14 : petals.length;
  for (let i = 0; i < petalCount; i++){
    const p = petals[i];
    p.phase += 0.012;
    p.x += Math.sin(p.phase) * p.sway;
    p.y += p.vy;
    p.rot += p.vr;
    if (p.y > H + 24){ petals[i] = newPetal(false); }
    drawPetal(p);
  }

  // fireflies — visible from golden hour onwards, drawn to the finger
  if (current >= 2){
    if (pointer.live > 0) pointer.live--;
    for (const f of flies){
      f.phase += 0.03;
      if (pointer.live > 0){
        f.vx += (pointer.x - f.x) * 0.0006;
        f.vy += (pointer.y - f.y) * 0.0006;
      } else {
        f.vx += (f.tx - f.x) * 0.00012;
        f.vy += (f.ty - f.y) * 0.00012;
        if (Math.random() < 0.004){ f.tx = Math.random() * W; f.ty = Math.random() * H; }
      }
      f.vx *= 0.96; f.vy *= 0.96;
      f.x += f.vx + Math.sin(f.phase) * 0.3;
      f.y += f.vy + Math.cos(f.phase * 0.8) * 0.3;
      const glow = 0.35 + 0.3 * Math.sin(f.phase * 2);
      const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 6);
      g.addColorStop(0, `rgba(246,220,150,${glow})`);
      g.addColorStop(1, "rgba(246,220,150,0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r * 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = `rgba(255,242,200,${0.5 + glow})`;
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
    }
  }

  // bursts
  for (let i = bursts.length - 1; i >= 0; i--){
    const b = bursts[i];
    b.life -= b.decay;
    if (b.life <= 0){ bursts.splice(i, 1); continue; }
    if (b.kind === "spark"){
      b.x += b.vx; b.y += b.vy; b.vy += 0.015;
      ctx.fillStyle = `rgba(226,190,110,${b.life * 0.9})`;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r * b.life, 0, Math.PI * 2); ctx.fill();
    } else {
      // bloom: five petals unfurling at the tap point
      const scale = (1 - b.life) < 0.25 ? (1 - b.life) / 0.25 : 1;
      const alpha = Math.min(b.life * 1.6, 0.8);
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rot);
      ctx.scale(scale, scale);
      ctx.fillStyle = `rgba(${b.c[0]},${b.c[1]},${b.c[2]},${alpha})`;
      for (let p = 0; p < 5; p++){
        ctx.rotate((Math.PI * 2) / 5);
        ctx.beginPath();
        ctx.ellipse(0, -9, 4.5, 8, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = `rgba(194,160,94,${alpha})`;
      ctx.beginPath(); ctx.arc(0, 0, 2.6, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  }

  requestAnimationFrame(tick);
}
if (!reduced) requestAnimationFrame(tick);

/* ============================================================
   music box (WebAudio, generated — nothing external)
   ============================================================ */
let ac = null, master = null, delaySend = null, playing = false, noteTimer = null;

// A-major pentatonic, music-box register
const NOTES = [440, 554.37, 659.25, 739.99, 880, 1108.73, 1318.51];

function initAudio(){
  ac = new (window.AudioContext || window.webkitAudioContext)();
  master = ac.createGain();
  master.gain.value = 0.13;
  master.connect(ac.destination);
  const delay = ac.createDelay(1.5);
  delay.delayTime.value = 0.42;
  const fb = ac.createGain(); fb.gain.value = 0.32;
  const wet = ac.createGain(); wet.gain.value = 0.3;
  delay.connect(fb); fb.connect(delay);
  delay.connect(wet); wet.connect(master);
  delaySend = delay;
}

function pluck(freq, when, vel){
  const t = when ?? ac.currentTime;
  const env = ac.createGain();
  env.gain.setValueAtTime(0.0001, t);
  env.gain.exponentialRampToValueAtTime(vel, t + 0.008);
  env.gain.exponentialRampToValueAtTime(0.0001, t + 2.1);
  env.connect(master); env.connect(delaySend);
  const o1 = ac.createOscillator();
  o1.type = "sine"; o1.frequency.value = freq;
  const o2 = ac.createOscillator();          // bright music-box partial
  o2.type = "sine"; o2.frequency.value = freq * 4;
  const g2 = ac.createGain(); g2.gain.value = 0.18;
  o1.connect(env); o2.connect(g2); g2.connect(env);
  o1.start(t); o2.start(t);
  o1.stop(t + 2.3); o2.stop(t + 2.3);
}

function nextNote(){
  if (!playing) return;
  const n = NOTES[Math.floor(Math.random() * NOTES.length)];
  pluck(n, null, 0.5 + Math.random() * 0.25);
  if (Math.random() < 0.22){                  // occasional gentle third
    pluck(NOTES[Math.floor(Math.random() * 4)], ac.currentTime + 0.16, 0.3);
  }
  noteTimer = setTimeout(nextNote, 520 + Math.random() * 780);
}

function playChime(){                         // little ascent when wishes open
  if (!playing || !ac) return;
  [440, 659.25, 880, 1318.51].forEach((f, i) => pluck(f, ac.currentTime + i * 0.14, 0.5));
}

const audioBtn = document.getElementById("audioBtn");
audioBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  if (!ac) initAudio();
  if (ac.state === "suspended") ac.resume();
  playing = !playing;
  audioBtn.classList.toggle("on", playing);
  if (playing) nextNote(); else clearTimeout(noteTimer);
});

document.addEventListener("visibilitychange", () => {
  if (!ac) return;
  if (document.hidden) ac.suspend();
  else if (playing) ac.resume();
});

/* first scene's hint */
readyTimer = setTimeout(() => setReady(true), reduced ? 600 : READY_AFTER[0]);

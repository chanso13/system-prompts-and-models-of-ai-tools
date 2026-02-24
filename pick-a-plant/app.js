/* ============================================
   PICK A PLANT — App Logic
   ============================================ */

const state = {
  step:   1,
  base:   null,
  color:  null,
  plant:  null,
  height: null,
};

// ── Label Maps ──────────────────────────────
const labels = {
  base: {
    'ceramic-round':   'Ceramic Round',
    'woven-basket':    'Woven Basket',
    'terracotta':      'Terracotta',
    'geometric-metal': 'Geometric Metal',
    'macrame':         'Macramé Hanger',
    'glass-vase':      'Glass Vase',
  },
  color: {
    'white-stones':     'White Stones',
    'black-pebbles':    'Black Pebbles',
    'green-moss':       'Green Moss',
    'warm-sand':        'Warm Sand',
    'pink-gems':        'Pink Gems',
    'yellow-pebbles':   'Sunny Pebbles',
    'terracotta-chips': 'Terracotta Chips',
    'rainbow-mix':      'Rainbow Mix',
  },
  plant: {
    'monstera':    'Monstera',
    'snake-plant': 'Snake Plant',
    'fiddle-leaf': 'Fiddle Leaf Fig',
    'succulent':   'Succulent Bunch',
    'bamboo':      'Lucky Bamboo',
    'pothos':      'Trailing Pothos',
  },
  height: {
    'small':  'Small (6–12 in)',
    'medium': 'Medium (18–24 in)',
    'large':  'Large (36–48 in)',
  },
};

// ── Pricing ─────────────────────────────────
const prices = {
  base:   { 'ceramic-round': 12, 'woven-basket': 18, 'terracotta': 10, 'geometric-metal': 22, 'macrame': 25, 'glass-vase': 15 },
  color:  { 'white-stones': 4, 'black-pebbles': 4, 'green-moss': 6, 'warm-sand': 3, 'pink-gems': 8, 'yellow-pebbles': 5, 'terracotta-chips': 4, 'rainbow-mix': 9 },
  plant:  { 'monstera': 20, 'snake-plant': 18, 'fiddle-leaf': 22, 'succulent': 12, 'bamboo': 15, 'pothos': 16 },
  height: { 'small': 0, 'medium': 8, 'large': 18 },
};

// ── Final Assembly Images ────────────────────
// Curated real-life plant-in-pot arrangement photos
const assembledImages = {
  'monstera':    'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=800&h=1067&fit=crop&auto=format&q=85',
  'snake-plant': 'https://images.unsplash.com/photo-1611048267451-e6ed903d4a38?w=800&h=1067&fit=crop&auto=format&q=85',
  'fiddle-leaf': 'https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=800&h=1067&fit=crop&auto=format&q=85',
  'succulent':   'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=800&h=1067&fit=crop&auto=format&q=85',
  'bamboo':      'https://images.unsplash.com/photo-1567861911437-538298e4232c?w=800&h=1067&fit=crop&auto=format&q=85',
  'pothos':      'https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=800&h=1067&fit=crop&auto=format&q=85',
};

// ── Selection Handlers ───────────────────────

function selectBase(el) {
  document.querySelectorAll('#step1 .img-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  state.base = el.dataset.value;
  document.getElementById('next1').disabled = false;
}

function selectFill(el) {
  document.querySelectorAll('.fill-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  state.color = el.dataset.value;
  document.getElementById('next2').disabled = false;
}

function selectPlant(el) {
  document.querySelectorAll('#step3 .img-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  state.plant = el.dataset.value;
  checkStep3();
}

function selectHeight(el) {
  document.querySelectorAll('.height-opt').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  state.height = el.dataset.value;
  checkStep3();
}

function checkStep3() {
  document.getElementById('next3').disabled = !(state.plant && state.height);
}

// ── Step Navigation ──────────────────────────

function goStep(n, isBack) {
  const current = document.querySelector('.step-panel.active');
  const next    = document.getElementById('step' + n);

  if (!next) return;

  if (current) current.classList.remove('active');

  // Remove previous animation class and force reflow so it restarts
  next.classList.remove('back-anim');
  void next.offsetWidth;

  if (isBack) next.classList.add('back-anim');
  next.classList.add('active');

  state.step = n;
  updateProgress(n);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateProgress(n) {
  document.querySelectorAll('.prog-step').forEach((step, i) => {
    step.classList.remove('prog-active', 'prog-done');
    const num = i + 1;
    if (num < n)  step.classList.add('prog-done');
    if (num === n) step.classList.add('prog-active');
  });

  document.querySelectorAll('.prog-line').forEach((line, i) => {
    line.classList.toggle('done', i + 1 < n);
  });
}

// ── Show Summary ─────────────────────────────

function showSummary() {
  // Populate summary card
  document.getElementById('sumBase').textContent   = labels.base[state.base]    || '—';
  document.getElementById('sumColor').textContent  = labels.color[state.color]  || '—';
  document.getElementById('sumPlant').textContent  = labels.plant[state.plant]  || '—';
  document.getElementById('sumHeight').textContent = labels.height[state.height]|| '—';
  document.getElementById('summaryPlantName').textContent = labels.plant[state.plant] || 'Your Plant';

  // Hero assembled image
  const imgEl = document.getElementById('summaryImg');
  const src   = assembledImages[state.plant] || '';
  imgEl.src   = src;
  imgEl.onerror = () => {
    imgEl.style.display = 'none';
  };

  // Price
  const total = (prices.base[state.base]    || 0)
              + (prices.color[state.color]   || 0)
              + (prices.plant[state.plant]   || 0)
              + (prices.height[state.height] || 0);
  document.getElementById('summaryPrice').textContent = '$' + total.toFixed(2);

  // Hide progress bar
  const nav = document.getElementById('progressNav');
  nav.style.opacity        = '0';
  nav.style.pointerEvents  = 'none';

  // Transition to summary
  const current = document.querySelector('.step-panel.active');
  if (current) current.classList.remove('active');
  document.getElementById('stepSummary').classList.add('active');

  // Confetti after image has a moment to load
  setTimeout(fireConfetti, 700);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ── Confetti ─────────────────────────────────

function fireConfetti() {
  const burst  = document.getElementById('confettiBurst');
  burst.innerHTML = '';

  const colors = [
    '#5C7A5E', '#B8934A', '#A8C4AA', '#D4AD6A',
    '#1A2018', '#8A9788', '#F9EDD2', '#C8DFC9',
  ];

  for (let i = 0; i < 40; i++) {
    const piece  = document.createElement('div');
    piece.className = 'confetti-piece';

    const angle = (i / 40) * 360;
    const dist  = 90 + Math.random() * 130;
    const tx    = Math.cos((angle * Math.PI) / 180) * dist;
    const ty    = Math.sin((angle * Math.PI) / 180) * dist - 50;
    const rot   = (Math.random() * 720 - 360) + 'deg';
    const size  = (6 + Math.random() * 6) + 'px';

    piece.style.setProperty('--tx', tx + 'px');
    piece.style.setProperty('--ty', ty + 'px');
    piece.style.setProperty('--rot', rot);
    piece.style.width            = size;
    piece.style.height           = size;
    piece.style.background       = colors[i % colors.length];
    piece.style.animationDelay   = (Math.random() * 0.4) + 's';
    piece.style.animationDuration = (0.9 + Math.random() * 0.6) + 's';

    burst.appendChild(piece);
  }
}

// ── Restart ───────────────────────────────────

function restart() {
  state.base   = null;
  state.color  = null;
  state.plant  = null;
  state.height = null;
  state.step   = 1;

  // Clear all selections
  document.querySelectorAll('.img-card, .fill-card, .height-opt')
    .forEach(el => el.classList.remove('selected'));

  // Disable continue buttons
  ['next1', 'next2', 'next3'].forEach(id => {
    document.getElementById(id).disabled = true;
  });

  // Restore progress bar
  const nav = document.getElementById('progressNav');
  nav.style.opacity       = '1';
  nav.style.pointerEvents = '';

  // Reset summary image
  document.getElementById('summaryImg').src = '';

  goStep(1);
}

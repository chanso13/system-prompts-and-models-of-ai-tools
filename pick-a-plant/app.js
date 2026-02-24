/* ============================================
   PICK A PLANT — App Logic
   ============================================ */

const state = {
  step: 1,
  base:   null,
  color:  null,
  plant:  null,
  height: null,
};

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
    'rainbow-mix':      'Rainbow Mix ✨',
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

const plantEmojis = {
  'monstera':    '🌿',
  'snake-plant': '🌵',
  'fiddle-leaf': '🍃',
  'succulent':   '🌸',
  'bamboo':      '🎋',
  'pothos':      '🍀',
};

const prices = {
  base: { 'ceramic-round': 12, 'woven-basket': 18, 'terracotta': 10, 'geometric-metal': 22, 'macrame': 25, 'glass-vase': 15 },
  color: { 'white-stones': 4, 'black-pebbles': 4, 'green-moss': 6, 'warm-sand': 3, 'pink-gems': 8, 'yellow-pebbles': 5, 'terracotta-chips': 4, 'rainbow-mix': 9 },
  plant: { 'monstera': 20, 'snake-plant': 18, 'fiddle-leaf': 22, 'succulent': 12, 'bamboo': 15, 'pothos': 16 },
  height: { 'small': 0, 'medium': 8, 'large': 18 },
};

// ---- Selection Handlers ----

function selectCard(el, step) {
  const group = el.closest('.cards-grid');
  group.querySelectorAll('.card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');

  if (step === 1) {
    state.base = el.dataset.value;
    document.getElementById('next1').disabled = false;
  } else if (step === 'plant') {
    state.plant = el.dataset.value;
    checkStep3();
  }
}

function selectColor(el) {
  document.querySelectorAll('.color-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  state.color = el.dataset.value;
  document.getElementById('next2').disabled = false;
}

function selectHeight(el) {
  document.querySelectorAll('.height-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  state.height = el.dataset.value;
  checkStep3();
}

function checkStep3() {
  document.getElementById('next3').disabled = !(state.plant && state.height);
}

// ---- Step Navigation ----

function goStep(n) {
  // Hide current
  document.querySelectorAll('.step-panel').forEach(p => p.classList.remove('active'));
  document.getElementById('step' + n).classList.add('active');

  state.step = n;
  updateProgress(n);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateProgress(n) {
  const dots  = document.querySelectorAll('.step-dot');
  const lines = document.querySelectorAll('.step-line');

  dots.forEach((dot, i) => {
    dot.classList.remove('active', 'done');
    const stepNum = i + 1;
    if (stepNum < n)  dot.classList.add('done');
    if (stepNum === n) dot.classList.add('active');
  });

  lines.forEach((line, i) => {
    line.classList.toggle('done', i + 1 < n);
  });
}

// ---- Summary ----

function showSummary() {
  document.querySelectorAll('.step-panel').forEach(p => p.classList.remove('active'));
  document.getElementById('stepSummary').classList.add('active');
  document.getElementById('progressWrap').style.opacity = '0';

  // Populate summary
  document.getElementById('sumBase').textContent   = labels.base[state.base]   || '—';
  document.getElementById('sumColor').textContent  = labels.color[state.color] || '—';
  document.getElementById('sumPlant').textContent  = labels.plant[state.plant] || '—';
  document.getElementById('sumHeight').textContent = labels.height[state.height] || '—';

  // Set plant emoji
  const emoji = plantEmojis[state.plant] || '🌿';
  document.getElementById('summaryEmoji').textContent = emoji;

  // Calculate price
  const total = (prices.base[state.base] || 0)
              + (prices.color[state.color] || 0)
              + (prices.plant[state.plant] || 0)
              + (prices.height[state.height] || 0);
  document.getElementById('summaryPrice').textContent = '$' + total.toFixed(2);

  // Fire confetti
  setTimeout(() => fireConfetti(), 400);

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ---- Confetti ----

function fireConfetti() {
  const burst = document.getElementById('confettiBurst');
  burst.innerHTML = '';
  const colors = ['#f9b8d4', '#ffe87c', '#7bc67e', '#e87db0', '#4fa355', '#f4c430', '#c4527a', '#a8d8f0'];
  for (let i = 0; i < 28; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    const angle = (i / 28) * 360;
    const dist  = 60 + Math.random() * 80;
    const tx = Math.cos((angle * Math.PI) / 180) * dist;
    const ty = Math.sin((angle * Math.PI) / 180) * dist - 30;
    piece.style.setProperty('--tx', tx + 'px');
    piece.style.setProperty('--ty', ty + 'px');
    piece.style.setProperty('--rot', (Math.random() * 720 - 360) + 'deg');
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = (Math.random() * 0.3) + 's';
    piece.style.animationDuration = (0.7 + Math.random() * 0.5) + 's';
    burst.appendChild(piece);
  }
}

// ---- Restart ----

function restart() {
  state.base   = null;
  state.color  = null;
  state.plant  = null;
  state.height = null;
  state.step   = 1;

  // Clear selections
  document.querySelectorAll('.card, .color-card, .height-card').forEach(el => el.classList.remove('selected'));

  // Disable next buttons
  document.getElementById('next1').disabled = true;
  document.getElementById('next2').disabled = true;
  document.getElementById('next3').disabled = true;

  // Show progress again
  document.getElementById('progressWrap').style.opacity = '1';

  goStep(1);
}

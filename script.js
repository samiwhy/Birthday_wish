const THEMES = {
  strawberry: {
    bg1: '#fff0f6', bg2: '#ffe3ec', bg3: '#fdf4ff',
    accent: '#e11d74', accentDark: '#be125c',
    top: '#fda4af', topShadow: '#fb7185',
    bot: '#f43f5e', botShadow: '#be123c',
    icing: '#fff9f2', icingShadow: '#f3e3d3'
  },
  chocolate: {
    bg1: '#fef3c7', bg2: '#fde68a', bg3: '#fffbeb',
    accent: '#92400e', accentDark: '#78350f',
    top: '#78350f', topShadow: '#5c280b',
    bot: '#451a03', botShadow: '#2b1002',
    icing: '#fef9c3', icingShadow: '#e7dc9a'
  },
  vanilla: {
    bg1: '#fffbeb', bg2: '#fef3c7', bg3: '#fff7ed',
    accent: '#b45309', accentDark: '#92400e',
    top: '#fde68a', topShadow: '#f59e0b',
    bot: '#f59e0b', botShadow: '#b45309',
    icing: '#ffffff', icingShadow: '#ece7dc'
  },
  blueberry: {
    bg1: '#eff6ff', bg2: '#dbeafe', bg3: '#f5f3ff',
    accent: '#1d4ed8', accentDark: '#1e40af',
    top: '#93c5fd', topShadow: '#60a5fa',
    bot: '#2563eb', botShadow: '#1d4ed8',
    icing: '#f8fafc', icingShadow: '#dce6f2'
  },
  matcha: {
    bg1: '#f0fdf4', bg2: '#dcfce7', bg3: '#ecfdf5',
    accent: '#15803d', accentDark: '#166534',
    top: '#86efac', topShadow: '#4ade80',
    bot: '#16a34a', botShadow: '#15803d',
    icing: '#f4fff6', icingShadow: '#d4e8d8'
  }
};

const state = {
  name: 'Alex',
  from: 'Sam',
  message: 'Make a wish and have the happiest birthday ever!',
  letter: 'Happy Birthday! Thank you for being the most amazing person in my life. Wishing you endless smiles, laughter, and cake today!',
  candles: 5,
  theme: 'strawberry',
  mode: 'sender',
  knifeActive: false,
  sliced: false,
  musicPlayedForBlowout: false,
  micActive: false
};

const mainContainer = document.getElementById('main-container');
const senderPanel = document.getElementById('sender-panel');
const pageHeading = document.getElementById('page-heading');
const pageSubheading = document.getElementById('page-subheading');
const inputName = document.getElementById('input-name');
const inputFrom = document.getElementById('input-from');
const inputMessage = document.getElementById('input-message');
const inputLetter = document.getElementById('input-letter');
const inputCandles = document.getElementById('input-candles');
const candlesCountLabel = document.getElementById('candles-count-label');
const themeGrid = document.getElementById('theme-grid');
const fromBadge = document.getElementById('from-badge');
const cakeTitle = document.getElementById('cake-title');
const cakeSubtitle = document.getElementById('cake-subtitle');
const candlesRow = document.getElementById('candles-row');
const cakeStage = document.getElementById('cake-stage');
const cakeBody = document.getElementById('cake-body');
const knifeIcon = document.getElementById('knife-icon');
const statusMsg = document.getElementById('status-msg');
const micStatus = document.getElementById('mic-status');

const btnBlow = document.getElementById('btn-blow');
const btnMic = document.getElementById('btn-mic');
const btnCut = document.getElementById('btn-cut');
const btnLight = document.getElementById('btn-light');
const btnMusic = document.getElementById('btn-music');
const btnCreateOwn = document.getElementById('btn-create-own');
const btnShareQr = document.getElementById('btn-share-qr');
const btnOpenGift = document.getElementById('btn-open-gift');

const qrModal = document.getElementById('qr-modal');
const qrContainer = document.getElementById('qrcode');
const shareUrlInput = document.getElementById('share-url');
const btnCopyLink = document.getElementById('btn-copy-link');
const btnDownloadQr = document.getElementById('btn-download-qr');
const btnPreviewMode = document.getElementById('btn-preview-mode');
const btnCloseModal = document.getElementById('btn-close-modal');

const letterModal = document.getElementById('letter-modal');
const letterGreeting = document.getElementById('letter-greeting');
const letterBody = document.getElementById('letter-body');
const letterSignoff = document.getElementById('letter-signoff');
const btnCloseLetter = document.getElementById('btn-close-letter');

const balloonsLayer = document.getElementById('balloons-layer');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function loadFromURL() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('mode') === 'celebrate') state.mode = 'celebrate';
  if (params.get('name')) state.name = params.get('name');
  if (params.get('from')) state.from = params.get('from');
  if (params.get('msg')) state.message = params.get('msg');
  if (params.get('letter')) state.letter = params.get('letter');
  if (params.get('candles')) {
    const c = parseInt(params.get('candles'), 10);
    if (!isNaN(c) && c >= 1 && c <= 12) state.candles = c;
  }
  if (params.get('theme') && THEMES[params.get('theme')]) {
    state.theme = params.get('theme');
  }

  inputName.value = state.name;
  inputFrom.value = state.from;
  inputMessage.value = state.message;
  inputLetter.value = state.letter;
  inputCandles.value = state.candles;
  candlesCountLabel.textContent = state.candles;
  applyModeUI();
  applyTheme(state.theme);
  renderText();
  renderCandles();
}

function applyModeUI() {
  if (state.mode === 'celebrate') {
    senderPanel.classList.add('hidden');
    mainContainer.classList.remove('sender-layout');
    btnCreateOwn.classList.remove('hidden');
    pageHeading.textContent = 'You Have a Birthday Surprise!';
    pageSubheading.textContent = 'Blow out the candles to start the music, then cut yourself a slice.';
  } else {
    senderPanel.classList.remove('hidden');
    mainContainer.classList.add('sender-layout');
    btnCreateOwn.classList.add('hidden');
    pageHeading.textContent = 'Create a Birthday Cake Surprise';
    pageSubheading.textContent = 'Customize the cake, generate a QR code, and let them blow out the candles & cut a slice.';
  }
}

function applyTheme(themeKey) {
  state.theme = themeKey;
  const t = THEMES[themeKey] || THEMES.strawberry;
  const root = document.documentElement.style;
  root.setProperty('--bg1', t.bg1);
  root.setProperty('--bg2', t.bg2);
  root.setProperty('--bg3', t.bg3);
  root.setProperty('--accent', t.accent);
  root.setProperty('--accent-dark', t.accentDark);
  root.setProperty('--cake-top', t.top);
  root.setProperty('--cake-top-shadow', t.topShadow);
  root.setProperty('--cake-bot', t.bot);
  root.setProperty('--cake-bot-shadow', t.botShadow);
  root.setProperty('--icing', t.icing);
  root.setProperty('--icing-shadow', t.icingShadow);

  document.querySelectorAll('.theme-btn').forEach(btn => {
    const active = btn.dataset.theme === themeKey;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function renderText() {
  const recipient = state.name.trim() || 'Friend';
  const sender = state.from.trim();
  cakeTitle.textContent = `Happy Birthday, ${recipient}!`;
  cakeSubtitle.textContent = state.message.trim();
  if (sender) {
    fromBadge.textContent = `A Birthday Surprise from ${sender}!`;
    fromBadge.classList.remove('hidden');
  } else {
    fromBadge.classList.add('hidden');
  }
}

function renderCandles() {
  candlesRow.innerHTML = '';
  for (let i = 0; i < state.candles; i++) {
    const candle = document.createElement('button');
    candle.type = 'button';
    candle.className = 'candle';
    candle.setAttribute('aria-label', `Candle ${i + 1}, lit. Activate to blow out.`);
    candle.setAttribute('aria-pressed', 'false');
    candle.innerHTML = '<span class="wick"></span><span class="flame"></span><span class="smoke"></span>';
    candle.addEventListener('click', () => {
      if (!candle.classList.contains('out')) {
        candle.classList.add('out');
        candle.setAttribute('aria-label', `Candle ${i + 1}, blown out.`);
        candle.setAttribute('aria-pressed', 'true');
        checkAllBlownOut();
      }
    });
    candlesRow.appendChild(candle);
  }
  state.musicPlayedForBlowout = false;
  state.sliced = false;
  state.knifeActive = false;
  cakeBody.classList.remove('sliced');
  cakeStage.classList.remove('sliced', 'knife-active');
  knifeIcon.style.opacity = '0';
  btnOpenGift.classList.add('hidden');
  statusMsg.textContent = 'Tap the candles (or use your mic) to blow them out!';
}

function checkAllBlownOut() {
  const allCandles = [...document.querySelectorAll('.candle')];
  const litCount = allCandles.filter(c => !c.classList.contains('out')).length;
  if (litCount === 0 && !state.musicPlayedForBlowout) {
    state.musicPlayedForBlowout = true;
    statusMsg.textContent = 'Yay! Happy Birthday! Now cut yourself a slice!';
    launchConfetti();
    playHappyBirthday();
    activateKnife();
  } else if (litCount > 0) {
    statusMsg.textContent = `${litCount} candle${litCount === 1 ? '' : 's'} left!`;
  }
}

function blowOutAll() {
  const allCandles = [...document.querySelectorAll('.candle')];
  allCandles.forEach((c, idx) => {
    c.classList.add('out');
    c.setAttribute('aria-label', `Candle ${idx + 1}, blown out.`);
    c.setAttribute('aria-pressed', 'true');
  });
  checkAllBlownOut();
}

function activateKnife() {
  state.knifeActive = true;
  cakeStage.classList.add('knife-active');
}

function sliceCake() {
  if (state.sliced) return;
  state.sliced = true;
  state.knifeActive = false;
  cakeBody.classList.add('sliced');
  cakeStage.classList.add('sliced');
  cakeStage.classList.remove('knife-active');
  knifeIcon.style.opacity = '0';
  statusMsg.textContent = 'Cake is cut! Enjoy your slice!';
  launchConfetti();
  launchBalloons();
  if (state.letter.trim()) {
    btnOpenGift.classList.remove('hidden');
  }
}

cakeStage.addEventListener('pointermove', (e) => {
  if (!state.knifeActive || state.sliced) return;
  const rect = cakeStage.getBoundingClientRect();
  knifeIcon.style.left = `${e.clientX - rect.left}px`;
  knifeIcon.style.top = `${e.clientY - rect.top}px`;
  knifeIcon.style.opacity = '1';
  if (e.buttons === 1) sliceCake();
});

cakeStage.addEventListener('pointerleave', () => {
  knifeIcon.style.opacity = '0';
});

inputName.addEventListener('input', () => { state.name = inputName.value; renderText(); });
inputFrom.addEventListener('input', () => { state.from = inputFrom.value; renderText(); });
inputMessage.addEventListener('input', () => { state.message = inputMessage.value; renderText(); });
inputLetter.addEventListener('input', () => { state.letter = inputLetter.value; });
inputCandles.addEventListener('input', () => {
  state.candles = parseInt(inputCandles.value, 10);
  candlesCountLabel.textContent = state.candles;
  renderCandles();
});

themeGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('.theme-btn');
  if (btn) applyTheme(btn.dataset.theme);
});

btnBlow.addEventListener('click', blowOutAll);
btnLight.addEventListener('click', renderCandles);
btnCut.addEventListener('click', () => {
  if (state.knifeActive) {
    sliceCake();
  } else if (!state.sliced) {
    activateKnife();
    statusMsg.textContent = 'Swipe across the cake (or tap Cut Cake again) to slice!';
  }
});
btnMusic.addEventListener('click', playHappyBirthday);
btnCreateOwn.addEventListener('click', () => {
  window.location.href = window.location.pathname;
});

function buildCelebrateURL() {
  const base = window.location.href.split('?')[0];
  const params = new URLSearchParams({
    mode: 'celebrate',
    name: state.name.trim() || 'Friend',
    from: state.from.trim(),
    msg: state.message.trim(),
    letter: state.letter.trim(),
    candles: String(state.candles),
    theme: state.theme
  });
  return `${base}?${params.toString()}`;
}

function openModal() {
  const url = buildCelebrateURL();
  shareUrlInput.value = url;
  qrContainer.innerHTML = '';
  new QRCode(qrContainer, {
    text: url,
    width: 190,
    height: 190,
    colorDark: '#1f2937',
    colorLight: '#ffffff',
    correctLevel: QRCode.CorrectLevel.M
  });
  qrModal.classList.add('open');
  btnCopyLink.focus();
}

function closeModal() {
  qrModal.classList.remove('open');
  btnShareQr.focus();
}

btnShareQr.addEventListener('click', openModal);
btnCloseModal.addEventListener('click', closeModal);
qrModal.addEventListener('click', (e) => { if (e.target === qrModal) closeModal(); });

function openLetterModal() {
  const recipient = state.name.trim() || 'Friend';
  const sender = state.from.trim();
  letterGreeting.textContent = `Dear ${recipient},`;
  letterBody.textContent = state.letter.trim();
  letterSignoff.textContent = sender ? `With love, ${sender}` : '';
  letterModal.classList.add('open');
  btnCloseLetter.focus();
}

function closeLetterModal() {
  letterModal.classList.remove('open');
  btnOpenGift.focus();
}

btnOpenGift.addEventListener('click', openLetterModal);
btnCloseLetter.addEventListener('click', closeLetterModal);
letterModal.addEventListener('click', (e) => { if (e.target === letterModal) closeLetterModal(); });

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (qrModal.classList.contains('open')) closeModal();
    if (letterModal.classList.contains('open')) closeLetterModal();
  }
});

btnCopyLink.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(shareUrlInput.value);
    btnCopyLink.textContent = 'Copied!';
    setTimeout(() => (btnCopyLink.textContent = 'Copy Link'), 1500);
  } catch {
    shareUrlInput.select();
    document.execCommand('copy');
  }
});

btnDownloadQr.addEventListener('click', () => {
  const canvas = qrContainer.querySelector('canvas');
  if (!canvas) return;
  const a = document.createElement('a');
  a.download = `birthday-cake-${(state.name || 'surprise').toLowerCase().replace(/\s+/g, '-')}.png`;
  a.href = canvas.toDataURL('image/png');
  a.click();
});

btnPreviewMode.addEventListener('click', () => {
  window.open(shareUrlInput.value, '_blank', 'noopener');
});

// Microphone blow detection
let audioCtxMic = null;
let micStream = null;
let micRaf = null;

btnMic.addEventListener('click', async () => {
  if (state.micActive) {
    stopMic();
    return;
  }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    micStatus.textContent = 'Microphone is not supported in this browser. Tap the candles instead!';
    return;
  }
  try {
    micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    audioCtxMic = new (window.AudioContext || window.webkitAudioContext)();
    const source = audioCtxMic.createMediaStreamSource(micStream);
    const analyser = audioCtxMic.createAnalyser();
    analyser.fftSize = 256;
    source.connect(analyser);

    const data = new Uint8Array(analyser.frequencyBinCount);
    state.micActive = true;
    btnMic.textContent = 'Stop Mic';
    micStatus.textContent = 'Listening... blow into your microphone!';

    const listen = () => {
      if (!state.micActive) return;
      analyser.getByteFrequencyData(data);
      const avg = data.reduce((a, b) => a + b, 0) / data.length;
      if (avg > 55) {
        blowOutAll();
        stopMic();
        return;
      }
      micRaf = requestAnimationFrame(listen);
    };
    listen();
  } catch {
    micStatus.textContent = 'Microphone access is blocked. Tap the candles or use "Blow Out Candles".';
  }
});

function stopMic() {
  state.micActive = false;
  btnMic.textContent = 'Use Mic';
  micStatus.textContent = '';
  if (micRaf) cancelAnimationFrame(micRaf);
  if (micStream) micStream.getTracks().forEach(t => t.stop());
  if (audioCtxMic) audioCtxMic.close();
  micStream = null;
  audioCtxMic = null;
}

// Synthesized "Happy Birthday" via Web Audio API (no overlap/echo)
let musicCtx = null;
let isMusicPlaying = false;
let activeOscillators = [];
let musicEndTimer = null;

function stopHappyBirthday() {
  activeOscillators.forEach(osc => {
    try { osc.stop(); } catch {}
  });
  activeOscillators = [];
  if (musicEndTimer) {
    clearTimeout(musicEndTimer);
    musicEndTimer = null;
  }
  isMusicPlaying = false;
  btnMusic.textContent = 'Play Music';
}

function playHappyBirthday() {
  if (isMusicPlaying) {
    stopHappyBirthday();
    return;
  }

  if (!musicCtx) {
    musicCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (musicCtx.state === 'suspended') {
    musicCtx.resume();
  }

  const notes = [
    [261.63, 0.3], [261.63, 0.2], [293.66, 0.5], [261.63, 0.5], [349.23, 0.5], [329.63, 0.9],
    [261.63, 0.3], [261.63, 0.2], [293.66, 0.5], [261.63, 0.5], [392.00, 0.5], [349.23, 0.9],
    [261.63, 0.3], [261.63, 0.2], [523.25, 0.5], [440.00, 0.5], [349.23, 0.5], [329.63, 0.5], [293.66, 0.8],
    [466.16, 0.3], [466.16, 0.2], [440.00, 0.5], [349.23, 0.5], [392.00, 0.5], [349.23, 1.0]
  ];

  isMusicPlaying = true;
  btnMusic.textContent = 'Stop Music';

  let time = musicCtx.currentTime + 0.05;
  notes.forEach(([freq, dur]) => {
    const osc = musicCtx.createOscillator();
    const gain = musicCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.exponentialRampToValueAtTime(0.18, time + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, time + dur);
    osc.connect(gain);
    gain.connect(musicCtx.destination);
    osc.start(time);
    osc.stop(time + dur + 0.02);
    activeOscillators.push(osc);
    time += dur + 0.04;
  });

  const totalMs = (time - musicCtx.currentTime) * 1000 + 100;
  musicEndTimer = setTimeout(stopHappyBirthday, totalMs);
}

// Confetti
const confettiCanvas = document.getElementById('confetti-canvas');
const cCtx = confettiCanvas.getContext('2d');
let particles = [];
let confettiRaf = null;

function resizeConfetti() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeConfetti);
resizeConfetti();

function launchConfetti() {
  if (prefersReducedMotion) return;
  const colors = ['#ec4899', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#f43f5e'];
  for (let i = 0; i < 110; i++) {
    particles.push({
      x: Math.random() * confettiCanvas.width,
      y: -20 - Math.random() * 140,
      w: 6 + Math.random() * 6,
      h: 8 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 4,
      vy: 2.5 + Math.random() * 4,
      rot: Math.random() * Math.PI,
      vrot: (Math.random() - 0.5) * 0.2
    });
  }
  if (!confettiRaf) animateConfetti();
}

function animateConfetti() {
  cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vrot;
    cCtx.save();
    cCtx.translate(p.x, p.y);
    cCtx.rotate(p.rot);
    cCtx.fillStyle = p.color;
    cCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    cCtx.restore();
  });
  particles = particles.filter(p => p.y < confettiCanvas.height + 20);
  if (particles.length > 0) {
    confettiRaf = requestAnimationFrame(animateConfetti);
  } else {
    confettiRaf = null;
    cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  }
}

// Balloons
function launchBalloons(count = 16) {
  if (!balloonsLayer) return;

  const colors = [
    '#f43f5e', '#ec4899', '#f59e0b',
    '#10b981', '#3b82f6', '#8b5cf6', '#fb7185'
  ];

  for (let i = 0; i < count; i++) {
    const b = document.createElement('div');
    const color = colors[Math.floor(Math.random() * colors.length)];
    const left = Math.random() * 94 + 2;
    const dur = 3.8 + Math.random() * 2.4;
    const delay = Math.random() * 0.9;
    const sway = (Math.random() - 0.5) * 60;
    const scale = 0.78 + Math.random() * 0.45;

    b.className = 'balloon';
    b.style.left = `${left}vw`;
    b.style.background = `radial-gradient(circle at 32% 28%, #ffffffaa 0%, ${color} 42%, ${color} 100%)`;
    b.style.setProperty('--balloon-color', color);
    b.style.setProperty('--dur', `${dur}s`);
    b.style.setProperty('--delay', `${delay}s`);
    b.style.setProperty('--sway', `${sway}px`);
    b.style.width = `${Math.round(48 * scale)}px`;
    b.style.height = `${Math.round(58 * scale)}px`;

    balloonsLayer.appendChild(b);

    setTimeout(() => b.remove(), (dur + delay) * 1000 + 200);
  }
}

loadFromURL();
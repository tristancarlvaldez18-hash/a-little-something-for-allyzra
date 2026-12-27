const openLetter = document.getElementById('openLetter');
const backToTop = document.getElementById('backToTop');
const petalLayer = document.getElementById('petalLayer');

if (openLetter) {
  openLetter.addEventListener('click', () => {
    document.getElementById('letter')?.scrollIntoView({
      behavior: 'smooth'
    });
  });
}

if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

const reducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

function createPetal() {
  if (!petalLayer || reducedMotion) return;

  const petal = document.createElement('span');
  petal.className = 'petal';
  petal.textContent = Math.random() > 0.5 ? '✿' : '❀';

  petal.style.left = `${Math.random() * 100}%`;
  petal.style.fontSize = `${12 + Math.random() * 14}px`;
  petal.style.animationDuration = `${8 + Math.random() * 6}s`;

  petalLayer.appendChild(petal);

  setTimeout(() => petal.remove(), 15000);
}

if (!reducedMotion) {
  setInterval(createPetal, 1200);
}

const musicButton = document.getElementById('musicButton');
const musicLabel = document.getElementById('musicLabel');

let audioContext = null;
let masterGain = null;
let musicPlaying = false;

function createAmbientMusic() {
  const AudioContextClass =
    window.AudioContext || window.webkitAudioContext;

  if (!AudioContextClass) return false;

  audioContext = new AudioContextClass();
  masterGain = audioContext.createGain();
  masterGain.gain.value = 0;
  masterGain.connect(audioContext.destination);

  const notes = [174.61, 220, 261.63, 329.63];

  notes.forEach((frequency) => {
    const oscillator = audioContext.createOscillator();
    const noteGain = audioContext.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.value = frequency;
    noteGain.gain.value = 0.025;

    oscillator.connect(noteGain);
    noteGain.connect(masterGain);
    oscillator.start();
  });

  return true;
}

async function toggleMusic() {
  if (!audioContext) {
    if (!createAmbientMusic()) {
      if (musicLabel) musicLabel.textContent = 'Audio unavailable';
      return;
    }
  }

  await audioContext.resume();

  if (!musicPlaying) {
    masterGain.gain.setTargetAtTime(
      0.18,
      audioContext.currentTime,
      2
    );

    musicPlaying = true;

    if (musicLabel) musicLabel.textContent = 'Pause background sound';
  } else {
    masterGain.gain.setTargetAtTime(
      0,
      audioContext.currentTime,
      0.5
    );

    musicPlaying = false;

    if (musicLabel) musicLabel.textContent = 'Play background sound';
  }
}

if (musicButton) {
  musicButton.addEventListener('click', toggleMusic);
}

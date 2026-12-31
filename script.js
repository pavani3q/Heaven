
(() => {
  const intro = document.getElementById("intro");
  const letter = document.getElementById("letterSection");
  const poem = document.getElementById("poemSection");
  const kannada = document.getElementById("kannadaSection");

  const envelopeBtn = document.getElementById("openEnvelope");
  const poemBtn = document.getElementById("poemBtn");
  const kannadaBtn = document.getElementById("kannadaBtn");
  const againBtn = document.getElementById("againBtn");
  const musicBtn = document.getElementById("musicBtn");

  const reduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  function burst() {
    if (reduced) return;

    const icons = ["💗", "✨", "🌸", "💕", "⭐", "💞"];

    for (let i = 0; i < 30; i++) {
      const bit = document.createElement("span");
      bit.className = "confetti";
      bit.textContent = icons[Math.floor(Math.random() * icons.length)];
      bit.style.left = Math.random() * 100 + "vw";
      bit.style.setProperty("--dur", (1.8 + Math.random() * 2.1) + "s");
      bit.style.setProperty("--drift", (-90 + Math.random() * 180) + "px");
      bit.style.fontSize = (14 + Math.random() * 17) + "px";

      document.body.appendChild(bit);
      setTimeout(() => bit.remove(), 4200);
    }
  }

  function showSection(section) {
    [intro, letter, poem, kannada].forEach(item => {
      item.hidden = true;
    });

    section.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
    burst();
  }

  // Page 1: Open envelope
  envelopeBtn.addEventListener("click", () => {
    envelopeBtn.classList.add("opening");

    setTimeout(() => {
      showSection(letter);
    }, reduced ? 0 : 650);
  });

  // Page 2: English letter -> English poem
  poemBtn.addEventListener("click", () => {
    showSection(poem);
  });

  // Page 3: English poem -> Kannada poem
  kannadaBtn.addEventListener("click", () => {
    showSection(kannada);
  });

  // Page 4: Read Kannada poem again
  againBtn.addEventListener("click", () => {
    showSection(kannada);
  });

  // Original soft piano-like melody
  let audio = null;
  let timer = null;
  let playing = false;
  let index = 0;

const melody = [
  523.25, 659.25, 783.99, 880,
  783.99, 659.25, 587.33, 659.25,
  698.46, 783.99, 880, 1046.5,
  880, 783.99, 698.46, 659.25,
  587.33, 523.25, 587.33, 659.25,
  783.99, 880, 783.99, 523.25
];

  function note() {
    if (!audio || !playing) return;

    const now = audio.currentTime;
    const freq = melody[index++ % melody.length];

    const osc = audio.createOscillator();
    const gain = audio.createGain();
    const overtone = audio.createOscillator();
    const overtoneGain = audio.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = "sine";
    overtone.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(.0001, now);
    gain.gain.exponentialRampToValueAtTime(.035, now+.12);
    gain.gain.exponentialRampToValueAtTime(.0001, now + 1.35);

    overtoneGain.gain.setValueAtTime(.0001, now);
    overtoneGain.gain.exponentialRampToValueAtTime(.009, now + .03);
    overtoneGain.gain.exponentialRampToValueAtTime(.0001, now + .9);

    osc.connect(gain);
    gain.connect(audio.destination);
    overtone.connect(overtoneGain);
    overtoneGain.connect(audio.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 1.4);
    overtone.stop(now + 1);
  }

  musicBtn.addEventListener("click", async () => {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) {
      musicBtn.querySelector("span").textContent = "Audio unavailable";
      return;
    }

    if (!audio) audio = new AudioContextClass();

    if (playing) {
      playing = false;
      clearInterval(timer);
      await audio.suspend();

      musicBtn.setAttribute("aria-pressed", "false");
      musicBtn.innerHTML = '♫ <span>Play our little tune</span>';
    } else {
      await audio.resume();
      playing = true;
      note();
      timer = setInterval(note, 700);

      musicBtn.setAttribute("aria-pressed", "true");
      musicBtn.innerHTML = '♪ <span>Mute music</span>';
    }
  });

  // Floating hearts and sparkles
  if (!reduced) {
    const emojis = ["💗", "✨", "🌷", "♡", "💕"];

    setInterval(() => {
      const el = document.createElement("span");
      el.className = "floaty";
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      el.style.left = Math.random() * 100 + "vw";
      el.style.fontSize = (13 + Math.random() * 17) + "px";
      el.style.setProperty("--dur", (7 + Math.random() * 6) + "s");

      document.body.appendChild(el);
      setTimeout(() => el.remove(), 14000);
    }, 950);
  }
})();

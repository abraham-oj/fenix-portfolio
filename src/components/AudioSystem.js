export const playSound = (type) => {
  // Evitar errores si el navegador no soporta AudioContext o está muteado
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;

  const ctx = new AudioContext();

  // Volumen general bajo para no asustar
  const masterGain = ctx.createGain();
  masterGain.connect(ctx.destination);
  masterGain.gain.value = 0.1;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(masterGain);

  const now = ctx.currentTime;

  if (type === 'hover') {
    // Sonido: "Chirp" tecnológico rápido (Alta frecuencia)
    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, now);
    osc.frequency.exponentialRampToValueAtTime(1200, now + 0.05);

    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);

    osc.start(now);
    osc.stop(now + 0.05);
  }
  else if (type === 'click') {
    // Sonido: "Glitch" mecánico (Onda cuadrada + Sawtooth)
    osc.type = 'square';
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.linearRampToValueAtTime(100, now + 0.1);

    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);

    osc.start(now);
    osc.stop(now + 0.1);

    // Ruido extra para el "Click" físico
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.connect(gain2);
    gain2.connect(masterGain);
    osc2.type = 'sawtooth';
    osc2.frequency.setValueAtTime(50, now);
    gain2.gain.setValueAtTime(0.1, now);
    gain2.gain.exponentialRampToValueAtTime(0.01, now + 0.05);
    osc2.start(now);
    osc2.stop(now + 0.05);
  }
  else if (type === 'error') {
    // Sonido: "Acceso Denegado" (Grave y disonante)
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(100, now);
    osc.frequency.linearRampToValueAtTime(50, now + 0.3);

    gain.gain.setValueAtTime(0.2, now);
    gain.gain.linearRampToValueAtTime(0, now + 0.3);

    osc.start(now);
    osc.stop(now + 0.3);
  }
  else if (type === 'success') {
    // Sonido: "Unlock" (Acorde mayor rápido)
    // Nota 1
    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, now); // La
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.linearRampToValueAtTime(0, now + 0.3);
    osc.start(now);
    osc.stop(now + 0.3);

    // Nota 2 (Armónico)
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.connect(gain2);
    gain2.connect(masterGain);
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(880, now + 0.1); // Octava arriba
    gain2.gain.setValueAtTime(0.1, now + 0.1);
    gain2.gain.linearRampToValueAtTime(0, now + 0.4);
    osc2.start(now + 0.1);
    osc2.stop(now + 0.4);
  }
};
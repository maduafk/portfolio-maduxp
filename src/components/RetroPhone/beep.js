let ctx = null;

// Bipe curto de onda quadrada, como as teclas dos celulares antigos.
export function beep(freq = 880, ms = 45) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!ctx) ctx = new AudioCtx();
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = ctx.currentTime;
    const end = start + ms / 1000;

    osc.type = 'square';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.035, start);
    gain.gain.exponentialRampToValueAtTime(0.0001, end);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(end + 0.01);
  } catch {
    // Sem áudio no navegador: o celular continua mudo.
  }
}

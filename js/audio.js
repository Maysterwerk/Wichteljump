(() => {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  let audioCtx = null;
  let soundEnabled = true;

  function unlockAudio() {
    if (!soundEnabled || !AudioCtx) return;
    if (!audioCtx) audioCtx = new AudioCtx();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
  }

  function playTone(freq, endFreq, dur, type = 'triangle', gainPeak = 0.08, delay = 0) {
    if (!soundEnabled || !AudioCtx) return;
    unlockAudio();
    if (!audioCtx || audioCtx.state !== 'running') return;
    const now = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + dur);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + Math.min(0.015, dur * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  window.WichtelAudio = {
    unlockAudio,
    isEnabled: () => soundEnabled,
    setEnabled(next) {
      soundEnabled = !!next;
      if (soundEnabled) unlockAudio();
    },
    SFX: {
      jump() { playTone(260, 520, 0.13, 'triangle', 0.07); },
      spring() { playTone(220, 780, 0.22, 'sine', 0.09); },
      bell() {
        playTone(1046.5, 1046.5, 0.28, 'sine', 0.085, 0);
        playTone(1567.98, 1567.98, 0.22, 'triangle', 0.04, 0.02);
      },
      pickup() {
        playTone(587.33, 880, 0.09, 'triangle', 0.075, 0);
        playTone(880, 1174.66, 0.11, 'sine', 0.06, 0.055);
      },
      deliverSnap(index = 0) {
        const base = 523.25 * Math.pow(1.06, Math.min(index, 9));
        playTone(base, base * 1.25, 0.14, 'sine', 0.08, 0);
        playTone(base * 1.5, base * 1.5, 0.18, 'triangle', 0.045, 0.04);
      },
      star() {
        playTone(880, 1320, 0.08, 'sine', 0.065, 0);
        playTone(1320, 1760, 0.1, 'triangle', 0.045, 0.04);
      },
      stomp() {
        playTone(340, 660, 0.11, 'triangle', 0.085, 0);
        playTone(660, 990, 0.12, 'sine', 0.055, 0.045);
      },
      teaHit() {
        playTone(230, 82, 0.28, 'sawtooth', 0.065, 0);
        playTone(150, 65, 0.22, 'triangle', 0.07, 0.07);
      },
      heartUp() {
        playTone(523.25, 659.25, 0.11, 'sine', 0.08, 0);
        playTone(783.99, 1046.5, 0.16, 'triangle', 0.075, 0.08);
      },
      levelClear() {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
          playTone(f, f * 1.02, 0.18, 'triangle', 0.07, i * 0.08);
        });
      },
      finaleFanfare() {
        const notes = [
          [523.25, 0.00, 0.18],
          [659.25, 0.11, 0.18],
          [783.99, 0.22, 0.22],
          [1046.50, 0.36, 0.45],
          [783.99, 0.56, 0.20],
          [1046.50, 0.72, 0.65]
        ];
        notes.forEach(([f, d, dur]) => {
          playTone(f, f * 1.01, dur, 'triangle', 0.08, d);
          playTone(f * 1.5, f * 1.5, dur * 0.8, 'sine', 0.035, d + 0.02);
        });
      }
    }
  };
})();

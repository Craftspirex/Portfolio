let ctx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        ctx = new AudioCtx();
      }
    } catch {
      return null;
    }
  }
  if (ctx && ctx.state === "suspended") {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

function playTone(freq: number, duration: number, gainVal: number) {
  const audioCtx = getCtx();
  if (!audioCtx) return;

  try {
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.frequency.setValueAtTime(freq, audioCtx.currentTime);
    oscillator.type = "sine";
    gainNode.gain.setValueAtTime(gainVal, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

    oscillator.start(audioCtx.currentTime);
    oscillator.stop(audioCtx.currentTime + duration);
  } catch {
    // Audio context may not be ready
  }
}

let soundEnabled = false;

export function initSoundEnabled(enabled: boolean) {
  soundEnabled = enabled;
}

export function getSoundEnabled() {
  return soundEnabled;
}

export function playClick() {
  if (!soundEnabled) return;
  if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) return;
  playTone(800, 0.08, 0.04);
}

export function playHover() {
  if (!soundEnabled) return;
  if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) return;
  playTone(420, 0.04, 0.02);
}

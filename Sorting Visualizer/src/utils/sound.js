// ============================================================
// Sound Effects Utility
// ============================================================
// Generates tones using the Web Audio API for swap/compare events

const AudioContext = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;

/**
 * Get or create the audio context (lazy initialization)
 */
const getAudioContext = () => {
  if (!audioCtx) {
    audioCtx = new AudioContext();
  }
  return audioCtx;
};

/**
 * Play a short tone at a given frequency
 * @param {number} frequency - Frequency in Hz (higher value = higher pitch)
 * @param {number} duration - Duration in seconds
 * @param {string} type - Oscillator type: 'sine', 'square', 'triangle', 'sawtooth'
 */
export const playTone = (frequency = 440, duration = 0.05, type = "sine") => {
  try {
    const ctx = getAudioContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);

    // Smooth fade out to avoid click
    gainNode.gain.setValueAtTime(0.15, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + duration);
  } catch {
    // Silently fail if audio is not supported
  }
};

/**
 * Play a comparison sound (medium pitch)
 * @param {number} value - Array value to map to frequency
 * @param {number} maxValue - Maximum array value for scaling
 */
export const playCompareSound = (value, maxValue = 100) => {
  const freq = 200 + (value / maxValue) * 600;
  playTone(freq, 0.04, "sine");
};

/**
 * Play a swap sound (higher pitch, different timbre)
 * @param {number} value - Array value to map to frequency
 * @param {number} maxValue - Maximum array value for scaling
 */
export const playSwapSound = (value, maxValue = 100) => {
  const freq = 300 + (value / maxValue) * 800;
  playTone(freq, 0.06, "triangle");
};

/**
 * Play a completion fanfare
 */
export const playCompleteSound = () => {
  const notes = [523, 659, 784, 1047]; // C5, E5, G5, C6
  notes.forEach((freq, i) => {
    setTimeout(() => playTone(freq, 0.15, "sine"), i * 120);
  });
};

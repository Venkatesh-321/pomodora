/**
 * Web Audio API Sound Synthesizer for Pomodoro Timer Notifications
 */

export type SoundType = 'bell' | 'alarm' | 'zen';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function playNotificationSound(type: SoundType = 'bell', volume: number = 0.8) {
  try {
    const ctx = getAudioContext();
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(Math.max(0, Math.min(1, volume)), ctx.currentTime);
    masterGain.connect(ctx.destination);

    const now = ctx.currentTime;

    if (type === 'bell') {
      // Gentle Bell Chime (Dual harmonic chime)
      const freqs = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      freqs.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + index * 0.12);

        gain.gain.setValueAtTime(0, now + index * 0.12);
        gain.gain.linearRampToValueAtTime(0.3, now + index * 0.12 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.12 + 1.8);

        osc.connect(gain);
        gain.connect(masterGain);

        osc.start(now + index * 0.12);
        osc.stop(now + index * 0.12 + 2.0);
      });
    } else if (type === 'alarm') {
      // Modern Digital Beep Alarm (3 quick ascending pairs)
      for (let i = 0; i < 3; i++) {
        const startTime = now + i * 0.22;
        
        const osc1 = ctx.createOscillator();
        const gain1 = ctx.createGain();
        osc1.type = 'square';
        osc1.frequency.setValueAtTime(880, startTime); // A5

        gain1.gain.setValueAtTime(0.15, startTime);
        gain1.gain.exponentialRampToValueAtTime(0.001, startTime + 0.15);

        osc1.connect(gain1);
        gain1.connect(masterGain);

        osc1.start(startTime);
        osc1.stop(startTime + 0.15);
      }
    } else if (type === 'zen') {
      // Deep Resonant Tibetan Singing Bowl
      const baseFreq = 216; // A3 harmonic
      const harmonics = [1, 2.76, 5.4, 8.9];
      const weights = [0.5, 0.25, 0.15, 0.1];

      harmonics.forEach((h, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(baseFreq * h, now);

        const w = weights[idx] || 0.1;
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(w * 0.4, now + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.5);

        osc.connect(gain);
        gain.connect(masterGain);

        osc.start(now);
        osc.stop(now + 3.6);
      });
    }
  } catch (err) {
    console.error('Failed to play sound:', err);
  }
}

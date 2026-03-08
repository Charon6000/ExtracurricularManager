import confetti from 'canvas-confetti';

export function triggerHappyConfetti() {
  const duration = 2 * 1000;
  const end = Date.now() + duration;

  const frame = () => {
    confetti({
      particleCount: 3,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.7 },
      colors: ['#13ec37', '#22c55e', '#4ade80', '#86efac', '#bbf7d0'],
    });
    confetti({
      particleCount: 3,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.7 },
      colors: ['#13ec37', '#22c55e', '#4ade80', '#86efac', '#bbf7d0'],
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  };
  frame();
}

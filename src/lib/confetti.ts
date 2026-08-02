import confetti from "canvas-confetti";

const LUXURY_COLORS = ["#B8934A", "#8A6A1F", "#9C7A32", "#A8785F", "#C9A15C"];

export function burstConfetti() {
  const duration = 1600;
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 3,
      angle: 60,
      spread: 65,
      origin: { x: 0, y: 0.6 },
      colors: LUXURY_COLORS,
      scalar: 0.9,
      ticks: 200,
    });
    confetti({
      particleCount: 3,
      angle: 120,
      spread: 65,
      origin: { x: 1, y: 0.6 },
      colors: LUXURY_COLORS,
      scalar: 0.9,
      ticks: 200,
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();

  confetti({
    particleCount: 90,
    spread: 100,
    startVelocity: 45,
    origin: { y: 0.55 },
    colors: LUXURY_COLORS,
    scalar: 1.1,
    ticks: 260,
  });
}

export function fireworkPop(x: number, y: number) {
  confetti({
    particleCount: 60,
    startVelocity: 28,
    spread: 360,
    origin: { x, y },
    colors: LUXURY_COLORS,
    scalar: 0.8,
    gravity: 0.9,
    decay: 0.92,
    ticks: 200,
  });
}

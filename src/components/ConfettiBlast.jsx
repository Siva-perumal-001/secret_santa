import confetti from "canvas-confetti";

export const blast = () => {
  confetti({
    particleCount: 200,
    spread: 120,
    origin: { y: 0.6 }
  });
};

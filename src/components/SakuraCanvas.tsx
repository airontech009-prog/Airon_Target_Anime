import { useEffect, useRef } from "react";

interface Petal {
  x: number;
  y: number;
  r: number;
  speedY: number;
  speedX: number;
  angle: number;
  spin: number;
  opacity: number;
}

interface Confetti {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  rot: number;
  vrot: number;
}

interface SakuraCanvasProps {
  burstKey: number;
}

export function SakuraCanvas({ burstKey }: SakuraCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const confettiRef = useRef<Confetti[]>([]);
  const lastBurstRef = useRef(0);

  useEffect(() => {
    if (burstKey === 0 || burstKey === lastBurstRef.current) return;
    lastBurstRef.current = burstKey;

    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const colors = ["#FFB0CD", "#FFB95F", "#F751A1", "#E8DDFF", "#68E04B"];
    for (let i = 0; i < 80; i++) {
      confettiRef.current.push({
        x: canvas.width / 2,
        y: canvas.height / 3,
        vx: (Math.random() - 0.5) * 14,
        vy: (Math.random() - 0.8) * 14,
        size: 5 + Math.random() * 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 110 + Math.random() * 50,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.2,
      });
    }
  }, [burstKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    let petals: Petal[] = [];
    let rafId = 0;

    function resize() {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function initPetals() {
      if (!canvas) return;
      petals = [];
      const count = Math.min(28, Math.floor(window.innerWidth / 48));
      for (let i = 0; i < count; i++) {
        petals.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: 4 + Math.random() * 4.5,
          speedY: 0.4 + Math.random() * 0.8,
          speedX: -0.3 + Math.random() * 0.6,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.03,
          opacity: 0.25 + Math.random() * 0.35,
        });
      }
    }

    function animate() {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of petals) {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.angle) * 0.35;
        p.angle += p.spin;
        if (p.y > canvas.height + 16) {
          p.y = -12;
          p.x = Math.random() * canvas.width;
        }
        if (p.x > canvas.width + 16) p.x = -12;
        if (p.x < -16) p.x = canvas.width + 12;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = "#FFB0CD";
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      const confetti = confettiRef.current;
      for (let i = confetti.length - 1; i >= 0; i--) {
        const c = confetti[i];
        c.x += c.vx;
        c.y += c.vy;
        c.vy += 0.22;
        c.rot += c.vrot;
        c.life -= 1;
        if (c.life <= 0) {
          confetti.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.globalAlpha = Math.min(1, c.life / 40);
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.size / 2, -c.size / 2, c.size, c.size * 0.7);
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(animate);
    }

    function handleResize() {
      resize();
      initPetals();
    }

    resize();
    initPetals();
    animate();

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}

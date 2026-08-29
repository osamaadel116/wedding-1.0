import React, { useEffect, useRef } from 'react';
import { ThemeType } from '../types';

interface PetalCanvasProps {
  theme: ThemeType;
  density?: number;
}

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotationSpeed: number;
  swayOffset: number;
  swaySpeed: number;
  opacity: number;
  colorIndex: number;
}

export const PetalCanvas: React.FC<PetalCanvasProps> = ({ theme, density = 18 }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const isBlush = theme === 'blush';

    // Palettes of delicate watercolor translucent petals
    const blushColors = [
      'rgba(247, 198, 204, 0.45)',
      'rgba(242, 175, 186, 0.38)',
      'rgba(235, 150, 165, 0.30)',
      'rgba(250, 225, 220, 0.50)',
      'rgba(216, 138, 138, 0.32)'
    ];

    const sageColors = [
      'rgba(180, 197, 177, 0.40)',
      'rgba(145, 170, 142, 0.32)',
      'rgba(215, 226, 212, 0.48)',
      'rgba(245, 240, 230, 0.45)',
      'rgba(191, 161, 95, 0.30)'
    ];

    const activeColors = isBlush ? blushColors : sageColors;

    const petals: Petal[] = [];
    const count = Math.min(density, Math.floor(width / 45));

    for (let i = 0; i < count; i++) {
      petals.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 8 + 6,
        speedY: Math.random() * 0.7 + 0.3,
        speedX: (Math.random() - 0.5) * 0.4,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        swayOffset: Math.random() * Math.PI * 2,
        swaySpeed: Math.random() * 0.015 + 0.005,
        opacity: Math.random() * 0.4 + 0.3,
        colorIndex: Math.floor(Math.random() * activeColors.length)
      });
    }

    let time = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.02;

      petals.forEach((p) => {
        p.y += p.speedY;
        p.x += Math.sin(time * p.swaySpeed + p.swayOffset) * 0.8 + p.speedX;
        p.rotation += p.rotationSpeed;

        // Wrap around screen
        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) p.x = -20;
        if (p.x < -20) p.x = width + 20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        ctx.fillStyle = activeColors[p.colorIndex];
        ctx.beginPath();

        // Draw organic petal / leaf curve
        if (isBlush) {
          // Rose petal teardrop oval
          ctx.moveTo(0, -p.size);
          ctx.bezierCurveTo(p.size * 0.8, -p.size * 0.5, p.size * 0.8, p.size * 0.8, 0, p.size);
          ctx.bezierCurveTo(-p.size * 0.8, p.size * 0.8, -p.size * 0.8, -p.size * 0.5, 0, -p.size);
        } else {
          // Sage eucalyptus rounded leaf
          ctx.ellipse(0, 0, p.size * 0.6, p.size, 0, 0, Math.PI * 2);
        }

        ctx.fill();
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme, density]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-1 w-full h-full"
      aria-hidden="true"
    />
  );
};

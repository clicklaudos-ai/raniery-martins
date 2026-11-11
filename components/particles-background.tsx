"use client";

import React, { useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
}

const MAX_PARTICLES = 80;
const LINK_DISTANCE = 100;

// Preenche o elemento pai (o hero). A animação só roda enquanto o canvas está
// visível na tela e fica desligada com prefers-reduced-motion.
export function ParticlesBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const isDark = resolvedTheme !== 'light';

    let animationFrameId = 0;
    let particles: Particle[] = [];
    let mouseX = -9999;
    let mouseY = -9999;
    let onScreen = false;

    const createParticles = () => {
      particles = [];
      const numberOfParticles = Math.min(
        MAX_PARTICLES,
        Math.floor((canvas.width * canvas.height) / 15000)
      );

      for (let i = 0; i < numberOfParticles; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 2 + 1,
        });
      }
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle, i) => {
        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Bounce off edges
        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

        // Mouse interaction
        const mdx = mouseX - particle.x;
        const mdy = mouseY - particle.y;
        const mouseDistance = Math.sqrt(mdx * mdx + mdy * mdy);

        if (mouseDistance < 100) {
          const angle = Math.atan2(mdy, mdx);
          const force = (100 - mouseDistance) / 100;
          particle.vx -= Math.cos(angle) * force * 0.02;
          particle.vy -= Math.sin(angle) * force * 0.02;
        }

        // Draw particle
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = isDark ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.1)';
        ctx.fill();

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[j].x - particle.x;
          const dy = particles[j].y - particle.y;
          if (Math.abs(dx) > LINK_DISTANCE || Math.abs(dy) > LINK_DISTANCE) continue;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < LINK_DISTANCE) {
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = isDark
              ? `rgba(255, 255, 255, ${0.1 * (1 - distance / LINK_DISTANCE)})`
              : `rgba(0, 0, 0, ${0.05 * (1 - distance / LINK_DISTANCE)})`;
            ctx.stroke();
          }
        }
      });
    };

    const loop = () => {
      drawFrame();
      animationFrameId = requestAnimationFrame(loop);
    };

    const stop = () => {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = 0;
    };

    // Liga ou desliga conforme visibilidade do hero, da aba e a preferência de movimento
    const sync = () => {
      if (motionQuery.matches) {
        stop();
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        return;
      }
      const shouldRun = onScreen && !document.hidden;
      if (shouldRun && animationFrameId === 0) {
        animationFrameId = requestAnimationFrame(loop);
      } else if (!shouldRun) {
        stop();
      }
    };

    const resizeCanvas = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (canvas.width === width && canvas.height === height) return;
      canvas.width = width;
      canvas.height = height;
      createParticles();
    };

    const handleMouseMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = event.clientX - rect.left;
      mouseY = event.clientY - rect.top;
    };

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    const resizeObserver = new ResizeObserver(resizeCanvas);

    visibilityObserver.observe(canvas);
    resizeObserver.observe(canvas);
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('visibilitychange', sync);
    motionQuery.addEventListener('change', sync);

    resizeCanvas();

    return () => {
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('visibilitychange', sync);
      motionQuery.removeEventListener('change', sync);
      stop();
    };
  }, [resolvedTheme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full pointer-events-none"
    />
  );
}

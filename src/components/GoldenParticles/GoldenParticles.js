import React, { useEffect, useRef } from 'react';
import styles from './GoldenParticles.module.scss';
import { PARTICLE_CONFIG } from '../../utils/constants';

const GoldenParticles = ({ count = PARTICLE_CONFIG.count }) => {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const particles = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    const createParticle = () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * (PARTICLE_CONFIG.maxSize - PARTICLE_CONFIG.minSize) + PARTICLE_CONFIG.minSize,
      speedX: (Math.random() - 0.5) * (PARTICLE_CONFIG.maxSpeed - PARTICLE_CONFIG.minSpeed) + PARTICLE_CONFIG.minSpeed,
      speedY: -(Math.random() * 0.5 + 0.2),
      opacity: Math.random() * 0.7 + 0.1,
      opacityDir: Math.random() > 0.5 ? 0.005 : -0.005,
      life: Math.random(),
      maxLife: Math.random() * 0.5 + 0.5,
    });

    const init = () => {
      particles.current = Array.from({ length: count }, createParticle);
    };

    const drawParticle = (p) => {
      ctx.save();
      ctx.globalAlpha = p.opacity;
      
      // Outer glow
      const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3);
      gradient.addColorStop(0, 'rgba(212, 175, 55, 0.8)');
      gradient.addColorStop(0.5, 'rgba(240, 208, 96, 0.3)');
      gradient.addColorStop(1, 'rgba(212, 175, 55, 0)');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
      ctx.fill();
      
      // Core
      ctx.fillStyle = '#FFE870';
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 0.6, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.current.forEach((p, i) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.opacity += p.opacityDir;
        p.life += 0.003;

        if (p.opacity >= 0.8 || p.opacity <= 0.05) p.opacityDir *= -1;
        if (p.y < -10 || p.x < -10 || p.x > canvas.width + 10) {
          particles.current[i] = { ...createParticle(), y: canvas.height + 10 };
        }

        drawParticle(p);
      });

      animRef.current = requestAnimationFrame(animate);
    };

    resize();
    init();
    animate();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    return () => {
      cancelAnimationFrame(animRef.current);
      resizeObserver.disconnect();
    };
  }, [count]);

  return <canvas ref={canvasRef} className={styles.canvas} />;
};

export default GoldenParticles;

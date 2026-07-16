import React, { useEffect, useRef } from 'react';
import styles from './FloatingPetals.module.scss';
import { PETAL_COLORS } from '../../utils/constants';
import { randomBetween } from '../../utils/helpers';

const PetalSVG = ({ color }) => (
  <svg viewBox="0 0 30 40" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M15,2 C15,2 25,10 25,22 C25,32 20,38 15,38 C10,38 5,32 5,22 C5,10 15,2 15,2 Z"
      fill={color}
      opacity="0.85"
    />
  </svg>
);

const PETAL_COUNT = 20;

const FloatingPetals = () => {
  const containerRef = useRef(null);

  const createPetals = () => {
    const container = containerRef.current;
    if (!container) return;
    container.innerHTML = '';

    for (let i = 0; i < PETAL_COUNT; i++) {
      const wrapper = document.createElement('div');
      const color = PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)];
      const size = randomBetween(12, 28);
      const left = randomBetween(0, 100);
      const delay = randomBetween(0, 15);
      const duration = randomBetween(8, 18);
      const drift = randomBetween(-150, 150);
      const spin = randomBetween(360, 1080) * (Math.random() > 0.5 ? 1 : -1);

      wrapper.style.cssText = `
        position: absolute;
        left: ${left}%;
        top: -60px;
        width: ${size}px;
        height: ${size * 1.3}px;
        animation: petalFall ${duration}s ${delay}s linear infinite;
        --drift: ${drift}px;
        --spin: ${spin}deg;
        z-index: 1;
        pointer-events: none;
      `;

      // Inner sway
      const inner = document.createElement('div');
      inner.style.cssText = `
        width: 100%;
        height: 100%;
        animation: petalSway ${randomBetween(2, 4)}s ease-in-out infinite alternate;
      `;

      const svgWrapper = document.createElement('div');
      svgWrapper.style.cssText = `
        width: 100%;
        height: 100%;
        filter: drop-shadow(0 2px 4px rgba(0,0,0,0.2));
      `;
      svgWrapper.innerHTML = `
        <svg viewBox="0 0 30 40" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
          <path d="M15,2 C15,2 25,10 25,22 C25,32 20,38 15,38 C10,38 5,32 5,22 C5,10 15,2 15,2 Z"
            fill="${color}" opacity="0.85"/>
          <path d="M15,5 C15,5 15,20 15,38" stroke="rgba(255,255,255,0.3)" stroke-width="0.8" fill="none"/>
        </svg>
      `;

      inner.appendChild(svgWrapper);
      wrapper.appendChild(inner);
      container.appendChild(wrapper);
    }
  };

  useEffect(() => {
    createPetals();
    const interval = setInterval(createPetals, 30000);
    return () => clearInterval(interval);
  }, []);

  // Click petals effect
  useEffect(() => {
    const handleClick = (e) => {
      const container = containerRef.current;
      if (!container) return;

      for (let i = 0; i < 8; i++) {
        const wrapper = document.createElement('div');
        const color = PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)];
        const size = randomBetween(10, 20);
        const angle = (i / 8) * 360;
        const speed = randomBetween(60, 120);
        const dx = Math.cos((angle * Math.PI) / 180) * speed;
        const dy = Math.sin((angle * Math.PI) / 180) * speed;

        wrapper.style.cssText = `
          position: fixed;
          left: ${e.clientX}px;
          top: ${e.clientY}px;
          width: ${size}px;
          height: ${size * 1.3}px;
          pointer-events: none;
          z-index: 9998;
          transition: transform 1s ease-out, opacity 1s ease-out;
          transform: translate(-50%, -50%);
          opacity: 1;
        `;

        wrapper.innerHTML = `
          <svg viewBox="0 0 30 40" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
            <path d="M15,2 C15,2 25,10 25,22 C25,32 20,38 15,38 C10,38 5,32 5,22 C5,10 15,2 15,2 Z"
              fill="${color}" opacity="0.9"/>
          </svg>
        `;

        document.body.appendChild(wrapper);
        requestAnimationFrame(() => {
          wrapper.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) rotate(${angle}deg)`;
          wrapper.style.opacity = '0';
        });
        setTimeout(() => wrapper.remove(), 1100);
      }
    };

    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  return <div ref={containerRef} className={styles.container} />;
};

export default FloatingPetals;

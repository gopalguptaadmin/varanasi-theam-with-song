import React from 'react';
import styles from './SectionDivider.module.scss';

const SectionDivider = ({ variant = 'lotus', inverted = false }) => {
  return (
    <div className={`${styles.divider} ${inverted ? styles.inverted : ''}`}>
      {variant === 'lotus' && (
        <svg viewBox="0 0 400 60" className={styles.svg} preserveAspectRatio="none">
          <path
            d="M0,30 Q50,0 100,30 T200,30 T300,30 T400,30"
            fill="none"
            stroke="rgba(212,175,55,0.4)"
            strokeWidth="1"
          />
          <circle cx="200" cy="30" r="4" fill="#D4AF37" />
          <circle cx="160" cy="30" r="2.5" fill="rgba(212,175,55,0.5)" />
          <circle cx="240" cy="30" r="2.5" fill="rgba(212,175,55,0.5)" />
          <circle cx="130" cy="30" r="1.5" fill="rgba(212,175,55,0.3)" />
          <circle cx="270" cy="30" r="1.5" fill="rgba(212,175,55,0.3)" />
          {/* Lotus petals */}
          <ellipse cx="200" cy="20" rx="8" ry="14" fill="none" stroke="rgba(212,175,55,0.5)" strokeWidth="1" transform="rotate(-10,200,20)" />
          <ellipse cx="200" cy="20" rx="8" ry="14" fill="none" stroke="rgba(212,175,55,0.5)" strokeWidth="1" transform="rotate(10,200,20)" />
          <ellipse cx="200" cy="20" rx="8" ry="14" fill="none" stroke="rgba(212,175,55,0.4)" strokeWidth="1" />
          <path d="M180,55 Q200,35 220,55" fill="none" stroke="rgba(212,175,55,0.3)" strokeWidth="1" />
          <path d="M0,58 L400,58" stroke="rgba(212,175,55,0.15)" strokeWidth="1" />
        </svg>
      )}

      {variant === 'wave' && (
        <svg viewBox="0 0 400 40" className={styles.svg} preserveAspectRatio="none">
          <path
            d="M0,20 C50,0 100,40 150,20 C200,0 250,40 300,20 C350,0 400,40 400,20 L400,40 L0,40 Z"
            fill="rgba(20,14,10,0.5)"
          />
          <path
            d="M0,20 C50,0 100,40 150,20 C200,0 250,40 300,20 C350,0 400,40 400,20"
            fill="none"
            stroke="rgba(212,175,55,0.3)"
            strokeWidth="1.5"
          />
        </svg>
      )}

      {variant === 'mandala' && (
        <div className={styles.mandalaRow}>
          <div className={styles.line} />
          <div className={styles.mandalaCenterIcon}>✦</div>
          <div className={styles.mandalaCenter}>
            <div className={styles.mandalaRing} />
            <span className={styles.mandalaSymbol}>ॐ</span>
          </div>
          <div className={styles.mandalaCenterIcon}>✦</div>
          <div className={styles.line} />
        </div>
      )}
    </div>
  );
};

export default SectionDivider;

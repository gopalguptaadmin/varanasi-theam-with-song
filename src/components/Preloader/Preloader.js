import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Preloader.module.scss';

const Preloader = () => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [phase, setPhase] = useState('loading'); // 'loading' | 'reveal' | 'done'

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.random() * 12 + 3;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setProgress(100);
        setTimeout(() => {
          setPhase('reveal');
          setTimeout(() => {
            setIsVisible(false);
          }, 1200);
        }, 500);
      } else {
        setProgress(Math.floor(current));
      }
    }, 80);

    return () => clearInterval(interval);
  }, []);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className={styles.preloader}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        >
          {/* Curtain reveal halves */}
          <motion.div
            className={`${styles.curtain} ${styles.curtainTop}`}
            animate={phase === 'reveal' ? { scaleY: 0 } : { scaleY: 1 }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            className={`${styles.curtain} ${styles.curtainBottom}`}
            animate={phase === 'reveal' ? { scaleY: 0 } : { scaleY: 1 }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
          />

          {/* Content */}
          <div className={styles.content}>
            {/* Mandala */}
            <div className={styles.mandalaWrapper}>
              <div className={styles.mandalaOuter} />
              <div className={styles.mandalaMiddle} />
              <div className={styles.mandalaInner} />
              <div className={styles.omSymbol}>ॐ</div>
            </div>

            {/* Title */}
            <motion.div
              className={styles.titleGroup}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <span className={styles.eyebrow}>Sacred Union</span>
              <h1 className={styles.names}>
                Rahul <span className={styles.heart}>❤</span> Anjali
              </h1>
              <p className={styles.tagline}>Forever Begins</p>
            </motion.div>

            {/* Progress */}
            <div className={styles.progressWrapper}>
              <div className={styles.progressBar}>
                <motion.div
                  className={styles.progressFill}
                  initial={{ width: '0%' }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>
              <span className={styles.progressText}>{progress}%</span>
            </div>

            {/* Floating particles around mandala */}
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className={styles.orbitalDot}
                style={{ '--orbit-index': i, '--orbit-delay': `${i * 0.4}s` }}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;

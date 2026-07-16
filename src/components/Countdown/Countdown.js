import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getCountdown, padNumber } from '../../utils/helpers';
import weddingData from '../../data/weddingData';
import styles from './Countdown.module.scss';

const CountUnit = ({ value, label }) => {
  const display = padNumber(value);

  return (
    <div className={styles.unit}>
      <div className={styles.flip}>
        <span className={styles.number}>{display}</span>
        <div className={styles.flipTop} />
        <div className={styles.flipBottom} />
      </div>
      <span className={styles.label}>{label}</span>
    </div>
  );
};

const Countdown = () => {
  const [countdown, setCountdown] = useState(() =>
    getCountdown(weddingData.wedding.date)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getCountdown(weddingData.wedding.date));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (countdown.expired) {
    return (
      <div className={styles.marriedContainer}>
        <motion.div
          className={styles.marriedBadge}
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'backOut' }}
        >
          <div className={styles.marriedEmoji}>🎉</div>
          <h2 className={styles.marriedText}>We Are Married!</h2>
          <div className={styles.marriedHeart}>❤️</div>
          <p className={styles.marriedSub}>
            Rahul & Anjali · Forever & Always
          </p>
          <div className={styles.confetti}>
            {[...Array(20)].map((_, i) => (
              <div key={i} className={styles.confettiPiece} style={{ '--i': i }} />
            ))}
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      className={styles.countdown}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className={styles.header}>
        <span className={styles.eyebrow}>Wedding Countdown</span>
        <h2 className={styles.title}>Forever Begins In</h2>
      </div>

      <div className={styles.units}>
        <CountUnit value={countdown.days} label="Days" />
        <div className={styles.colon}>:</div>
        <CountUnit value={countdown.hours} label="Hours" />
        <div className={styles.colon}>:</div>
        <CountUnit value={countdown.minutes} label="Minutes" />
        <div className={styles.colon}>:</div>
        <CountUnit value={countdown.seconds} label="Seconds" />
      </div>

      <div className={styles.weddingDate}>
        <span>📅 {weddingData.wedding.date}</span>
        <span>📍 {weddingData.wedding.venue}</span>
      </div>
    </motion.div>
  );
};

export default Countdown;

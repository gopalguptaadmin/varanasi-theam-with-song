import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaUser, FaLock, FaEye, FaEyeSlash, FaHeart } from 'react-icons/fa';
import { useAuth } from '../../hooks/useAuth';
import { useMusicPlayer } from '../../hooks/useMusicPlayer';
import styles from './Login.module.scss';

// Fireworks canvas
const Fireworks = ({ active }) => {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const particles = useRef([]);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#D4AF37', '#FFE870', '#FF6B9D', '#FFF8E8', '#7B001C', '#4B1248'];

    const createExplosion = (x, y) => {
      for (let i = 0; i < 60; i++) {
        const angle = (Math.PI * 2 * i) / 60;
        const speed = Math.random() * 8 + 2;
        particles.current.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          color: colors[Math.floor(Math.random() * colors.length)],
          size: Math.random() * 4 + 1,
          gravity: 0.08,
        });
      }
    };

    // Multiple explosions
    const explosionPoints = [
      { x: canvas.width * 0.25, y: canvas.height * 0.3 },
      { x: canvas.width * 0.75, y: canvas.height * 0.2 },
      { x: canvas.width * 0.5, y: canvas.height * 0.15 },
      { x: canvas.width * 0.15, y: canvas.height * 0.5 },
      { x: canvas.width * 0.85, y: canvas.height * 0.4 },
    ];

    let idx = 0;
    const launchNext = () => {
      if (idx < explosionPoints.length) {
        createExplosion(explosionPoints[idx].x, explosionPoints[idx].y);
        idx++;
        if (idx < explosionPoints.length) setTimeout(launchNext, 300);
      }
    };
    launchNext();

    const animate = () => {
      ctx.fillStyle = 'rgba(20, 14, 10, 0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.current = particles.current.filter((p) => p.life > 0.01);
      particles.current.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.97;
        p.life -= 0.015;

        ctx.save();
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      if (particles.current.length > 0) {
        animRef.current = requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    animate();
    return () => cancelAnimationFrame(animRef.current);
  }, [active]);

  if (!active) return null;
  return <canvas ref={canvasRef} className={styles.fireworksCanvas} />;
};

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [fireworks, setFireworks] = useState(false);
  const { login, loginError, setLoginError } = useAuth();
  const { startPlaying } = useMusicPlayer();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setLoginError('');

    // Validate credentials synchronously BEFORE the async delay so we can
    // call audio.play() while the browser user-gesture is still active.
    const success = login(username, password);
    if (success) {
      startPlaying(); // called within the gesture activation window
    }

    await new Promise((r) => setTimeout(r, 800)); // Simulate loading

    if (success) {
      setFireworks(true);
      setTimeout(() => navigate('/'), 2500);
    } else {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      {/* Background */}
      <div className={styles.bg}>
        <div className={styles.bgGlow1} />
        <div className={styles.bgGlow2} />
        <div className={styles.bgGlow3} />
        <div className={styles.bgPattern} />
      </div>

      {/* Floating elements */}
      <div className={styles.floatingElements}>
        {[...Array(12)].map((_, i) => (
          <div key={i} className={styles.floatEl} style={{ '--i': i }} />
        ))}
      </div>

      <Fireworks active={fireworks} />

      {/* Main content */}
      <div className={styles.container}>
        {/* Left: Branding */}
        <motion.div
          className={styles.branding}
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.6, -0.05, 0.01, 0.99] }}
        >
          <div className={styles.mandala}>
            <div className={styles.mandalaRing1} />
            <div className={styles.mandalaRing2} />
            <div className={styles.mandalaRing3} />
            <span className={styles.omText}>ॐ</span>
          </div>

          <div className={styles.brandingText}>
            <span className={styles.eyebrow}>Sacred Union · Varanasi 2025</span>
            <h1 className={styles.names}>
              Rahul
              <span className={styles.heart}>
                <FaHeart />
              </span>
              Anjali
            </h1>
            <p className={styles.tagline}>Forever Begins</p>
            <p className={styles.subTagline}>
              Where the Ganga meets eternity, two souls become one.
            </p>
          </div>

          <div className={styles.details}>
            <div className={styles.detailItem}>
              <span className={styles.detailIcon}>📅</span>
              <span>February 14, 2025</span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailIcon}>📍</span>
              <span>Dashashwamedh Ghat, Varanasi</span>
            </div>
          </div>
        </motion.div>

        {/* Right: Login Form */}
        <motion.div
          className={styles.formWrapper}
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.6, -0.05, 0.01, 0.99], delay: 0.2 }}
        >
          <div className={styles.formCard}>
            <div className={styles.formHeader}>
              <div className={styles.diyaIcon}>🪔</div>
              <h2 className={styles.formTitle}>Welcome, Dear Guest</h2>
              <p className={styles.formSubtitle}>
                Enter your credentials to access the wedding experience
              </p>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
              {/* Username */}
              <div className={styles.inputGroup}>
                <label className={styles.label}>Username</label>
                <div className={styles.inputWrapper}>
                  <FaUser className={styles.inputIcon} />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter username"
                    className={styles.input}
                    required
                    autoComplete="username"
                  />
                </div>
              </div>

              {/* Password */}
              <div className={styles.inputGroup}>
                <label className={styles.label}>Password</label>
                <div className={styles.inputWrapper}>
                  <FaLock className={styles.inputIcon} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className={styles.input}
                    required
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className={styles.eyeBtn}
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              {/* Error */}
              <AnimatePresence>
                {loginError && (
                  <motion.div
                    className={styles.error}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    {loginError}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit */}
              <button
                type="submit"
                className={`${styles.submitBtn} ${isLoading ? styles.loading : ''}`}
                disabled={isLoading || fireworks}
              >
                {isLoading ? (
                  <span className={styles.loadingDots}>
                    <span /><span /><span />
                  </span>
                ) : fireworks ? (
                  '🎉 Welcome!'
                ) : (
                  'Enter the Celebration'
                )}
              </button>
            </form>

            <div className={styles.hint}>
              <span>Hint: username · </span>
              <code>rahul</code>
              <span> / password · </span>
              <code>anjali123</code>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;

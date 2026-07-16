import React, { useState, useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaHome, FaHeart, FaCalendarAlt, FaImages, FaVideo,
  FaUsers, FaStar, FaEnvelope, FaMapMarkerAlt, FaDownload,
  FaBars, FaTimes, FaMoon, FaSun, FaSignOutAlt
} from 'react-icons/fa';
import { useAuth } from '../../hooks/useAuth';
import { ThemeContext } from '../../context/ThemeContext';
import { useContext } from 'react';
import styles from './Navbar.module.scss';

const NAV_LINKS = [
  { label: 'Home', path: '/', icon: FaHome },
  { label: 'Our Story', path: '/story', icon: FaHeart },
  { label: 'Timeline', path: '/timeline', icon: FaCalendarAlt },
  { label: 'Gallery', path: '/gallery', icon: FaImages },
  { label: 'Videos', path: '/videos', icon: FaVideo },
  { label: 'Family', path: '/family', icon: FaUsers },
  { label: 'Memories', path: '/memories', icon: FaStar },
  { label: 'Guest Wishes', path: '/wishes', icon: FaEnvelope },
  { label: 'Location', path: '/location', icon: FaMapMarkerAlt },
  { label: 'Download Album', path: '/download', icon: FaDownload },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);
  const location = useLocation();
  const { logout } = useAuth();
  const { isDark, toggleTheme } = useContext(ThemeContext);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 50);
      setIsHidden(currentY > lastScrollY.current && currentY > 200);
      lastScrollY.current = currentY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMenuOpen]);

  return (
    <>
      <motion.nav
        className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}
        animate={{ y: isHidden ? -100 : 0 }}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
      >
        <div className={styles.inner}>
          {/* Logo */}
          <NavLink to="/" className={styles.logo}>
            <span className={styles.logoR}>R</span>
            <span className={styles.logoHeart}>❤</span>
            <span className={styles.logoA}>A</span>
          </NavLink>

          {/* Desktop Nav */}
          <ul className={styles.navList}>
            {NAV_LINKS.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `${styles.navLink} ${isActive ? styles.active : ''}`
                  }
                  end={link.path === '/'}
                >
                  <link.icon className={styles.navIcon} />
                  <span>{link.label}</span>
                  <div className={styles.linkUnderline} />
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Controls */}
          <div className={styles.controls}>
            <button
              className={styles.iconBtn}
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {isDark ? <FaSun /> : <FaMoon />}
            </button>
            <button
              className={styles.iconBtn}
              onClick={logout}
              aria-label="Logout"
            >
              <FaSignOutAlt />
            </button>
            <button
              className={`${styles.hamburger} ${isMenuOpen ? styles.open : ''}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Gold line */}
        <div className={styles.goldLine} />
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className={styles.mobileMenu}
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className={styles.mobileMenuInner}>
              <div className={styles.mobileLogo}>
                <span>Rahul ❤️ Anjali</span>
              </div>
              <ul className={styles.mobileNavList}>
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.path}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.4 }}
                  >
                    <NavLink
                      to={link.path}
                      className={({ isActive }) =>
                        `${styles.mobileNavLink} ${isActive ? styles.active : ''}`
                      }
                      end={link.path === '/'}
                    >
                      <link.icon />
                      <span>{link.label}</span>
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
              <div className={styles.mobileControls}>
                <button onClick={toggleTheme} className={styles.mobileBtn}>
                  {isDark ? <FaSun /> : <FaMoon />}
                  <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
                </button>
                <button onClick={logout} className={styles.mobileBtn}>
                  <FaSignOutAlt />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMenuOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;

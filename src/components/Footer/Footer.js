import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaHeart, FaInstagram, FaYoutube, FaFacebook } from 'react-icons/fa';
import styles from './Footer.module.scss';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      {/* Top Pattern */}
      <div className={styles.patternTop} />

      {/* Main Content */}
      <div className={styles.content}>
        {/* Ornament */}
        <div className={styles.ornament}>
          <div className={styles.ornamentLine} />
          <span className={styles.ornamentIcon}>ॐ</span>
          <div className={styles.ornamentLine} />
        </div>

        {/* Branding */}
        <div className={styles.branding}>
          <h2 className={styles.names}>Rahul ❤️ Anjali</h2>
          <p className={styles.tagline}>Forever Begins · February 14, 2025</p>
          <p className={styles.venue}>Dashashwamedh Ghat, Varanasi</p>
        </div>

        {/* Hashtag */}
        <div className={styles.hashtag}>#RahulAnjaliForever</div>

        {/* Navigation */}
        <nav className={styles.nav}>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/story">Our Story</NavLink>
          <NavLink to="/timeline">Timeline</NavLink>
          <NavLink to="/gallery">Gallery</NavLink>
          <NavLink to="/videos">Videos</NavLink>
          <NavLink to="/family">Family</NavLink>
          <NavLink to="/memories">Memories</NavLink>
          <NavLink to="/wishes">Wishes</NavLink>
          <NavLink to="/location">Location</NavLink>
          <NavLink to="/download">Download</NavLink>
        </nav>

        {/* Social */}
        <div className={styles.social}>
          <a href="#instagram" aria-label="Instagram" className={styles.socialLink}>
            <FaInstagram />
          </a>
          <a href="#youtube" aria-label="YouTube" className={styles.socialLink}>
            <FaYoutube />
          </a>
          <a href="#facebook" aria-label="Facebook" className={styles.socialLink}>
            <FaFacebook />
          </a>
        </div>

        {/* Divider */}
        <div className={styles.divider} />

        {/* Bottom */}
        <div className={styles.bottom}>
          <p>
            Made with <FaHeart className={styles.heartIcon} /> for Rahul & Anjali
          </p>
          <p className={styles.copyright}>
            © {year} · All rights reserved · A Royal Banarasi Wedding
          </p>
        </div>
      </div>

      {/* Bottom Pattern */}
      <div className={styles.patternBottom} />
    </footer>
  );
};

export default Footer;

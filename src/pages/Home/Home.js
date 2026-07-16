import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaChevronDown, FaHeart, FaImages, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';
import PageTransition from '../../components/PageTransition/PageTransition';
import GoldenParticles from '../../components/GoldenParticles/GoldenParticles';
import FloatingPetals from '../../components/FloatingPetals/FloatingPetals';
import Countdown from '../../components/Countdown/Countdown';
import SectionDivider from '../../components/SectionDivider/SectionDivider';
import weddingData from '../../data/weddingData';
import quotesData from '../../data/quotes';
import { staggerContainer, staggerItem, heroTextVariants } from '../../animations/variants';
import styles from './Home.module.scss';

// Ganga Aarti Section Component
const GangaAartiSection = () => (
  <section className={styles.aartiSection}>
    <div className={styles.aartiInner}>
      {/* Left — image */}
      <motion.div
        className={styles.aartiImgWrapper}
        initial={{ opacity: 0, x: -60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <img
          src="https://images.unsplash.com/photo-1583939411023-14783179e581?auto=format&fit=crop&w=800&h=600&q=80"
          alt="Ganga Aarti at Dashashwamedh Ghat Varanasi"
          className={styles.aartiImg}
          loading="lazy"
        />
        <div className={styles.aartiImgGlow} />
        {/* Floating diyas */}
        <div className={styles.diyaRow}>
          {[...Array(5)].map((_, i) => (
            <span key={i} className={styles.diya} style={{ animationDelay: `${i * 0.4}s` }}>🪔</span>
          ))}
        </div>
      </motion.div>

      {/* Right — text */}
      <motion.div
        className={styles.aartiContent}
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <span className={styles.aartiEyebrow}>पवित्र गंगा आरती</span>
        <h2 className={styles.aartiTitle}>Ganga Aarti</h2>
        <h3 className={styles.aartiSubtitle}>Dashashwamedh Ghat, Kashi</h3>
        <p className={styles.aartiDesc}>
          Every evening at the sacred Dashashwamedh Ghat, the city of Varanasi lights up
          in devotion. Thousands of flames rise in unison — an offering to Maa Ganga,
          the eternal mother. It was under these very flames that our love story found
          its divine witness.
        </p>
        <p className={styles.aartiDesc}>
          On the night of our wedding, the Aarti flames danced not just for the Goddess,
          but for Rahul and Anjali — two souls joined by the blessing of the holy river,
          in the eternal city of Kashi.
        </p>
        <div className={styles.aartiVerse}>
          <span className={styles.verseText}>
            "गंगे च यमुने चैव गोदावरी सरस्वती।"
          </span>
          <span className={styles.verseTranslation}>
            O Ganga, Yamuna, Godavari, Saraswati — bless this union
          </span>
        </div>
        <div className={styles.aartiMeta}>
          <FaMapMarkerAlt className={styles.aartiPin} />
          <span>Dashashwamedh Ghat, Varanasi — February 14, 2025, 6:30 PM</span>
        </div>
      </motion.div>
    </div>

    {/* Bottom flame strip */}
    <div className={styles.flameStrip}>
      {[...Array(12)].map((_, i) => (
        <span
          key={i}
          className={styles.flame}
          style={{ animationDelay: `${(i % 4) * 0.3}s`, animationDuration: `${1.5 + (i % 3) * 0.3}s` }}
        >
          🔥
        </span>
      ))}
    </div>
  </section>
);

const QuoteSlider = () => {
  const [current, setCurrent] = React.useState(0);
  const sacredQuotes = quotesData.filter((q) => q.category === 'Sacred' || q.category === 'Love');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % sacredQuotes.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [sacredQuotes.length]);

  return (
    <div className={styles.quoteBox}>
      <motion.div
        key={current}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.8 }}
        className={styles.quoteContent}
      >
        {sacredQuotes[current]?.text && (
          <p className={styles.quoteText}>{sacredQuotes[current].text}</p>
        )}
        {sacredQuotes[current]?.translation && (
          <p className={styles.quoteTranslation}>
            "{sacredQuotes[current].translation}"
          </p>
        )}
        <span className={styles.quoteSource}>— {sacredQuotes[current]?.source}</span>
      </motion.div>
      <div className={styles.quoteDots}>
        {sacredQuotes.map((_, i) => (
          <button
            key={i}
            className={`${styles.dot} ${i === current ? styles.active : ''}`}
            onClick={() => setCurrent(i)}
            aria-label={`Quote ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

const EventCard = ({ event }) => (
  <motion.div
    className={styles.eventCard}
    variants={staggerItem}
    whileHover={{ y: -8, scale: 1.02 }}
    transition={{ duration: 0.3 }}
  >
    <div className={styles.eventDot} style={{ background: event.color }} />
    <div>
      <h3 className={styles.eventName}>{event.name}</h3>
      <p className={styles.eventDate}>{event.date}</p>
      <p className={styles.eventTime}>{event.time}</p>
      <p className={styles.eventVenue}>{event.venue}</p>
    </div>
  </motion.div>
);

const Home = () => {
  const heroRef = useRef(null);

  return (
    <PageTransition>
      {/* ===== HERO ===== */}
      <section ref={heroRef} className={styles.hero}>
        {/* Animated background layers */}
        <div className={styles.heroBackground}>
          <div className={styles.silkLayer} />
          <div className={styles.gradientLayer} />
          <div className={styles.noiseLayer} />
        </div>

        {/* Particles */}
        <GoldenParticles count={100} />

        {/* Petals */}
        <FloatingPetals />

        {/* Hero Content */}
        <div className={styles.heroContent}>
          {/* Glow ring */}
          <div className={styles.heroRing}>
            <div className={styles.ringOuter} />
            <div className={styles.ringInner} />
          </div>

          <motion.div
            className={styles.heroText}
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.span className={styles.heroEyebrow} variants={heroTextVariants}>
              A Royal Banarasi Wedding
            </motion.span>

            <motion.h1 className={styles.heroNames} variants={heroTextVariants}>
              <span className={styles.groomName}>Rahul</span>
              <motion.span
                className={styles.heroHeart}
                animate={{
                  scale: [1, 1.3, 1, 1.3, 1],
                  rotate: [0, -10, 0, 10, 0],
                }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
              >
                ❤
              </motion.span>
              <span className={styles.brideName}>Anjali</span>
            </motion.h1>

            <motion.p className={styles.heroTagline} variants={heroTextVariants}>
              Forever Begins
            </motion.p>

            <motion.div className={styles.heroDate} variants={staggerItem}>
              <span className={styles.dateLine} />
              <span className={styles.dateText}>14 · 02 · 2025</span>
              <span className={styles.dateLine} />
            </motion.div>

            <motion.p className={styles.heroVenue} variants={staggerItem}>
              📍 Dashashwamedh Ghat, Varanasi
            </motion.p>

            {/* Sanskrit quote */}
            <motion.p className={styles.heroSanskrit} variants={staggerItem}>
              ॐ तत् सत्
            </motion.p>

            <motion.div className={styles.heroBtns} variants={staggerItem}>
              <Link to="/gallery" className={styles.btnPrimary}>
                <FaImages />
                View Gallery
              </Link>
              <Link to="/story" className={styles.btnOutline}>
                <FaHeart />
                Our Story
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className={styles.scrollIndicator}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span>Scroll</span>
          <FaChevronDown />
        </motion.div>

        {/* Bottom wave */}
        <div className={styles.heroWave}>
          <svg viewBox="0 0 1440 100" preserveAspectRatio="none">
            <path
              d="M0,40 C360,100 1080,0 1440,60 L1440,100 L0,100 Z"
              fill="#141414"
            />
          </svg>
        </div>
      </section>

      {/* ===== QUOTE SECTION ===== */}
      <section className={styles.quoteSection}>
        <div className={styles.container}>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <QuoteSlider />
          </motion.div>
        </div>
      </section>

      <SectionDivider variant="mandala" />

      {/* ===== COUNTDOWN ===== */}
      <section className={styles.countdownSection}>
        <div className={styles.container}>
          <Countdown />
        </div>
      </section>

      <SectionDivider variant="lotus" />

      {/* ===== EVENTS SECTION ===== */}
      <section className={styles.eventsSection}>
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <span className={styles.eyebrow}>Wedding Celebrations</span>
            <h2 className={styles.sectionTitle}>Five Days of Magic</h2>
            <p className={styles.sectionSub}>
              Join us as we celebrate across five beautiful ceremonies in the city of Kashi.
            </p>
          </div>

          <motion.div
            className={styles.eventsGrid}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {weddingData.events.map((event) => (
              <EventCard key={event.name} event={event} />
            ))}
          </motion.div>

          <div className={styles.eventsCta}>
            <Link to="/timeline" className={styles.btnPrimary}>
              <FaCalendarAlt />
              Full Timeline
            </Link>
          </div>
        </div>
      </section>

      <SectionDivider variant="wave" />

      {/* ===== GANGA AARTI SECTION ===== */}
      <GangaAartiSection />

      <SectionDivider variant="lotus" />

      {/* ===== COUPLE PREVIEW ===== */}
      <section className={styles.coupleSection}>
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <span className={styles.eyebrow}>The Couple</span>
            <h2 className={styles.sectionTitle}>Two Souls, One Destiny</h2>
          </div>

          <div className={styles.coupleGrid}>
            <motion.div
              className={styles.coupleCard}
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className={styles.coupleImgWrapper}>
                <img
                  src="https://images.unsplash.com/photo-1587271636175-90d58cdad458?auto=format&fit=crop&w=400&h=500&q=80"
                  alt={weddingData.couple.groom.name}
                  className={styles.coupleImg}
                  loading="lazy"
                />
                <div className={styles.coupleImgOverlay} />
              </div>
              <div className={styles.coupleInfo}>
                <span className={styles.coupleRole}>{weddingData.couple.groom.title}</span>
                <h3 className={styles.coupleName}>{weddingData.couple.groom.fullName}</h3>
                <p className={styles.coupleDesc}>{weddingData.couple.groom.description}</p>
              </div>
            </motion.div>

            {/* Center heart */}
            <motion.div
              className={styles.coupleCenter}
              animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <div className={styles.coupleCenterRing} />
              <span className={styles.coupleCenterHeart}>❤</span>
            </motion.div>

            <motion.div
              className={styles.coupleCard}
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className={styles.coupleImgWrapper}>
                <img
                  src="https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?auto=format&fit=crop&w=400&h=500&q=80"
                  alt={weddingData.couple.bride.name}
                  className={styles.coupleImg}
                  loading="lazy"
                />
                <div className={styles.coupleImgOverlay} />
              </div>
              <div className={styles.coupleInfo}>
                <span className={styles.coupleRole}>{weddingData.couple.bride.title}</span>
                <h3 className={styles.coupleName}>{weddingData.couple.bride.fullName}</h3>
                <p className={styles.coupleDesc}>{weddingData.couple.bride.description}</p>
              </div>
            </motion.div>
          </div>

          <div className={styles.coupleCta}>
            <Link to="/story" className={styles.btnOutline}>
              <FaHeart />
              Read Our Love Story
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Home;

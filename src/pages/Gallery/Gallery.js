import React, { useState, useCallback, useEffect, useRef } from 'react';
import ReactDOM from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaSearch, FaExpand, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import PageTransition from '../../components/PageTransition/PageTransition';
import SectionDivider from '../../components/SectionDivider/SectionDivider';
import galleryData from '../../data/gallery';
import { GALLERY_CATEGORIES } from '../../utils/constants';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import styles from './Gallery.module.scss';

// Lightbox
const Lightbox = ({ image, images, onClose, onPrev, onNext }) => (
  <motion.div
    className={styles.lightbox}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    onClick={onClose}
  >
    <button className={styles.lightboxClose} onClick={onClose}><FaTimes /></button>
    <button className={styles.lightboxPrev} onClick={(e) => { e.stopPropagation(); onPrev(); }}>
      <FaChevronLeft />
    </button>
    <motion.div
      className={styles.lightboxContent}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.3 }}
      onClick={(e) => e.stopPropagation()}
    >
      <img src={image.image} alt={image.title} />
      <div className={styles.lightboxInfo}>
        <h3>{image.title}</h3>
        <p>{image.description}</p>
        <span>{image.category} · {image.date}</span>
      </div>
    </motion.div>
    <button className={styles.lightboxNext} onClick={(e) => { e.stopPropagation(); onNext(); }}>
      <FaChevronRight />
    </button>
  </motion.div>
);

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [lightboxImg, setLightboxImg] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [isSticky, setIsSticky] = useState(false);
  const controlsRef = useRef(null);
  const sentinelRef = useRef(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const filtered = galleryData.filter((img) => {
    const matchCat = activeCategory === 'All' || img.category === activeCategory;
    const matchSearch = !search || 
      img.title.toLowerCase().includes(search.toLowerCase()) ||
      img.category.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const openLightbox = (img, index) => {
    setLightboxImg(img);
    setLightboxIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxImg(null);
    document.body.style.overflow = '';
  };

  const prevImage = useCallback(() => {
    const newIdx = (lightboxIndex - 1 + filtered.length) % filtered.length;
    setLightboxIndex(newIdx);
    setLightboxImg(filtered[newIdx]);
  }, [lightboxIndex, filtered]);

  const nextImage = useCallback(() => {
    const newIdx = (lightboxIndex + 1) % filtered.length;
    setLightboxIndex(newIdx);
    setLightboxImg(filtered[newIdx]);
  }, [lightboxIndex, filtered]);

  const containerRef = useScrollReveal({
    selector: `.${styles.item}`,
    from: { opacity: 0, y: 30 },
    to: { opacity: 1, y: 0 },
    stagger: 0.05,
  });

  // Sticky controls — uses Lenis scroll event (getBoundingClientRect is always viewport-relative)
  useEffect(() => {
    const check = () => {
      if (sentinelRef.current) {
        const top = sentinelRef.current.getBoundingClientRect().top;
        setIsSticky(top <= 72);
      }
    };
    // lenis-scroll fires on every Lenis animation frame
    window.addEventListener('lenis-scroll', check, { passive: true });
    // fallback: native scroll (for non-Lenis environments / programmatic scrollTo)
    window.addEventListener('scroll', check, { passive: true });
    check(); // run once on mount
    return () => {
      window.removeEventListener('lenis-scroll', check);
      window.removeEventListener('scroll', check);
    };
  }, []);

  return (
    <PageTransition>
      {/* Header */}
      <section className={styles.header}>
        <div className={styles.headerBg} />
        <motion.div
          className={styles.headerContent}
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <span className={styles.eyebrow}>Photo Album</span>
          <h1 className={styles.title}>The Gallery</h1>
          <p className={styles.subtitle}>
            {galleryData.length} frames of forever — each one a love story
          </p>
        </motion.div>
      </section>

      <SectionDivider variant="mandala" />

      {/* Sentinel — marks where sticky kicks in */}
      <div ref={sentinelRef} style={{ height: 0 }} />

      {/* Controls — always inline (holds space in layout), hidden when sticky */}
      <section
        ref={controlsRef}
        className={styles.controls}
        style={isSticky ? { visibility: 'hidden', pointerEvents: 'none' } : undefined}
      >
        <div className={styles.container}>
          {/* Search */}
          <div className={styles.searchWrapper}>
            <FaSearch className={styles.searchIcon} />
            <input
              type="text"
              placeholder="Search photos..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={styles.searchInput}
            />
            {search && (
              <button className={styles.clearSearch} onClick={() => setSearch('')}>
                <FaTimes />
              </button>
            )}
          </div>

          {/* Category filters */}
          <div className={styles.filters}>
            {GALLERY_CATEGORIES.map((cat) => (
              <motion.button
                key={cat}
                className={`${styles.filter} ${activeCategory === cat ? styles.active : ''}`}
                onClick={() => setActiveCategory(cat)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
              >
                {cat}
              </motion.button>
            ))}
          </div>

          {/* Count */}
          <p className={styles.count}>
            <span>{filtered.length}</span> photos
          </p>
        </div>
      </section>

      {/* Portal: sticky controls fixed to viewport when scrolled (outside transformed ancestor) */}
      {isSticky && mounted && ReactDOM.createPortal(
        <section className={`${styles.controls} ${styles.controlsSticky}`}>
          <div className={styles.container}>
            <div className={styles.searchWrapper}>
              <FaSearch className={styles.searchIcon} />
              <input
                type="text"
                placeholder="Search photos..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={styles.searchInput}
              />
              {search && (
                <button className={styles.clearSearch} onClick={() => setSearch('')}>
                  <FaTimes />
                </button>
              )}
            </div>
            <div className={styles.filters}>
              {GALLERY_CATEGORIES.map((cat) => (
                <motion.button
                  key={cat}
                  className={`${styles.filter} ${activeCategory === cat ? styles.active : ''}`}
                  onClick={() => setActiveCategory(cat)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                >
                  {cat}
                </motion.button>
              ))}
            </div>
            <p className={styles.count}>
              <span>{filtered.length}</span> photos
            </p>
          </div>
        </section>,
        document.body
      )}

      {/* Masonry Grid */}
      <section className={styles.gallerySection}>
        <div className={styles.container}>
          <div ref={containerRef} className={styles.masonry}>
            <AnimatePresence>
              {filtered.map((img, i) => (
                <motion.div
                  key={img.id}
                  className={styles.item}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => openLightbox(img, i)}
                >
                  <div className={styles.imgWrapper}>
                    <img
                      src={img.image}
                      alt={img.title}
                      loading="lazy"
                      className={styles.img}
                    />
                    <div className={styles.overlay}>
                      <div className={styles.overlayContent}>
                        <FaExpand className={styles.expandIcon} />
                        <h3 className={styles.imgTitle}>{img.title}</h3>
                        <span className={styles.imgCat}>{img.category}</span>
                      </div>
                    </div>
                    <div className={styles.goldBorder} />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filtered.length === 0 && (
            <div className={styles.empty}>
              <p>No photos found for "{search || activeCategory}"</p>
            </div>
          )}
        </div>
      </section>

      <SectionDivider variant="lotus" />

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImg && (
          <Lightbox
            image={lightboxImg}
            images={filtered}
            onClose={closeLightbox}
            onPrev={prevImage}
            onNext={nextImage}
          />
        )}
      </AnimatePresence>
    </PageTransition>
  );
};

export default Gallery;

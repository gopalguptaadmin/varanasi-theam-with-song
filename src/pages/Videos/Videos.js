import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlay, FaTimes, FaStar } from 'react-icons/fa';
import PageTransition from '../../components/PageTransition/PageTransition';
import SectionDivider from '../../components/SectionDivider/SectionDivider';
import videosData from '../../data/videos';
import { VIDEO_CATEGORIES } from '../../utils/constants';
import styles from './Videos.module.scss';

const VideoModal = ({ video, onClose }) => (
  <motion.div
    className={styles.modal}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    onClick={onClose}
  >
    <motion.div
      className={styles.modalContent}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.8, opacity: 0 }}
      transition={{ duration: 0.4 }}
      onClick={(e) => e.stopPropagation()}
    >
      <button className={styles.closeBtn} onClick={onClose}><FaTimes /></button>
      <div className={styles.videoFrame}>
        <iframe
          src={`${video.videoUrl}?autoplay=1&rel=0`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      <div className={styles.modalInfo}>
        <h3>{video.title}</h3>
        <p>{video.description}</p>
      </div>
    </motion.div>
  </motion.div>
);

const VideoCard = ({ video, onPlay }) => (
  <motion.div
    className={`${styles.card} ${video.featured ? styles.featured : ''}`}
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    whileHover={{ y: -8 }}
  >
    <div className={styles.thumbnail} onClick={() => onPlay(video)}>
      <img src={video.thumbnail} alt={video.title} loading="lazy" />
      <div className={styles.thumbOverlay} />
      <div className={styles.playBtn}>
        <motion.div
          className={styles.playBtnInner}
          whileHover={{ scale: 1.15 }}
        >
          <FaPlay />
        </motion.div>
      </div>
      <div className={styles.duration}>{video.duration}</div>
      {video.featured && (
        <div className={styles.featuredBadge}>
          <FaStar /> Featured
        </div>
      )}
    </div>
    <div className={styles.info}>
      <span className={styles.category}>{video.category}</span>
      <h3 className={styles.videoTitle}>{video.title}</h3>
      <p className={styles.subtitle}>{video.subtitle}</p>
      <span className={styles.date}>{video.date}</span>
    </div>
  </motion.div>
);

const Videos = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeVideo, setActiveVideo] = useState(null);

  const filtered = videosData.filter(
    (v) => activeCategory === 'All' || v.category === activeCategory
  );

  const featured = videosData.filter((v) => v.featured);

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
          <span className={styles.eyebrow}>Films & Highlights</span>
          <h1 className={styles.title}>The Videos</h1>
          <p className={styles.subtitle}>
            Moving moments captured forever in film
          </p>
        </motion.div>
      </section>

      <SectionDivider variant="mandala" />

      {/* Featured */}
      {featured.length > 0 && (
        <section className={styles.featuredSection}>
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <span className={styles.eyebrow2}>Must Watch</span>
              <h2 className={styles.sectionTitle}>Featured Films</h2>
            </div>
            <div className={styles.featuredGrid}>
              {featured.map((v) => (
                <VideoCard key={v.id} video={v} onPlay={setActiveVideo} />
              ))}
            </div>
          </div>
        </section>
      )}

      <SectionDivider variant="lotus" />

      {/* All Videos */}
      <section className={styles.allSection}>
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <span className={styles.eyebrow2}>All Films</span>
            <h2 className={styles.sectionTitle}>Complete Collection</h2>
          </div>

          {/* Filters */}
          <div className={styles.filters}>
            {VIDEO_CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`${styles.filter} ${activeCategory === cat ? styles.active : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className={styles.videosGrid}>
            {filtered.map((v) => (
              <VideoCard key={v.id} video={v} onPlay={setActiveVideo} />
            ))}
          </div>
        </div>
      </section>

      <SectionDivider variant="wave" />

      {/* Modal */}
      <AnimatePresence>
        {activeVideo && (
          <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
        )}
      </AnimatePresence>
    </PageTransition>
  );
};

export default Videos;

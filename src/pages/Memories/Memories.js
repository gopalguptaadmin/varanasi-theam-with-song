import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHeart, FaFire, FaStar, FaTimes, FaImages } from 'react-icons/fa';
import PageTransition from '../../components/PageTransition/PageTransition';
import SectionDivider from '../../components/SectionDivider/SectionDivider';
import memoriesData from '../../data/memories';
import { staggerContainer, staggerItem } from '../../animations/variants';
import styles from './Memories.module.scss';

const REACTION_MAP = {
  heart: { icon: FaHeart, label: '❤️' },
  fire: { icon: FaFire, label: '🔥' },
  star: { icon: FaStar, label: '⭐' },
};

const MemoryModal = ({ memory, onClose }) => {
  const [activeImg, setActiveImg] = useState(0);

  return (
    <motion.div
      className={styles.modal}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className={styles.modalContent}
        initial={{ scale: 0.85, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.85, opacity: 0, y: 40 }}
        transition={{ duration: 0.4 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className={styles.closeBtn} onClick={onClose}><FaTimes /></button>

        <div className={styles.modalGrid}>
          {/* Images */}
          <div className={styles.modalImgs}>
            {memory.photos?.length > 0 && (
              <>
                <div className={styles.mainImg}>
                  <motion.img
                    key={activeImg}
                    src={memory.photos[activeImg]}
                    alt={memory.title}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                {memory.photos.length > 1 && (
                  <div className={styles.thumbRow}>
                    {memory.photos.map((p, i) => (
                      <button key={i} className={`${styles.thumb} ${i === activeImg ? styles.active : ''}`} onClick={() => setActiveImg(i)}>
                        <img src={p} alt="" />
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>

          {/* Info */}
          <div className={styles.modalInfo}>
            <span className={styles.modalCategory}>{memory.category} · {memory.mood}</span>
            <h2 className={styles.modalTitle}>{memory.title}</h2>
            <span className={styles.modalDate}>{memory.date}</span>
            <p className={styles.modalStory}>{memory.story}</p>

            {/* Reactions */}
            <div className={styles.reactions}>
              {Object.entries(memory.reactions).map(([key, count]) => (
                <div key={key} className={styles.reactionItem}>
                  <span className={styles.reactionEmoji}>{REACTION_MAP[key]?.label}</span>
                  <span className={styles.reactionCount}>{count.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const MemoryCard = ({ memory, onClick }) => (
  <motion.div
    className={`${styles.card} ${memory.featured ? styles.featured : ''}`}
    variants={staggerItem}
    whileHover={{ y: -8, rotateY: 3 }}
    transition={{ duration: 0.3 }}
    onClick={() => onClick(memory)}
    style={{ transformStyle: 'preserve-3d' }}
  >
    {/* Photo */}
    {memory.photos?.[0] && (
      <div className={styles.cardImg}>
        <img src={memory.photos[0]} alt={memory.title} loading="lazy" />
        <div className={styles.cardImgOverlay} />
        {memory.photos.length > 1 && (
          <div className={styles.photoCount}>
            <FaImages /> {memory.photos.length}
          </div>
        )}
      </div>
    )}

    {/* Content */}
    <div className={styles.cardBody}>
      <div className={styles.cardMeta}>
        <span className={styles.cardCategory}>{memory.category}</span>
        <span className={styles.cardMood}>{memory.mood}</span>
      </div>
      <h3 className={styles.cardTitle}>{memory.title}</h3>
      <span className={styles.cardDate}>{memory.date}</span>
      <p className={styles.cardStory}>
        {memory.story.substring(0, 120)}...
      </p>

      {/* Reactions */}
      <div className={styles.cardReactions}>
        {Object.entries(memory.reactions).map(([key, count]) => (
          <span key={key} className={styles.reaction}>
            {REACTION_MAP[key]?.label} {count}
          </span>
        ))}
      </div>
    </div>

    {/* Gold shimmer */}
    <div className={styles.cardShimmer} />
  </motion.div>
);

const Memories = () => {
  const [activeMemory, setActiveMemory] = useState(null);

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
          <span className={styles.eyebrow}>Treasure Chest</span>
          <h1 className={styles.title}>Our Memories</h1>
          <p className={styles.subtitle}>
            The little moments that made us — forever saved
          </p>
        </motion.div>
      </section>

      <SectionDivider variant="mandala" />

      {/* Grid */}
      <section className={styles.memoriesSection}>
        <div className={styles.container}>
          <motion.div
            className={styles.grid}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {memoriesData.map((memory) => (
              <MemoryCard key={memory.id} memory={memory} onClick={setActiveMemory} />
            ))}
          </motion.div>
        </div>
      </section>

      <SectionDivider variant="lotus" />

      {/* Modal */}
      <AnimatePresence>
        {activeMemory && (
          <MemoryModal memory={activeMemory} onClose={() => setActiveMemory(null)} />
        )}
      </AnimatePresence>
    </PageTransition>
  );
};

export default Memories;

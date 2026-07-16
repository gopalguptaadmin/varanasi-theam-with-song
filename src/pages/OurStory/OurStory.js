import React from 'react';
import { motion } from 'framer-motion';
import PageTransition from '../../components/PageTransition/PageTransition';
import SectionDivider from '../../components/SectionDivider/SectionDivider';
import storiesData from '../../data/stories';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import styles from './OurStory.module.scss';

const StoryCard = ({ story, index }) => {
  const ref = useScrollReveal({
    from: { opacity: 0, x: story.align === 'left' ? -80 : 80 },
    to: { opacity: 1, x: 0 },
    duration: 1,
  });

  const isLeft = story.align === 'left';

  return (
    <div
      ref={ref}
      className={`${styles.storyItem} ${isLeft ? styles.left : styles.right} ${story.featured ? styles.featured : ''}`}
    >
      {/* Image */}
      <motion.div
        className={styles.storyImage}
        whileHover={{ scale: 1.03 }}
        transition={{ duration: 0.4 }}
      >
        <img src={story.photo} alt={story.title} loading="lazy" />
        <div className={styles.imageOverlay} />
        <div className={styles.chapterBadge}>{story.chapter}</div>
      </motion.div>

      {/* Content */}
      <div className={styles.storyContent}>
        <span className={styles.storyDate}>{story.date}</span>
        <h2 className={styles.storyTitle}>{story.title}</h2>
        <p className={styles.storyText}>{story.description}</p>
        <blockquote className={styles.storyQuote}>{story.quote}</blockquote>
      </div>

      {/* Timeline dot */}
      <div className={styles.timelineDot}>
        <div className={styles.dotInner} />
      </div>
    </div>
  );
};

const OurStory = () => {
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
          <span className={styles.eyebrow}>Love Story</span>
          <h1 className={styles.title}>Our Story</h1>
          <p className={styles.subtitle}>
            A tale woven in the golden threads of fate, set against the eternal backdrop of Kashi.
          </p>
          <div className={styles.headerOrnament}>
            <span className={styles.ornamentLine} />
            <span className={styles.ornamentSymbol}>❤</span>
            <span className={styles.ornamentLine} />
          </div>
        </motion.div>
      </section>

      <SectionDivider variant="mandala" />

      {/* Timeline Stories */}
      <section className={styles.storiesSection}>
        <div className={styles.container}>
          {/* Center timeline line */}
          <div className={styles.timelineLine} />

          {storiesData.map((story, i) => (
            <StoryCard key={story.id} story={story} index={i} />
          ))}
        </div>
      </section>

      <SectionDivider variant="lotus" />
    </PageTransition>
  );
};

export default OurStory;

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaMapMarkerAlt, FaClock, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import PageTransition from '../../components/PageTransition/PageTransition';
import SectionDivider from '../../components/SectionDivider/SectionDivider';
import timelineData from '../../data/timeline';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import styles from './Timeline.module.scss';

const TimelineEvent = ({ event, index }) => {
  const [expanded, setExpanded] = useState(false);
  const [activeImg, setActiveImg] = useState(0);
  const isLeft = index % 2 === 0;

  const ref = useScrollReveal({
    from: { opacity: 0, x: isLeft ? -60 : 60, y: 20 },
    to: { opacity: 1, x: 0, y: 0 },
    duration: 0.9,
    delay: 0.1,
  });

  return (
    <div
      ref={ref}
      className={`${styles.event} ${isLeft ? styles.left : styles.right} ${event.featured ? styles.featured : ''}`}
    >
      {/* Card */}
      <div className={styles.card}>
        {/* Icon Badge */}
        <div className={styles.iconBadge} style={{ background: event.color }}>
          {event.icon}
        </div>

        {/* Header */}
        <div className={styles.cardHeader}>
          <div>
            <span className={styles.eventDate}>{event.date}</span>
            <h3 className={styles.eventTitle}>{event.title}</h3>
            <p className={styles.eventSubtitle}>{event.subtitle}</p>
          </div>
          <button
            className={styles.expandBtn}
            onClick={() => setExpanded(!expanded)}
            aria-label={expanded ? 'Collapse' : 'Expand'}
          >
            {expanded ? <FaChevronUp /> : <FaChevronDown />}
          </button>
        </div>

        {/* Meta */}
        <div className={styles.meta}>
          <span><FaClock /> {event.time}</span>
          <span><FaMapMarkerAlt /> {event.location}</span>
        </div>

        {/* Description (always visible) */}
        <p className={styles.desc}>{event.description.substring(0, 150)}...</p>

        {/* Expanded Content */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              className={styles.expandedContent}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <p className={styles.fullDesc}>{event.description}</p>

              {/* Images */}
              {event.images?.length > 0 && (
                <div className={styles.imagesSection}>
                  <div className={styles.mainImage}>
                    <motion.img
                      key={activeImg}
                      src={event.images[activeImg]}
                      alt={event.title}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.4 }}
                      loading="lazy"
                    />
                  </div>
                  {event.images.length > 1 && (
                    <div className={styles.thumbRow}>
                      {event.images.map((img, i) => (
                        <button
                          key={i}
                          className={`${styles.thumb} ${i === activeImg ? styles.active : ''}`}
                          onClick={() => setActiveImg(i)}
                        >
                          <img src={img} alt="" loading="lazy" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Center node */}
      <div className={styles.node}>
        <div className={styles.nodeInner} style={{ background: event.color }} />
      </div>
    </div>
  );
};

const Timeline = () => {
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
          <span className={styles.eyebrow}>Celebrations</span>
          <h1 className={styles.title}>Wedding Timeline</h1>
          <p className={styles.subtitle}>
            Every moment on the journey from meeting to forever
          </p>
        </motion.div>
      </section>

      <SectionDivider variant="mandala" />

      {/* Timeline */}
      <section className={styles.timelineSection}>
        <div className={styles.container}>
          <div className={styles.line} />
          {timelineData.map((event, i) => (
            <TimelineEvent key={event.id} event={event} index={i} />
          ))}
        </div>
      </section>

      <SectionDivider variant="lotus" />
    </PageTransition>
  );
};

export default Timeline;

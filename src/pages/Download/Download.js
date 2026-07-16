import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaDownload, FaImage, FaVideo, FaEnvelope, FaBookOpen, FaCheck } from 'react-icons/fa';
import PageTransition from '../../components/PageTransition/PageTransition';
import SectionDivider from '../../components/SectionDivider/SectionDivider';
import { staggerContainer, staggerItem } from '../../animations/variants';
import styles from './Download.module.scss';

const downloadItems = [
  {
    id: 'photos',
    icon: FaImage,
    title: 'Wedding Photos',
    subtitle: 'Complete Photo Collection',
    description: 'Download the full high-resolution wedding photo album — over 200 precious moments captured forever.',
    size: '1.2 GB',
    format: 'ZIP · JPEG',
    color: '#D4AF37',
    href: '#',
  },
  {
    id: 'videos',
    icon: FaVideo,
    title: 'Wedding Videos',
    subtitle: 'Cinematic Highlights Reel',
    description: 'Full ceremony videos, candid moments, and the professionally edited highlights reel in HD quality.',
    size: '4.8 GB',
    format: 'ZIP · MP4 1080p',
    color: '#7B001C',
    href: '#',
  },
  {
    id: 'invitation',
    icon: FaEnvelope,
    title: 'Invitation Card',
    subtitle: 'Digital Invitation',
    description: 'Beautiful digital wedding invitation card in print-ready quality. Share with loved ones digitally.',
    size: '5.4 MB',
    format: 'PDF · Print-ready',
    color: '#4B1248',
    href: '#',
  },
  {
    id: 'album',
    icon: FaBookOpen,
    title: 'Photo Album',
    subtitle: 'Curated Story Book',
    description: 'A beautifully curated photo album PDF — perfect for printing as a keepsake or sharing digitally.',
    size: '28 MB',
    format: 'PDF · A4',
    color: '#8B6914',
    href: '#',
  },
];

const DownloadCard = ({ item }) => {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => setDownloading(false), 2500);
  };

  return (
    <motion.div
      className={styles.card}
      variants={staggerItem}
      whileHover={{ y: -8 }}
      style={{ '--accent-color': item.color }}
    >
      <div className={styles.cardGlow} />
      <div className={styles.iconWrapper}>
        <item.icon className={styles.icon} />
      </div>
      <div className={styles.cardBody}>
        <h3 className={styles.cardTitle}>{item.title}</h3>
        <span className={styles.cardSubtitle}>{item.subtitle}</span>
        <p className={styles.cardDesc}>{item.description}</p>
        <div className={styles.cardMeta}>
          <span className={styles.metaBadge}>{item.size}</span>
          <span className={styles.metaBadge}>{item.format}</span>
        </div>
      </div>
      <button
        className={`${styles.downloadBtn} ${downloading ? styles.downloading : ''}`}
        onClick={handleDownload}
        disabled={downloading}
      >
        {downloading ? (
          <>
            <FaCheck className={styles.checkIcon} />
            Ready!
          </>
        ) : (
          <>
            <FaDownload />
            Download
          </>
        )}
      </button>
    </motion.div>
  );
};

const Download = () => {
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
          <span className={styles.eyebrow}>Memories to Keep</span>
          <h1 className={styles.title}>Download Gallery</h1>
          <p className={styles.subtitle}>
            Take a piece of our love story home with you
          </p>
        </motion.div>
      </section>

      <SectionDivider variant="mandala" />

      {/* Notice */}
      <section className={styles.noticeSection}>
        <div className={styles.container}>
          <motion.div
            className={styles.notice}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <span className={styles.noticeIcon}>🔐</span>
            <p>
              Downloads are available for family and guests only. 
              These files are for personal use and memories. 
              Please respect the privacy of the couple and family.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Download Cards */}
      <section className={styles.downloadsSection}>
        <div className={styles.container}>
          <motion.div
            className={styles.grid}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {downloadItems.map((item) => (
              <DownloadCard key={item.id} item={item} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Instructions */}
      <section className={styles.instructionsSection}>
        <div className={styles.container}>
          <motion.div
            className={styles.instructionsCard}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className={styles.instrTitle}>How to Download</h2>
            <div className={styles.steps}>
              {[
                { num: '01', text: 'Click the Download button on the card you want' },
                { num: '02', text: 'The file will begin downloading to your device' },
                { num: '03', text: 'Extract ZIP files using WinRAR, 7-Zip, or macOS Archive Utility' },
                { num: '04', text: 'Open PDF files with Adobe Acrobat Reader or any PDF viewer' },
              ].map((step) => (
                <div key={step.num} className={styles.step}>
                  <span className={styles.stepNum}>{step.num}</span>
                  <span className={styles.stepText}>{step.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <SectionDivider variant="lotus" />
    </PageTransition>
  );
};

export default Download;

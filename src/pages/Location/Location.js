import React from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaDirections, FaCar, FaTrain, FaPlane, FaHotel } from 'react-icons/fa';
import PageTransition from '../../components/PageTransition/PageTransition';
import SectionDivider from '../../components/SectionDivider/SectionDivider';
import weddingData from '../../data/weddingData';
import { staggerContainer, staggerItem } from '../../animations/variants';
import styles from './Location.module.scss';

const travelInfo = [
  { icon: FaPlane, title: 'By Air', text: 'Lal Bahadur Shastri International Airport (VNS), 25 km from venue. Taxis and prepaid cabs available 24/7.' },
  { icon: FaTrain, title: 'By Train', text: 'Varanasi Junction (BSB) is 5 km from the venue. Auto-rickshaws, e-rickshaws, and taxis are readily available.' },
  { icon: FaCar, title: 'By Road', text: 'Well-connected by NH-2, NH-7, and NH-31. Ample parking near Dashashwamedh Ghat Road.' },
  { icon: FaHotel, title: 'Stay Nearby', text: 'Hotel Taj Ganges, Radisson Hotel, BrijRama Palace — all within 3 km of the venue.' },
];

const Location = () => {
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
          <span className={styles.eyebrow}>Venue</span>
          <h1 className={styles.title}>Find Us Here</h1>
          <p className={styles.subtitle}>
            On the sacred banks of the Ganga, in the eternal city of Kashi
          </p>
        </motion.div>
      </section>

      <SectionDivider variant="mandala" />

      {/* Venue Info */}
      <section className={styles.venueSection}>
        <div className={styles.container}>
          <motion.div
            className={styles.venueCard}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className={styles.venueInfo}>
              <span className={styles.venueBadge}>
                <FaMapMarkerAlt /> Main Venue
              </span>
              <h2 className={styles.venueName}>{weddingData.wedding.venue}</h2>
              <p className={styles.venueAddress}>{weddingData.wedding.venueAddress}</p>
              <div className={styles.venueDetails}>
                <div className={styles.venueDetail}>
                  <span className={styles.detailLabel}>Date</span>
                  <span className={styles.detailValue}>February 14, 2025</span>
                </div>
                <div className={styles.venueDetail}>
                  <span className={styles.detailLabel}>Time</span>
                  <span className={styles.detailValue}>{weddingData.wedding.time}</span>
                </div>
                <div className={styles.venueDetail}>
                  <span className={styles.detailLabel}>Dress Code</span>
                  <span className={styles.detailValue}>Traditional / Semi-Formal</span>
                </div>
              </div>
              <a
                href={`https://maps.google.com/maps?q=${encodeURIComponent(weddingData.wedding.venueAddress)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.directionsBtn}
              >
                <FaDirections />
                Get Directions
              </a>
            </div>

            {/* Map */}
            <div className={styles.mapWrapper}>
              <iframe
                src={weddingData.wedding.venueMapUrl}
                title="Wedding Venue Map"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className={styles.mapOverlay} />
            </div>
          </motion.div>
        </div>
      </section>

      <SectionDivider variant="lotus" />

      {/* Events Venues */}
      <section className={styles.eventsSection}>
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <span className={styles.eyebrow}>All Ceremonies</span>
            <h2 className={styles.sectionTitle}>Event Locations</h2>
          </div>

          <motion.div
            className={styles.eventsGrid}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {weddingData.events.map((event) => (
              <motion.div
                key={event.name}
                className={styles.eventItem}
                variants={staggerItem}
                whileHover={{ y: -6 }}
              >
                <div className={styles.eventDot} style={{ background: event.color }} />
                <div>
                  <h3 className={styles.eventName}>{event.name}</h3>
                  <p className={styles.eventDate}>{event.date} · {event.time}</p>
                  <p className={styles.eventVenue}><FaMapMarkerAlt /> {event.venue}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Travel */}
      <section className={styles.travelSection}>
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <span className={styles.eyebrow}>Getting There</span>
            <h2 className={styles.sectionTitle}>How to Reach Us</h2>
          </div>

          <motion.div
            className={styles.travelGrid}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {travelInfo.map((info) => (
              <motion.div
                key={info.title}
                className={styles.travelCard}
                variants={staggerItem}
              >
                <info.icon className={styles.travelIcon} />
                <h3 className={styles.travelTitle}>{info.title}</h3>
                <p className={styles.travelText}>{info.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <SectionDivider variant="wave" />
    </PageTransition>
  );
};

export default Location;

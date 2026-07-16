import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPaperPlane, FaHeart, FaUser } from 'react-icons/fa';
import PageTransition from '../../components/PageTransition/PageTransition';
import SectionDivider from '../../components/SectionDivider/SectionDivider';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { generateId } from '../../utils/helpers';
import { staggerContainer, staggerItem } from '../../animations/variants';
import styles from './GuestWishesPage.module.scss';

const WishCard = ({ wish }) => (
  <motion.div
    className={styles.wishCard}
    variants={staggerItem}
    whileHover={{ y: -6, scale: 1.01 }}
    transition={{ duration: 0.3 }}
  >
    <div className={styles.wishHeader}>
      <div className={styles.wishAvatar}>
        <FaUser />
        <div className={styles.wishAvatarRing} />
      </div>
      <div>
        <h3 className={styles.wishName}>{wish.name}</h3>
        <span className={styles.wishDate}>{wish.date}</span>
      </div>
      {wish.relation && (
        <span className={styles.wishRelation}>{wish.relation}</span>
      )}
    </div>
    <p className={styles.wishMessage}>{wish.message}</p>
    <div className={styles.wishFooter}>
      <FaHeart className={styles.wishHeart} />
    </div>
    {/* Decorative */}
    <div className={styles.wishDecor} />
  </motion.div>
);

const GuestWishesPage = () => {
  const [wishes, setWishes] = useLocalStorage('wedding_wishes', [
    {
      id: 'default1',
      name: 'Priya Sharma',
      relation: 'Elder Sister',
      message: 'Dear Rahul and Anjali, may your love be as eternal as the Ganga, as warm as the Aarti flames, and as beautiful as the golden sunrise over the ghats. Wishing you both a lifetime of joy and togetherness! ❤️',
      date: 'February 14, 2025',
    },
    {
      id: 'default2',
      name: 'Vikram Singh',
      relation: 'Elder Brother',
      message: 'To my dearest Anjali and Rahul — you two are proof that the universe conspires in favor of love. May every day of your married life be more beautiful than the last. Bahut bahut congratulations! 🎉',
      date: 'February 14, 2025',
    },
    {
      id: 'default3',
      name: 'Smt. Sunita Sharma',
      relation: "Groom's Mother",
      message: 'Anjali beta, you are the daughter I always prayed for. Welcome to our family with all our heart and soul. May God bless you both with every happiness. 🙏',
      date: 'February 14, 2025',
    },
  ]);

  const [formData, setFormData] = useState({ name: '', relation: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.message.trim()) newErrors.message = 'Please write a wish';
    if (formData.message.trim().length < 10) newErrors.message = 'Wish must be at least 10 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const newWish = {
      id: generateId(),
      name: formData.name.trim(),
      relation: formData.relation.trim(),
      message: formData.message.trim(),
      date: new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }),
    };

    setWishes((prev) => [newWish, ...prev]);
    setFormData({ name: '', relation: '', message: '' });
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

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
          <span className={styles.eyebrow}>Guestbook</span>
          <h1 className={styles.title}>Guest Wishes</h1>
          <p className={styles.subtitle}>
            Leave your love, blessings, and prayers for the happy couple
          </p>
        </motion.div>
      </section>

      <SectionDivider variant="mandala" />

      {/* Form */}
      <section className={styles.formSection}>
        <div className={styles.container}>
          <motion.div
            className={styles.formCard}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className={styles.formHeader}>
              <span className={styles.diya}>🪔</span>
              <h2 className={styles.formTitle}>Leave Your Blessing</h2>
              <p className={styles.formSub}>Your words will be treasured forever</p>
            </div>

            <AnimatePresence>
              {isSubmitted && (
                <motion.div
                  className={styles.successMsg}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  🎉 Your wish has been saved! Thank you for your blessings.
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formRow}>
                <div className={styles.inputGroup}>
                  <label className={styles.label}>Your Name *</label>
                  <div className={styles.inputWrapper}>
                    <FaUser className={styles.inputIcon} />
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your full name"
                      className={`${styles.input} ${errors.name ? styles.error : ''}`}
                      maxLength={60}
                    />
                  </div>
                  {errors.name && <span className={styles.errorMsg}>{errors.name}</span>}
                </div>

                <div className={styles.inputGroup}>
                  <label className={styles.label}>Your Relation</label>
                  <input
                    type="text"
                    value={formData.relation}
                    onChange={(e) => setFormData({ ...formData, relation: e.target.value })}
                    placeholder="Friend, Family, Colleague..."
                    className={styles.input}
                    maxLength={40}
                  />
                </div>
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.label}>Your Wish / Blessing *</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Write your heartfelt wishes for Rahul & Anjali..."
                  className={`${styles.textarea} ${errors.message ? styles.error : ''}`}
                  rows={5}
                  maxLength={500}
                />
                <div className={styles.charCount}>
                  {formData.message.length}/500
                </div>
                {errors.message && <span className={styles.errorMsg}>{errors.message}</span>}
              </div>

              <button type="submit" className={styles.submitBtn}>
                <FaPaperPlane />
                Send Blessing
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      <SectionDivider variant="lotus" />

      {/* Wishes Grid */}
      <section className={styles.wishesSection}>
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <span className={styles.eyebrow}>All Blessings</span>
            <h2 className={styles.sectionTitle}>
              {wishes.length} Wishes & Counting
            </h2>
          </div>

          <motion.div
            className={styles.wishesGrid}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {wishes.map((wish) => (
              <WishCard key={wish.id} wish={wish} />
            ))}
          </motion.div>
        </div>
      </section>

      <SectionDivider variant="wave" />
    </PageTransition>
  );
};

export default GuestWishesPage;

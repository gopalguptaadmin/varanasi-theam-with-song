import React from 'react';
import { motion } from 'framer-motion';
import { defaultPageTransition } from '../../animations/transitions';
import styles from './PageTransition.module.scss';

const PageTransition = ({ children, className = '' }) => {
  return (
    <motion.div
      className={`${styles.page} ${className}`}
      {...defaultPageTransition}
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;

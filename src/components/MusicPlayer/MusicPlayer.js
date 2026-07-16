import React, { useState } from 'react';
import { FaPlay, FaPause, FaVolumeUp, FaVolumeMute, FaMusic, FaChevronDown } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { useMusicPlayer } from '../../hooks/useMusicPlayer';
import styles from './MusicPlayer.module.scss';

const MusicPlayer = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { isPlaying, volume, currentTrack, tracks, togglePlay, changeVolume, nextTrack, prevTrack } = useMusicPlayer();

  return (
    <div className={styles.player}>
      {/* Toggle Button */}
      <button
        className={`${styles.toggle} ${isPlaying ? styles.playing : ''}`}
        onClick={() => setIsExpanded(!isExpanded)}
        aria-label="Music player"
      >
        <FaMusic className={styles.musicIcon} />
        {isPlaying && (
          <div className={styles.bars}>
            <span />
            <span />
            <span />
            <span />
          </div>
        )}
      </button>

      {/* Expanded Panel */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            className={styles.panel}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            <div className={styles.panelHeader}>
              <FaMusic />
              <span>Wedding Music</span>
              <button onClick={() => setIsExpanded(false)} className={styles.closeBtn}>
                <FaChevronDown />
              </button>
            </div>

            {/* Track Info */}
            <div className={styles.trackInfo}>
              <div className={styles.disc}>ॐ</div>
              <div>
                <div className={styles.trackName}>{tracks[0]?.title}</div>
                <div className={styles.trackLabel}>Now Playing · Loop</div>
              </div>
            </div>

            {/* Controls */}
            <div className={styles.controls}>
              <button
                onClick={togglePlay}
                className={`${styles.playBtn} ${isPlaying ? styles.pause : ''}`}
                aria-label={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <FaPause /> : <FaPlay />}
              </button>
            </div>

            {/* Volume */}
            <div className={styles.volume}>
              <button
                className={styles.volBtn}
                onClick={() => changeVolume(volume > 0 ? 0 : 0.4)}
              >
                {volume > 0 ? <FaVolumeUp /> : <FaVolumeMute />}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={(e) => changeVolume(parseFloat(e.target.value))}
                className={styles.slider}
              />
            </div>

            <p className={styles.note}>Varanasi · Sacred Sounds</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MusicPlayer;

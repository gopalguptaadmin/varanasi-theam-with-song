import React, { createContext, useState, useRef, useCallback, useEffect } from 'react';
import aajSajeya from '../data/Aaj-Sajeya.mp3';

export const MusicContext = createContext(null);

export const MusicProvider = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.4);
  const audioRef = useRef(null);
  const pendingAutoPlay = useRef(false);

  const tracks = [
    { title: 'Aaj Sajeya', src: aajSajeya },
  ];

  const togglePlay = useCallback(() => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {
        setIsPlaying(false);
      });
    }
  }, [isPlaying]);

  // Called immediately on login (while browser user-gesture is still active)
  const startPlaying = useCallback(() => {
    if (!audioRef.current || isPlaying) return;
    audioRef.current.play().then(() => {
      setIsPlaying(true);
      pendingAutoPlay.current = false;
    }).catch(() => {
      // Browser blocked autoplay (strict policy in fresh sessions).
      // Mark as pending — will play on the next user interaction.
      pendingAutoPlay.current = true;
    });
  }, [isPlaying]);

  // Retry autoplay on the next user interaction if the first attempt was blocked.
  useEffect(() => {
    const retry = () => {
      if (!pendingAutoPlay.current || !audioRef.current) return;
      pendingAutoPlay.current = false;
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    };
    document.addEventListener('click', retry);
    document.addEventListener('keydown', retry);
    document.addEventListener('touchstart', retry);
    return () => {
      document.removeEventListener('click', retry);
      document.removeEventListener('keydown', retry);
      document.removeEventListener('touchstart', retry);
    };
  }, []);

  const changeVolume = useCallback((newVolume) => {
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  }, []);

  const nextTrack = useCallback(() => {}, []);
  const prevTrack = useCallback(() => {}, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  return (
    <MusicContext.Provider value={{
      isPlaying,
      volume,
      currentTrack: 0,
      tracks,
      audioRef,
      togglePlay,
      startPlaying,
      changeVolume,
      nextTrack,
      prevTrack,
    }}>
      {children}
      <audio
        ref={audioRef}
        src={tracks[0].src}
        loop={true}
        preload="auto"
      />
    </MusicContext.Provider>
  );
};

import React, { createContext, useContext, useState, useRef, useEffect } from 'react';

interface AudioContextType {
  isPlaying: boolean;
  togglePlay: () => void;
  playTrack: (trackId: string) => void;
  currentTrackId: string | null;
  volume: number;
  setVolume: (volume: number) => void;
  currentTime: number;
  duration: number;
  seek: (time: number) => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackId, setCurrentTrackId] = useState<string | null>(null);
  const [volume, setVolume] = useState(0.7);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Local rain sound URL (fallback to remote if local fails)
  const RAIN_SOUND_URL = '/rain-01.mp3';
  const FALLBACK_SOUND_URL = 'https://www.soundjay.com/nature/rain-01.mp3';

  useEffect(() => {
    const audio = new Audio(RAIN_SOUND_URL);
    audio.loop = true;
    audio.volume = volume;
    audioRef.current = audio;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);

    // Handle potential error if local file doesn't exist
    audio.onerror = () => {
      console.warn("Local rain-01.mp3 not found, falling back to remote URL.");
      audio.src = FALLBACK_SOUND_URL;
    };

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(err => {
        console.error("Playback failed:", err);
        if (audioRef.current) {
          audioRef.current.src = FALLBACK_SOUND_URL;
          audioRef.current.play().catch(e => console.error("Fallback playback failed:", e));
        }
      });
    }
    setIsPlaying(!isPlaying);
  };

  const playTrack = (trackId: string) => {
    if (!audioRef.current) return;
    
    setCurrentTrackId(trackId);
    
    if (!isPlaying) {
      audioRef.current.play().catch(err => console.error("Playback failed:", err));
      setIsPlaying(true);
    } else if (currentTrackId === trackId) {
      togglePlay();
    }
  };

  const seek = (time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  return (
    <AudioContext.Provider value={{ 
      isPlaying, 
      togglePlay, 
      playTrack, 
      currentTrackId, 
      volume, 
      setVolume,
      currentTime,
      duration,
      seek
    }}>
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};

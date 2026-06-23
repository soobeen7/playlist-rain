import React from 'react';
import { Shuffle, SkipBack, Play, Pause, SkipForward, Repeat, Volume2, ListMusic, Maximize2, Heart } from 'lucide-react';
import { FEATURED_TRACK } from '../constants';
import { useAudio } from '../context/AudioContext';

export const Player: React.FC = () => {
  const { isPlaying, togglePlay, volume, setVolume, currentTime, duration, seek } = useAudio();

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVolume(parseFloat(e.target.value));
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    seek(parseFloat(e.target.value));
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <footer className="fixed bottom-0 left-0 w-full z-50 h-24 bg-surface-container-lowest/80 backdrop-blur-xl shadow-[0_-8px_32px_rgba(44,51,56,0.06)] px-12 flex items-center justify-between pb-safe">
      <div className="flex items-center space-x-4 w-1/3">
        <div className="w-14 h-14 rounded-xl overflow-hidden shadow-sm group relative">
          <img 
            src={FEATURED_TRACK.coverUrl} 
            alt="Now Playing" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="flex flex-col">
          <span className="font-serif italic text-lg text-primary leading-tight">{FEATURED_TRACK.title}</span>
          <span className="text-[10px] font-bold text-on-surface-variant tracking-widest uppercase">Now Playing</span>
        </div>
        <Heart className="w-5 h-5 text-primary fill-primary ml-2 cursor-pointer" />
      </div>

      <div className="flex flex-col items-center space-y-2 flex-1 max-w-md px-12">
        <div className="flex items-center space-x-8">
          <Shuffle className="w-5 h-5 text-on-surface-variant cursor-pointer hover:text-primary transition-colors" />
          <SkipBack className="w-6 h-6 text-primary cursor-pointer hover:scale-110 transition-transform" />
          <div 
            onClick={togglePlay}
            className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-on-primary cursor-pointer hover:opacity-90 shadow-lg shadow-primary/20 transition-all active:scale-95"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 fill-on-primary" />
            ) : (
              <Play className="w-6 h-6 fill-on-primary" />
            )}
          </div>
          <SkipForward className="w-6 h-6 text-primary cursor-pointer hover:scale-110 transition-transform" />
          <Repeat className="w-5 h-5 text-on-surface-variant cursor-pointer hover:text-primary transition-colors" />
        </div>
        <div className="w-full flex items-center space-x-3">
          <span className="text-[10px] font-bold text-on-surface-variant">{formatTime(currentTime)}</span>
          <div className="flex-1 h-1 bg-surface-container-high rounded-full relative overflow-hidden cursor-pointer group">
            <input 
              type="range" 
              min="0" 
              max={duration || 0} 
              step="0.1" 
              value={currentTime} 
              onChange={handleSeek}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            <div 
              className="absolute top-0 left-0 h-full bg-primary rounded-full transition-all" 
              style={{ width: `${(currentTime / (duration || 1)) * 100}%` }}
            ></div>
          </div>
          <span className="text-[10px] font-bold text-on-surface-variant">{formatTime(duration)}</span>
        </div>
      </div>

      <div className="hidden sm:flex items-center justify-end space-x-6 w-1/3">
        <div className="flex items-center space-x-2 group">
          <Volume2 className="w-5 h-5 text-on-surface-variant" />
          <div className="w-24 h-1 bg-surface-container-high rounded-full overflow-hidden relative">
            <input 
              type="range" 
              min="0" 
              max="1" 
              step="0.01" 
              value={volume} 
              onChange={handleVolumeChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            <div 
              className="h-full bg-primary transition-all" 
              style={{ width: `${volume * 100}%` }}
            ></div>
          </div>
        </div>
        <ListMusic className="w-5 h-5 text-on-surface-variant cursor-pointer hover:text-primary" />
        <Maximize2 className="w-5 h-5 text-on-surface-variant cursor-pointer hover:text-primary" />
      </div>
    </footer>
  );
};

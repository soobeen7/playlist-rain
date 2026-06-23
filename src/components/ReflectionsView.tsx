import React from 'react';
import { Play, Pause, MoreHorizontal, Mic } from 'lucide-react';
import { FEATURED_TRACK, RECENT_TRACKS, JOURNAL_ENTRIES } from '../constants';
import { motion } from 'motion/react';
import { useAudio } from '../context/AudioContext';

export const ReflectionsView: React.FC = () => {
  const { isPlaying, playTrack, currentTrackId } = useAudio();

  return (
    <div className="max-w-6xl mx-auto px-8 py-12">
      <div className="mb-16">
        <div className="flex items-center space-x-4 mb-4">
          <span className="text-6xl font-serif italic text-primary opacity-20">2024</span>
          <div className="h-[1px] flex-1 bg-surface-container-high"></div>
        </div>
        <h2 className="text-5xl font-serif text-on-surface leading-tight mb-2">Sonic Reflections</h2>
        <p className="text-on-surface-variant max-w-lg">A chronicle of quiet moments, captured through sound and transcribed into thought.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-16">
        <motion.article 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:col-span-8 bg-surface-container-lowest rounded-2xl p-8 transition-all hover:scale-[1.01] flex flex-col justify-between min-h-[400px] shadow-sm"
        >
          <div>
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-xs font-bold text-primary tracking-widest mb-1 uppercase">{FEATURED_TRACK.mood}</p>
                <h3 className="text-3xl font-serif text-on-surface italic">{FEATURED_TRACK.title}</h3>
              </div>
              <span className="text-xs text-on-surface-variant px-3 py-1 bg-surface-container-low rounded-full">{FEATURED_TRACK.date}</span>
            </div>
            <p className="text-lg font-serif text-on-surface-variant leading-relaxed mb-8 italic">
              {FEATURED_TRACK.description}
            </p>
          </div>
          <div className="flex items-end justify-between">
            <div className="w-2/3 h-16 bg-tertiary-container/30 rounded-lg flex items-center px-4 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-around px-2 opacity-40">
                {FEATURED_TRACK.waveform?.map((h, i) => (
                  <div key={i} className="w-1 bg-primary rounded-full" style={{ height: `${h}%` }}></div>
                ))}
              </div>
              <span className="text-[10px] font-bold text-primary-dim uppercase tracking-tighter z-10">4:32 MIN • AMBIENT</span>
            </div>
            <button 
              onClick={() => playTrack(FEATURED_TRACK.id)}
              className="bg-primary text-on-primary p-4 rounded-full shadow-lg hover:opacity-90 active:scale-95 transition-all"
            >
              {isPlaying && currentTrackId === FEATURED_TRACK.id ? (
                <Pause className="w-6 h-6 fill-on-primary" />
              ) : (
                <Play className="w-6 h-6 fill-on-primary" />
              )}
            </button>
          </div>
        </motion.article>

        <motion.article 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="md:col-span-4 bg-surface-container-low rounded-2xl p-6 flex flex-col h-full shadow-sm"
        >
          <div className="w-full h-48 rounded-xl mb-6 overflow-hidden">
            <img 
              src={RECENT_TRACKS.coverUrl} 
              alt="Entry" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <p className="text-xs font-bold text-secondary tracking-widest mb-1 uppercase">{RECENT_TRACKS.mood}</p>
          <h3 className="text-xl font-serif text-on-surface italic mb-4">{RECENT_TRACKS.title}</h3>
          <p className="text-sm text-on-surface-variant line-clamp-3 mb-6">
            {RECENT_TRACKS.description}
          </p>
          <div className="mt-auto flex items-center justify-between pt-4 border-t border-outline-variant/15">
            <span className="text-xs text-on-surface-variant">{RECENT_TRACKS.date}</span>
            <MoreHorizontal className="text-primary w-5 h-5 cursor-pointer" />
          </div>
        </motion.article>
      </div>

      <div className="mb-12">
        <h3 className="text-2xl font-serif text-on-surface mb-8">Archive Logs</h3>
        <div className="space-y-4">
          {JOURNAL_ENTRIES.map((entry, i) => (
            <motion.div 
              key={entry.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group flex items-center space-x-6 p-4 bg-surface-container-lowest rounded-2xl hover:bg-primary-container/10 transition-all cursor-pointer border border-transparent hover:border-primary/10"
            >
              <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                <img 
                  src={entry.coverUrl} 
                  alt={entry.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-[10px] font-bold text-primary uppercase tracking-widest">{entry.mood}</span>
                  <span className="text-[10px] text-on-surface-variant">•</span>
                  <span className="text-[10px] text-on-surface-variant">{entry.date}</span>
                </div>
                <h4 className="text-lg font-serif text-on-surface truncate">{entry.title}</h4>
                <p className="text-sm text-on-surface-variant truncate italic">{entry.description}</p>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-xs font-mono text-on-surface-variant">{entry.duration}</span>
                <button 
                  onClick={() => playTrack(entry.id)}
                  className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-primary hover:bg-primary hover:text-on-primary transition-all"
                >
                  {isPlaying && currentTrackId === entry.id ? (
                    <Pause className="w-4 h-4 fill-current" />
                  ) : (
                    <Play className="w-4 h-4 fill-current" />
                  )}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <motion.article 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="md:col-span-5 bg-surface-container-highest rounded-2xl p-8 transition-all hover:bg-surface-container-lowest shadow-sm"
        >
          <div className="flex items-center space-x-2 mb-6">
            <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse"></span>
            <span className="text-[10px] font-bold text-on-surface-variant tracking-widest uppercase">Mood: Melancholy</span>
          </div>
          <h3 className="text-2xl font-serif text-on-surface mb-4 leading-tight">Wind Through Pine Needles</h3>
          <p className="text-sm text-on-surface-variant leading-relaxed italic">
            "The sound isn't a whistle, it's a breath. A long, drawn-out sigh from the forest. I felt very small today, but not in a bad way. Just... part of the texture."
          </p>
        </motion.article>

        <motion.article 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="md:col-span-7 bg-secondary-container/40 rounded-2xl p-8 flex space-x-6 items-center shadow-sm"
        >
          <div className="flex-1">
            <p className="text-xs font-bold text-secondary tracking-widest mb-2 uppercase">URBAN HUM</p>
            <h3 className="text-2xl font-serif text-on-surface mb-2 italic">Subway Harmonics</h3>
            <p className="text-sm text-on-surface-variant mb-6">The screech of the tracks at Union Square actually hit a perfect F-sharp today. A brutalist lullaby.</p>
            <div className="flex items-center space-x-4">
              <button className="bg-surface-container-lowest text-primary text-xs font-bold py-2 px-6 rounded-full border border-primary/10 hover:bg-primary hover:text-on-primary transition-all">Listen</button>
              <span className="text-[10px] text-on-surface-variant">12:04 PM • 08.10.23</span>
            </div>
          </div>
          <div className="hidden sm:block w-32 h-32 rounded-full bg-white/50 backdrop-blur p-1 shadow-inner">
            <img 
              src="https://images.unsplash.com/photo-1477332552946-cfb384aeaf1c?q=80&w=400&auto=format&fit=crop" 
              alt="Urban" 
              className="w-full h-full object-cover rounded-full"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.article>
      </div>

      <button className="fixed bottom-28 right-8 w-16 h-16 bg-primary text-on-primary rounded-full shadow-2xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-40">
        <Mic className="w-8 h-8" />
      </button>
    </div>
  );
};

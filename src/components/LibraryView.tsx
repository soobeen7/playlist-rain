import React from 'react';
import { Play, Pause, Heart, Search, ListFilter } from 'lucide-react';
import { COLLECTIONS, PLAYLISTS } from '../constants';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { useAudio } from '../context/AudioContext';

export const LibraryView: React.FC = () => {
  const { isPlaying, playTrack, currentTrackId } = useAudio();

  return (
    <div className="max-w-6xl mx-auto px-10 py-12">
      <header className="mb-16">
        <h1 className="text-5xl font-serif font-medium text-primary mb-4">Library</h1>
        <p className="text-on-surface-variant">Your curated sanctuary of sound and memory.</p>
      </header>

      <section className="mb-16">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-3xl font-serif font-medium">My Collections</h2>
          <button className="text-primary font-medium hover:underline">See all</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="md:col-span-2 relative group overflow-hidden rounded-2xl bg-surface-container-low h-80 flex flex-col justify-end p-8 shadow-sm"
          >
            <img 
              src={COLLECTIONS[0].coverUrl} 
              alt="Collection" 
              className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low via-transparent to-transparent"></div>
            <div className="relative z-10">
              <span className="text-xs font-bold uppercase tracking-widest text-primary mb-2 block">Featured Collection</span>
              <h3 className="text-4xl mb-2 text-on-surface">{COLLECTIONS[0].title}</h3>
              <p className="text-on-surface-variant italic mb-6">{COLLECTIONS[0].description}</p>
              <button 
                onClick={() => playTrack(COLLECTIONS[0].id)}
                className="bg-primary text-on-primary px-6 py-2 rounded-full font-medium flex items-center space-x-2 w-fit hover:opacity-90 transition-all"
              >
                {isPlaying && currentTrackId === COLLECTIONS[0].id ? (
                  <Pause className="w-4 h-4 fill-on-primary" />
                ) : (
                  <Play className="w-4 h-4 fill-on-primary" />
                )}
                <span>{isPlaying && currentTrackId === COLLECTIONS[0].id ? 'Pause' : 'Listen Now'}</span>
              </button>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.01 }}
            onClick={() => playTrack(COLLECTIONS[1].id)}
            className="relative group overflow-hidden rounded-2xl bg-tertiary-container/30 h-80 flex flex-col justify-end p-8 shadow-sm cursor-pointer"
          >
            <img 
              src={COLLECTIONS[1].coverUrl} 
              alt="Collection" 
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-tertiary-container/40 via-transparent to-transparent"></div>
            <div className="relative z-10">
              <h3 className="text-2xl mb-1 text-on-tertiary-container">{COLLECTIONS[1].title}</h3>
              <p className="text-sm text-on-tertiary-container/80 italic">{COLLECTIONS[1].description}</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mb-16">
        <h2 className="text-3xl font-serif font-medium mb-8">Curated Playlists</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {PLAYLISTS.map((playlist, i) => (
            <motion.div 
              key={playlist.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => playTrack(playlist.id)}
              className="flex flex-col space-y-3 group cursor-pointer"
            >
              <div className="aspect-square rounded-2xl overflow-hidden bg-surface-container-highest relative shadow-sm">
                <img 
                  src={playlist.coverUrl} 
                  alt={playlist.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 backdrop-blur-[2px]">
                  <div className="bg-surface-container-lowest p-3 rounded-full shadow-lg">
                    {isPlaying && currentTrackId === playlist.id ? (
                      <Pause className="w-6 h-6 text-primary fill-primary" />
                    ) : (
                      <Play className="w-6 h-6 text-primary fill-primary" />
                    )}
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-on-surface">{playlist.title}</h4>
                <p className="text-xs text-on-surface-variant">{playlist.artist}</p>
              </div>
            </motion.div>
          ))}
          <div className="flex flex-col space-y-3 group cursor-pointer">
            <div className="aspect-square rounded-2xl overflow-hidden bg-surface-container-low border-2 border-dashed border-outline-variant/30 flex items-center justify-center text-outline hover:bg-surface-container-high transition-all">
              <span className="text-4xl">+</span>
            </div>
            <div>
              <h4 className="font-medium text-on-surface">New Playlist</h4>
              <p className="text-xs text-on-surface-variant">Create personal set</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-serif font-medium">Saved Tracks</h2>
          <div className="flex space-x-4 text-outline">
            <Search className="w-5 h-5 cursor-pointer hover:text-primary" />
            <ListFilter className="w-5 h-5 cursor-pointer hover:text-primary" />
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-sm">
          {[1, 2].map((_, i) => (
            <div 
              key={i} 
              onClick={() => playTrack(`saved-${i}`)}
              className="flex items-center space-x-6 p-5 hover:bg-surface-container-low transition-colors group border-b border-surface-container-low last:border-0 cursor-pointer"
            >
              <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 relative">
                <img 
                  src={i === 0 ? "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=200&auto=format&fit=crop" : "https://images.unsplash.com/photo-1501854140801-50d01674aa3e?q=80&w=200&auto=format&fit=crop"} 
                  alt="Track" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  {isPlaying && currentTrackId === `saved-${i}` ? (
                    <Pause className="w-5 h-5 text-white fill-white" />
                  ) : (
                    <Play className="w-5 h-5 text-white fill-white" />
                  )}
                </div>
              </div>
              <div className="flex-grow">
                <h4 className="font-medium text-on-surface">{i === 0 ? "Midnight Mist" : "Pine Needle Whispers"}</h4>
                <p className="text-xs text-on-surface-variant">{i === 0 ? "Atmospheric • 5:24" : "Forest • 3:45"}</p>
              </div>
              <div className="flex items-center space-x-8 px-6">
                <div className="w-32 h-6 bg-tertiary-container/30 rounded-full overflow-hidden relative">
                  <div className={cn("absolute inset-y-0 left-0 bg-primary/40", i === 0 ? "w-2/3" : "w-1/4")}></div>
                </div>
                <Heart className="w-5 h-5 text-primary fill-primary" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

import React from 'react';
import { Play, Pause, ChevronLeft, ChevronRight, Sparkles, Cloud, Wind } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { useAudio } from '../context/AudioContext';

export const DiscoverView: React.FC = () => {
  const { isPlaying, playTrack, currentTrackId } = useAudio();

  return (
    <div className="lg:ml-0 px-8 pt-8 max-w-7xl mx-auto w-full">
      <section className="relative h-[450px] rounded-[2.5rem] overflow-hidden mb-16 bg-surface-container-high group shadow-xl">
        <div className="absolute inset-0 bg-gradient-to-r from-on-background/70 to-transparent z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=1200&auto=format&fit=crop" 
          alt="Hero" 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="relative z-20 h-full flex flex-col justify-center px-12 text-on-primary max-w-2xl">
          <span className="inline-block bg-tertiary-container/30 backdrop-blur-md px-4 py-1 rounded-full text-sm font-medium mb-4 text-on-tertiary">Editor's Picks</span>
          <h2 className="text-5xl font-serif mb-4 leading-tight">Sounds of a <br/>Whispering Library</h2>
          <p className="text-lg opacity-90 mb-8 font-serif italic">A curated collection of turning pages, distant rain against window panes, and the soft hum of ancient quietude.</p>
          <div className="flex space-x-4">
            <button 
              onClick={() => playTrack('hero-track')}
              className="bg-primary hover:bg-primary-dim text-on-primary px-8 py-3 rounded-full flex items-center space-x-2 transition-all font-bold shadow-lg"
            >
              {isPlaying && currentTrackId === 'hero-track' ? (
                <Pause className="w-5 h-5 fill-on-primary" />
              ) : (
                <Play className="w-5 h-5 fill-on-primary" />
              )}
              <span>{isPlaying && currentTrackId === 'hero-track' ? 'Pause' : 'Listen Now'}</span>
            </button>
            <button className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white px-8 py-3 rounded-full border border-white/20 transition-all font-bold">
              View Collection
            </button>
          </div>
        </div>
      </section>

      <section className="mb-16">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h3 className="text-3xl font-serif text-on-surface">Trending Moods</h3>
            <p className="text-on-surface-variant">Vibrations matching your current state of being.</p>
          </div>
          <button className="text-primary font-bold flex items-center space-x-1 hover:underline">
            <span>Explore all</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-6 h-[500px]">
          <div className="md:col-span-2 md:row-span-2 bg-primary-container/20 rounded-[2.5rem] p-8 flex flex-col justify-between relative overflow-hidden group shadow-sm">
            <div className="relative z-10">
              <h4 className="text-6xl font-serif text-primary-dim mb-2">Rainy</h4>
              <p className="text-primary-dim/70 italic text-xl">42 active listeners</p>
            </div>
            <div className="relative z-10 flex space-x-4">
              <button 
                onClick={() => playTrack('mood-rainy')}
                className="bg-white text-primary p-4 rounded-full shadow-sm hover:scale-110 transition-transform"
              >
                {isPlaying && currentTrackId === 'mood-rainy' ? (
                  <Pause className="w-6 h-6 fill-primary" />
                ) : (
                  <Play className="w-6 h-6 fill-primary" />
                )}
              </button>
            </div>
            <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-primary-container rounded-full opacity-30 group-hover:scale-125 transition-transform duration-700"></div>
            <img 
              src="https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?q=80&w=400&auto=format&fit=crop" 
              alt="Rain" 
              className="absolute inset-0 w-full h-full object-cover opacity-10 pointer-events-none"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="bg-tertiary-container/30 rounded-[2.5rem] p-8 flex flex-col justify-between group overflow-hidden relative shadow-sm">
            <h4 className="text-2xl font-serif text-tertiary-dim relative z-10">Starlit Solace</h4>
            <Sparkles className="w-10 h-10 text-tertiary-dim relative z-10" />
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-tertiary-container to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>
          <div className="bg-secondary-container/50 rounded-[2.5rem] p-8 flex flex-col justify-between group overflow-hidden relative shadow-sm">
            <h4 className="text-2xl font-serif text-secondary-dim relative z-10">Mist & Fog</h4>
            <Cloud className="w-10 h-10 text-secondary-dim relative z-10" />
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-secondary-container to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>
          <div className="md:col-span-2 bg-surface-container-high rounded-[2.5rem] p-8 flex items-center justify-between group overflow-hidden relative shadow-sm">
            <div className="relative z-10">
              <h4 className="text-3xl font-serif text-on-surface">Forest Echoes</h4>
              <p className="text-on-surface-variant italic">Freshly recorded today</p>
            </div>
            <button 
              onClick={() => playTrack('mood-forest')}
              className="bg-primary text-on-primary w-14 h-14 rounded-full flex items-center justify-center relative z-10 group-hover:scale-110 transition-all shadow-lg"
            >
              {isPlaying && currentTrackId === 'mood-forest' ? (
                <Pause className="w-6 h-6 fill-on-primary" />
              ) : (
                <Play className="w-6 h-6 fill-on-primary" />
              )}
            </button>
            <img 
              src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=400&auto=format&fit=crop" 
              alt="Forest" 
              className="absolute inset-0 w-full h-full object-cover opacity-10"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      <section className="mb-24">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h3 className="text-3xl font-serif text-on-surface">New Arrivals</h3>
            <p className="text-on-surface-variant">The latest additions to the digital vault.</p>
          </div>
          <div className="flex space-x-2">
            <button className="p-3 rounded-full bg-surface-container-low hover:bg-surface-container hover:scale-105 transition-all">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button className="p-3 rounded-full bg-surface-container-low hover:bg-surface-container hover:scale-105 transition-all">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="flex space-x-6 overflow-x-hidden pb-4">
          {[1, 2, 3].map((i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -8 }}
              onClick={() => playTrack(`arrival-${i}`)}
              className="min-w-[320px] bg-surface-container-lowest rounded-[2.5rem] p-6 group cursor-pointer shadow-sm hover:shadow-xl transition-all"
            >
              <div className="aspect-square rounded-3xl overflow-hidden mb-5 relative">
                <img 
                  src={`https://images.unsplash.com/photo-${i === 1 ? '1495474472287-4d71bcdd2085' : i === 2 ? '1507525428034-b723cf961d3e' : '1514316454349-750a7fd3da3a'}?q=80&w=400&auto=format&fit=crop`} 
                  alt="Sound" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  {isPlaying && currentTrackId === `arrival-${i}` ? (
                    <Pause className="w-12 h-12 text-white fill-white" />
                  ) : (
                    <Play className="w-12 h-12 text-white fill-white" />
                  )}
                </div>
              </div>
              <p className="text-xs font-bold text-primary mb-1 uppercase tracking-widest">{i === 1 ? 'Atmosphere' : i === 2 ? 'Nature' : 'Reflections'}</p>
              <h5 className="text-xl font-serif text-on-surface mb-1">{i === 1 ? 'Morning Coffee Shop' : i === 2 ? 'Distant Shorelines' : 'Old Radio Static'}</h5>
              <p className="text-sm text-on-surface-variant mb-4">{i === 1 ? 'Paris, FR' : i === 2 ? 'Unknown' : 'London, UK'} • {i === 1 ? '14:02' : i === 2 ? '08:45' : '23:10'}</p>
              <div className="h-1 w-full bg-surface-container-high rounded-full overflow-hidden">
                <div className={cn("h-full bg-primary-container transition-all duration-1000", i === 1 ? "w-1/3" : i === 2 ? "w-1/2" : "w-1/4")}></div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

import React from 'react';
import { Play, Pause, ChevronRight, Headphones, PlusCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { useAudio } from '../context/AudioContext';

export const CurationsView: React.FC = () => {
  const { isPlaying, playTrack, currentTrackId } = useAudio();

  return (
    <div className="p-8 lg:p-12 space-y-12 pb-32 max-w-7xl mx-auto">
      <section className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="space-y-2">
            <span className="text-sm font-bold text-primary uppercase tracking-widest">Featured Narrative</span>
            <h2 className="text-5xl md:text-6xl font-serif italic text-on-surface leading-tight">Rainy Mornings</h2>
          </div>
          <div className="max-w-sm">
            <p className="font-serif text-lg text-on-surface-variant leading-relaxed italic">
              "A delicate compilation of petrichor, distant thunder, and the rhythmic tap of droplets against glass. Recorded in the Scottish Highlands."
            </p>
          </div>
        </div>
        <div className="mt-8 relative h-[400px] rounded-[2rem] overflow-hidden group shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1428592953211-077101b2021b?q=80&w=1200&auto=format&fit=crop" 
            alt="Rainy Morning" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-on-surface/60 to-transparent"></div>
          <div className="absolute bottom-8 left-8 flex items-center space-x-6">
            <button 
              onClick={() => playTrack('curation-rainy')}
              className="bg-primary text-on-primary px-8 py-3 rounded-full flex items-center space-x-2 shadow-lg hover:opacity-90 active:scale-95 transition-all font-bold"
            >
              {isPlaying && currentTrackId === 'curation-rainy' ? (
                <Pause className="w-5 h-5 fill-on-primary" />
              ) : (
                <Play className="w-5 h-5 fill-on-primary" />
              )}
              <span>{isPlaying && currentTrackId === 'curation-rainy' ? 'Pause' : 'Enter Atmosphere'}</span>
            </button>
            <span className="text-white/80 text-sm font-medium">48:12 duration • 12 artifacts</span>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto space-y-8">
        <div className="flex justify-between items-center">
          <h3 className="text-2xl font-serif italic">Atmospheric Collections</h3>
          <button className="text-sm font-bold text-primary hover:underline transition-all">Browse all artifacts</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="md:col-span-2 relative aspect-[16/9] md:aspect-auto h-80 rounded-[2rem] overflow-hidden bg-surface-container-lowest group shadow-sm"
          >
            <img 
              src="https://images.unsplash.com/photo-1477332552946-cfb384aeaf1c?q=80&w=800&auto=format&fit=crop" 
              alt="Urban" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-on-surface/30 group-hover:bg-on-surface/20 transition-colors"></div>
            <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
              <div>
                <h4 className="text-3xl font-serif text-white italic">Urban Solitude</h4>
                <p className="text-white/80 text-sm italic">A study of empty subways and street hum.</p>
              </div>
              <div className="bg-white/20 backdrop-blur-md p-3 rounded-full text-white">
                <ChevronRight className="w-6 h-6" />
              </div>
            </div>
          </motion.div>

          <div className="bg-surface-container-low rounded-[2rem] p-8 flex flex-col justify-between group hover:bg-surface-container-high transition-colors shadow-sm">
            <div>
              <div className="w-12 h-1 bg-primary-container mb-6 rounded-full"></div>
              <h4 className="text-2xl font-serif italic mb-2">Coastal Echoes</h4>
              <p className="text-on-surface-variant text-sm italic leading-relaxed">The violent and peaceful cycles of the Atlantic shoreline.</p>
            </div>
            <div className="flex items-center justify-between mt-8">
              <span className="text-xs font-bold text-outline uppercase tracking-widest">8 Tracks</span>
              <PlusCircle className="w-6 h-6 text-primary cursor-pointer hover:scale-110 transition-transform" />
            </div>
          </div>

          <div className="bg-tertiary-container/20 rounded-[2rem] overflow-hidden group shadow-sm">
            <div className="p-8 pb-4">
              <h4 className="text-xl font-serif italic">Midnight Library</h4>
              <p className="text-xs text-on-tertiary-container/80 mt-1">Flipping pages and heavy silence.</p>
            </div>
            <div className="px-8 pb-8 relative">
              <img 
                src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=400&auto=format&fit=crop" 
                alt="Library" 
                className="w-full h-40 object-cover rounded-2xl shadow-md group-hover:-translate-y-2 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="md:col-span-2 bg-surface-container-lowest rounded-[2rem] flex overflow-hidden shadow-sm">
            <div className="w-1/2 p-10 flex flex-col justify-center">
              <h4 className="text-3xl font-serif italic">Forest Breath</h4>
              <p className="text-sm mt-4 text-on-surface-variant leading-relaxed italic">Recorded in the Aokigahara forest. The subtle movement of ancient roots and whispering needles.</p>
              <button className="mt-8 text-sm font-bold text-primary flex items-center space-x-2 hover:opacity-80 transition-all">
                <Headphones className="w-5 h-5" />
                <span>Preview Artifact</span>
              </button>
            </div>
            <div className="w-1/2 relative">
              <img 
                src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=600&auto=format&fit=crop" 
                alt="Forest" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto py-16 border-t border-outline-variant/15 text-center space-y-8">
        <p className="text-xs font-bold text-outline tracking-widest uppercase">The Curator's Note</p>
        <blockquote className="text-4xl font-serif italic text-primary leading-tight">
          "We do not listen to hear, we listen to remember where we have been and where the soul feels most at home."
        </blockquote>
        <p className="font-serif text-on-surface-variant italic text-lg">— Anonymous, Entry #402</p>
      </section>
    </div>
  );
};

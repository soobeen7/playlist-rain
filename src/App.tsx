import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { Player } from './components/Player';
import { ReflectionsView } from './components/ReflectionsView';
import { LibraryView } from './components/LibraryView';
import { DiscoverView } from './components/DiscoverView';
import { CurationsView } from './components/CurationsView';
import { SettingsView } from './components/SettingsView';
import { View } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { AudioProvider } from './context/AudioContext';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('reflections');

  const renderView = () => {
    switch (currentView) {
      case 'discover':
        return <DiscoverView />;
      case 'curations':
        return <CurationsView />;
      case 'reflections':
        return <ReflectionsView />;
      case 'library':
        return <LibraryView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <ReflectionsView />;
    }
  };

  return (
    <AudioProvider>
      <div className="flex h-screen overflow-hidden bg-background">
        <Sidebar currentView={currentView} onViewChange={setCurrentView} />
        
        <div className="flex-1 flex flex-col h-full overflow-hidden relative">
          <TopBar currentView={currentView} onViewChange={setCurrentView} />
          
          <main className="flex-1 overflow-y-auto pb-32 custom-scrollbar">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentView}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                {renderView()}
              </motion.div>
            </AnimatePresence>
          </main>
          
          <Player />
        </div>
      </div>
    </AudioProvider>
  );
}

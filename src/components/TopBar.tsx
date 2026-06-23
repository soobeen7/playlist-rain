import React from 'react';
import { Search, User, Cloud } from 'lucide-react';
import { View } from '../types';
import { cn } from '../lib/utils';

interface TopBarProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

export const TopBar: React.FC<TopBarProps> = ({ currentView, onViewChange }) => {
  const mainNav = [
    { id: 'discover', label: 'Discover' },
    { id: 'curations', label: 'Curations' },
    { id: 'reflections', label: 'Reflections' },
  ];

  return (
    <header className="flex justify-between items-center w-full px-8 py-4 bg-background/80 backdrop-blur-md sticky top-0 z-40">
      <div className="text-2xl font-serif italic text-primary">Ethereal Archive</div>
      
      <nav className="hidden lg:flex items-center space-x-8">
        {mainNav.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id as View)}
            className={cn(
              "text-sm font-medium transition-all duration-300 pb-1",
              currentView === item.id 
                ? "text-primary border-b-2 border-primary" 
                : "text-on-surface-variant hover:text-primary"
            )}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="flex items-center space-x-6">
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-outline w-4 h-4" />
          <input 
            type="text" 
            placeholder="Search archive..." 
            className="bg-surface-container-low border-none rounded-full pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary/20 w-48 transition-all focus:w-64 placeholder:italic"
          />
        </div>
        <div className="flex items-center space-x-4 text-primary">
          <Cloud className="w-6 h-6 cursor-pointer hover:opacity-80" />
          <User className="w-6 h-6 cursor-pointer hover:opacity-80" />
        </div>
      </div>
    </header>
  );
};

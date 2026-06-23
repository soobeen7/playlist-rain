import React from 'react';
import { BookOpen, Library, CloudRain, Settings, Plus, User } from 'lucide-react';
import { View } from '../types';
import { cn } from '../lib/utils';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  const navItems = [
    { id: 'reflections', label: 'Journal', icon: BookOpen },
    { id: 'library', label: 'Library', icon: Library },
    { id: 'curations', label: 'Atmospheres', icon: CloudRain },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="hidden md:flex flex-col h-screen w-64 bg-surface-container-low border-r-0 shrink-0 z-50">
      <div className="px-8 py-10">
        <h1 className="text-xl font-serif text-primary italic">The Archive</h1>
        <p className="text-[10px] text-on-surface-variant font-bold tracking-widest uppercase mt-1">Curating Silence</p>
      </div>

      <div className="px-6 mb-10 flex flex-col items-center text-center">
        <div className="w-20 h-20 rounded-full overflow-hidden mb-4 ring-4 ring-surface-container-low shadow-sm">
          <img 
            src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop" 
            alt="Profile" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <h3 className="text-on-surface font-serif text-lg">Tae Yeon</h3>
        <p className="text-xs text-on-surface-variant italic">태연이의 빗소리 플레이리스트</p>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id as View)}
            className={cn(
              "w-full flex items-center space-x-3 px-8 py-3 transition-all duration-200",
              currentView === item.id 
                ? "bg-surface-container-lowest text-primary rounded-r-full translate-x-1 shadow-sm" 
                : "text-on-surface-variant hover:bg-surface-container-lowest/50"
            )}
          >
            <item.icon className="w-5 h-5" />
            <span className="text-sm font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-6 mt-auto">
        <button className="w-full bg-primary text-on-primary py-4 rounded-xl flex items-center justify-center space-x-2 font-bold shadow-lg shadow-primary/20 hover:opacity-90 transition-all active:scale-95">
          <Plus className="w-5 h-5" />
          <span>New Entry</span>
        </button>
      </div>
    </aside>
  );
};

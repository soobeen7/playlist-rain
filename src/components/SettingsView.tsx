import React from 'react';
import { User, Bell, Shield, Moon, Volume2, Globe } from 'lucide-react';
import { motion } from 'motion/react';

export const SettingsView: React.FC = () => {
  const sections = [
    {
      title: 'Account',
      icon: User,
      items: ['Profile Information', 'Email Preferences', 'Connected Devices']
    },
    {
      title: 'Audio',
      icon: Volume2,
      items: ['Playback Quality', 'Audio Normalization', 'Spatial Audio Settings']
    },
    {
      title: 'Appearance',
      icon: Moon,
      items: ['Theme (Light/Dark)', 'Typography Scale', 'Interface Density']
    },
    {
      title: 'Privacy & Security',
      icon: Shield,
      items: ['Data Collection', 'Security Keys', 'Archive Visibility']
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-8 py-12">
      <header className="mb-12">
        <h1 className="text-4xl font-serif text-primary mb-2">Settings</h1>
        <p className="text-on-surface-variant italic">Configure your ethereal experience.</p>
      </header>

      <div className="space-y-8">
        {sections.map((section, i) => (
          <motion.section 
            key={section.title}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-surface-container-lowest rounded-2xl p-8 shadow-sm"
          >
            <div className="flex items-center space-x-4 mb-6">
              <div className="p-3 bg-surface-container-low rounded-xl text-primary">
                <section.icon className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-serif">{section.title}</h2>
            </div>
            <div className="space-y-4">
              {section.items.map((item) => (
                <div key={item} className="flex items-center justify-between py-3 border-b border-surface-container-low last:border-0 group cursor-pointer">
                  <span className="text-on-surface group-hover:text-primary transition-colors">{item}</span>
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-outline group-hover:bg-primary/10 group-hover:text-primary transition-all">
                    <Globe className="w-4 h-4" />
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        ))}
      </div>

      <div className="mt-12 p-8 bg-primary-container/20 rounded-2xl border border-primary/10 flex items-center justify-between">
        <div>
          <h3 className="text-xl font-serif text-primary mb-1">Archive Premium</h3>
          <p className="text-sm text-on-surface-variant">Unlock high-fidelity recordings and unlimited storage.</p>
        </div>
        <button className="bg-primary text-on-primary px-6 py-3 rounded-xl font-bold shadow-lg shadow-primary/20 hover:opacity-90 transition-all">
          Upgrade Now
        </button>
      </div>
    </div>
  );
};

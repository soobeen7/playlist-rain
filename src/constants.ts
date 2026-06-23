import { Track, Collection } from './types';

export const FEATURED_TRACK: Track = {
  id: '1',
  title: 'The Patter of Gray Clouds',
  artist: 'Archive Atmosphere',
  duration: '4:32',
  coverUrl: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?q=80&w=800&auto=format&fit=crop',
  mood: 'Rainy Afternoon',
  date: 'Oct 14, 2023',
  description: '"There is a specific resonance to rain when it hits the zinc roof of the old studio. It’s a rhythmic chaos that somehow centers me. Today, the world sounds like soft static and distant thunder."',
  waveform: [40, 20, 60, 30, 50, 25, 45, 35, 55, 20, 60, 30]
};

export const RECENT_TRACKS: Track = {
  id: '2',
  title: 'First Light',
  artist: 'Dawn Chorus',
  duration: '1:15',
  coverUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800&auto=format&fit=crop',
  mood: 'Dawn Chorus',
  date: '12.10.23',
  description: 'The birds began their symphony at exactly 5:12 AM. I managed to catch the transition from silence to the first sharp chirp...'
};

export const COLLECTIONS: Collection[] = [
  {
    id: 'c1',
    title: 'Ambient Rainfalls',
    description: '12 Tracks • 4 hours of focus',
    coverUrl: 'https://images.unsplash.com/photo-1534274988757-a28bf1f539cf?q=80&w=800&auto=format&fit=crop',
    trackCount: 12,
    duration: '4 hours',
    type: 'featured'
  },
  {
    id: 'c2',
    title: 'Nature Echoes',
    description: '8 Tracks',
    coverUrl: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=800&auto=format&fit=crop',
    trackCount: 8,
    duration: '1 hour',
    type: 'standard'
  }
];

export const PLAYLISTS = [
  { id: 'p1', title: 'Evening Reflections', artist: 'Archive Team', coverUrl: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=400&auto=format&fit=crop' },
  { id: 'p2', title: 'Dawn Chorus', artist: 'Nature Series', coverUrl: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=400&auto=format&fit=crop' },
  { id: 'p3', title: 'Dream State', artist: 'Curated for sleep', coverUrl: 'https://images.unsplash.com/photo-1511447333015-45b65e60f6d5?q=80&w=400&auto=format&fit=crop' },
  { id: 'p4', title: 'Highland Wind', artist: 'Atmospheric', coverUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=400&auto=format&fit=crop' }
];

export const JOURNAL_ENTRIES: Track[] = [
  {
    id: 'j1',
    title: 'Midnight Rain in Kyoto',
    artist: 'Archive Atmosphere',
    duration: '12:45',
    coverUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=400&auto=format&fit=crop',
    mood: 'Nostalgic',
    date: 'Oct 20, 2023',
    description: 'The sound of rain against the wooden slats of the Gion district. A deep, resonant patter that feels like time itself slowing down.'
  },
  {
    id: 'j2',
    title: 'Morning Mist on the Loch',
    artist: 'Nature Series',
    duration: '08:20',
    coverUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=400&auto=format&fit=crop',
    mood: 'Peaceful',
    date: 'Oct 18, 2023',
    description: 'A silent morning, broken only by the distant call of a loon and the soft lapping of water against the shore.'
  },
  {
    id: 'j3',
    title: 'Urban Solitude',
    artist: 'City Echoes',
    duration: '05:12',
    coverUrl: 'https://images.unsplash.com/photo-1477332552946-cfb384aeaf1c?q=80&w=400&auto=format&fit=crop',
    mood: 'Contemplative',
    date: 'Oct 15, 2023',
    description: 'The distant hum of the city at 3 AM. A low-frequency vibration that feels like the heartbeat of a sleeping giant.'
  },
  {
    id: 'j4',
    title: 'Forest Whispers',
    artist: 'Nature Series',
    duration: '15:30',
    coverUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=400&auto=format&fit=crop',
    mood: 'Mystical',
    date: 'Oct 12, 2023',
    description: 'The sound of wind moving through the canopy of an ancient oak forest. A complex, multi-layered rustle.'
  }
];

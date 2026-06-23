export type View = 'discover' | 'curations' | 'reflections' | 'library' | 'settings';

export interface Track {
  id: string;
  title: string;
  artist: string;
  duration: string;
  coverUrl: string;
  mood?: string;
  location?: string;
  date?: string;
  description?: string;
  waveform?: number[];
}

export interface Collection {
  id: string;
  title: string;
  description: string;
  coverUrl: string;
  trackCount: number;
  duration: string;
  type: 'featured' | 'standard';
}

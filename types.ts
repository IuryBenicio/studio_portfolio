export interface Project {
  id: string;
  title: string;
  category: 'Drum Cover' | 'Pop' | 'R&B' | 'Gospel';
  description: string;
  imageUrl: string;
  link?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  isPopular?: boolean;
  iconType: 'drum' | 'note' | 'album';
}

export interface AudioTrack {
  id: string;
  title: string;
  description: string;
  imageRaw: string;
  imageMixed: string;
  audioRawUrl: string;   // URL to the raw audio file
  audioMixedUrl: string; // URL to the mixed audio file
  durationLabel: string; // Pre-formatted duration for UI (e.g., "3:22")
}

export type FormData = {
  artistName: string;
  genre: string;
  trackCount: number | '';
  referenceLink: string;
  notes: string;
};
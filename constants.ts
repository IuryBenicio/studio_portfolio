import { AudioTrack, Project, Service } from './types';
import { Disc, Music, Layers } from 'lucide-react';

export const NAV_LINKS = [
  { name: 'Início', href: '#hero' },
  { name: 'Diferença', href: '#diff' },
  { name: 'Portfólio', href: '#works' },
  { name: 'Serviços', href: '#services' },
  { name: 'Briefing', href: '#briefing' },
];

export const AUDIO_TRACKS: AudioTrack[] = [
  {
    id: '1',
    title: 'Bateria',
    description: 'Bateria explosiva, com som moderno, e sem qualquer uso de substituição por triggers',
    imageRaw: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&q=80&w=1000',
    imageMixed: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&q=80&w=1000',
    audioRawUrl: 'https://dccfcnhg8ntycdpp.public.blob.vercel-storage.com/raw_drums_1.wav', // Placeholder
    audioMixedUrl: 'https://dccfcnhg8ntycdpp.public.blob.vercel-storage.com/mixed_drums_1.wav', // Placeholder
    durationLabel: '3:22'
  },
  {
    id: '2',
    title: 'Live Session',
    description: 'Mixagem completa gravada inteiramente ao vivo',
    imageRaw: 'https://png.pngtree.com/thumb_back/fh260/background/20240610/pngtree-concert-light-show-stage-lights-image_15746702.jpg',
    imageMixed: 'https://png.pngtree.com/thumb_back/fh260/background/20240610/pngtree-concert-light-show-stage-lights-image_15746702.jpg',
    audioRawUrl: 'https://dccfcnhg8ntycdpp.public.blob.vercel-storage.com/raw_band_2.wav', // Placeholder
    audioMixedUrl: 'https://dccfcnhg8ntycdpp.public.blob.vercel-storage.com/mixed_band_2.wav', // Placeholder
    durationLabel: '4:05'
  }
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Gleicy Nogueira - Single - Vivo em Ti',
    category: 'Gospel',
    description: 'Single Vivo em Ti da Cantora Gleicy Nogueira',
    imageUrl: 'https://dccfcnhg8ntycdpp.public.blob.vercel-storage.com/gleicy.jpeg',
    link: 'https://youtu.be/f0F5j1F1r44?list=RDf0F5j1F1r44'
  },
  {
    id: '2',
    title: 'Letícia Mazullo - Velha roupa colorida - Cover',
    category: 'R&B',
    description: 'Single',
    imageUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/e3/bf/98/e3bf981e-41ac-21c9-3b08-8f9edd2f75f0/0.jpg/600x600bf-60.jpg',
    link: 'https://www.youtube.com/watch?v=wGLC5svquS4&list=RDwGLC5svquS4&start_radio=1&pp=ygUPTGV0aWNpYSBtYXp1bGxvoAcB'
  },
  {
    id: '3',
    title: 'Joel Reis - Cover - I Will Be Here For You ',
    category: 'Gospel',
    description: 'Cover da música I Will Be Here For You do Michael W Smith',
    imageUrl: 'https://dccfcnhg8ntycdpp.public.blob.vercel-storage.com/Gemini_Generated_Image_2cf0k02cf0k02cf0.png',
    link: 'https://www.instagram.com/reel/DZaNsLPRHS6/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=='
  },
  {
    id: '4',
    title: 'Zion - Gláucia Rosane - Cover',
    category: 'Gospel',
    description: 'Single',
    imageUrl: 'https://i.scdn.co/image/ab67616d00001e02ef75f86e745380922cd6e873',
    link: 'https://youtu.be/bwwaajYq1TA'
  },
  {
    id: '5',
    title: 'Glaudiston - Drum cover - Heretic',
    category: 'Drum Cover',
    description: 'Drum cover',
    imageUrl: 'https://dccfcnhg8ntycdpp.public.blob.vercel-storage.com/glau',
    link: 'https://youtu.be/JeizxEjA0pg?list=RDJeizxEjA0pg'
  },
  {
    id: '6',
    title: 'Iury Benicio - Drum cover - Rope',
    category: 'Drum Cover',
    description: 'Drum cover desse grande clássio do foofighters',
    imageUrl: 'https://i.ytimg.com/vi/HLLyzk2wWtM/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGEggXyhlMA8=&rs=AOn4CLB6XJQyEyOpDZYxrNaE2jq-Wb3pgg',
    link: 'https://youtu.be/jDzXtKlezEY'
  }
];

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Drum Mixing and edit',
    description: 'Processamento completo de bateria: sample replacement opcional, phase correction e o punch ideal.',
    features: ['Alinhamento de Fase', 'Triggering de alta fidelidade', 'Parallel Compression'],
    iconType: 'drum'
  },
  {
    id: 's2',
    title: 'Single or Cover Mix & Master',
    description: 'Sua track pronta para as plataformas. Equilíbrio tonal perfeito e volume competitivo.',
    features: ['Mixagem Híbrida', 'Masterização p/ Streaming', '3 Revisões inclusas'],
    isPopular: true,
    iconType: 'note'
  },
  {
    id: 's3',
    title: 'EP & Full Album',
    description: 'Consistência sonora em todo o projeto. Tratamento especial para criar uma identidade auditiva única.',
    features: ['Fluxo de trabalho otimizado', 'Coesão sonora de álbum', 'Entrega de Stems'],
    iconType: 'album'
  }
];

export const GENRES = ['Rock / Metal', 'Pop / Indie', 'Hip Hop / Trap', 'Eletrônica', 'Outros'];
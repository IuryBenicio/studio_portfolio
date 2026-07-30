import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { AudioTrack } from '../types';
import { Play, Pause, RefreshCw } from 'lucide-react';

interface Props {
  track: AudioTrack;
}

export const AudioCompareCard: React.FC<Props> = ({ track }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMixed, setIsMixed] = useState(false); // false = Raw, true = Mixed
  const [progress, setProgress] = useState(0);

  const rawAudioRef = useRef<HTMLAudioElement>(null);
  const mixedAudioRef = useRef<HTMLAudioElement>(null);

  // Toggle Play/Pause
  const togglePlay = () => {
    if (!rawAudioRef.current || !mixedAudioRef.current) return;

    if (isPlaying) {
      rawAudioRef.current.pause();
      mixedAudioRef.current.pause();
    } else {
      rawAudioRef.current.play();
      mixedAudioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  // Switch between A (Raw) and B (Mixed)
  const toggleMix = () => {
    setIsMixed((prev) => !prev);
  };

  // Sync volume/mute state based on 'isMixed'
  useEffect(() => {
    if (rawAudioRef.current && mixedAudioRef.current) {
      // We use muting for instant switching without latency
      rawAudioRef.current.muted = isMixed;
      mixedAudioRef.current.muted = !isMixed;
    }
  }, [isMixed]);

  // Handle Progress Sync
  const handleTimeUpdate = () => {
    if (rawAudioRef.current) {
      const current = rawAudioRef.current.currentTime;
      const total = rawAudioRef.current.duration || 1;
      setProgress((current / total) * 100);
      
      // Safety sync: ensure mixed track doesn't drift
      if (mixedAudioRef.current && Math.abs(mixedAudioRef.current.currentTime - current) > 0.1) {
        mixedAudioRef.current.currentTime = current;
      }
    }
  };

  // Handle Audio End
  const handleEnded = () => {
    setIsPlaying(false);
    setProgress(0);
    if (rawAudioRef.current) rawAudioRef.current.currentTime = 0;
    if (mixedAudioRef.current) mixedAudioRef.current.currentTime = 0;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 60, scale: 0.92, rotateX: 12 }}
      whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6, scale: 1.01 }}
      className="bg-background-light border border-zinc-800 rounded-2xl p-6 overflow-hidden hover:border-zinc-700/80 transition-colors duration-300 shadow-xl"
    >
      {/* Hidden Audio Elements */}
      <audio 
        ref={rawAudioRef} 
        src={track.audioRawUrl} 
        onTimeUpdate={handleTimeUpdate} 
        onEnded={handleEnded}
      />
      <audio 
        ref={mixedAudioRef} 
        src={track.audioMixedUrl} 
      />

      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="font-display text-xl font-bold text-zinc-100 tracking-tight">{track.title}</h3>
          <p className="text-zinc-400 text-sm mt-1">{track.description}</p>
        </div>
        <motion.button 
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={togglePlay}
          className="bg-primary text-black font-semibold w-12 h-12 rounded-full flex items-center justify-center hover:bg-cyan-300 transition-colors duration-200 shadow-md shadow-primary/25 cursor-pointer shrink-0"
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? <Pause size={22} fill="currentColor" /> : <Play size={22} fill="currentColor" className="ml-0.5" />}
        </motion.button>
      </div>

      {/* Visualizer / Image Area */}
      <div className="relative aspect-video rounded-xl overflow-hidden mb-6 bg-zinc-800 group">
        {/* Images */}
        <div className={`absolute inset-0 transition-opacity duration-300 ${isMixed ? 'opacity-0' : 'opacity-100'}`}>
          <img src={track.imageRaw} alt="Raw Audio Visualization" className="w-full h-full object-cover grayscale contrast-125 brightness-90 opacity-90" loading="lazy" />
        </div>
        <div className={`absolute inset-0 transition-opacity duration-300 ${isMixed ? 'opacity-100' : 'opacity-0'}`}>
          <img src={track.imageMixed} alt="Mixed Audio Visualization" className="w-full h-full object-cover" loading="lazy" />
        </div>

        {/* Labels Overlay */}
        <div className="absolute inset-0 flex pointer-events-none">
          {/* Left Label (Raw) */}
          <div className={`w-1/2 h-full flex items-center justify-center transition-opacity duration-300 ${!isMixed ? 'opacity-100' : 'opacity-30'}`}>
            <span className="text-xs font-bold bg-black/60 backdrop-blur-sm text-white px-3 py-1.5 rounded border border-white/10">RAW</span>
          </div>
          {/* Vertical Divider Line */}
          <div className="w-[2px] h-full bg-primary/50 shadow-[0_0_10px_rgba(0,210,255,0.5)]"></div>
          {/* Right Label (Mixed) */}
          <div className={`w-1/2 h-full flex items-center justify-center transition-opacity duration-300 ${isMixed ? 'opacity-100' : 'opacity-30'}`}>
            <span className="text-xs font-bold bg-primary text-black px-3 py-1.5 rounded shadow-lg">MIXED</span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-4">
        {/* Progress Bar */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between text-xs font-medium text-zinc-500">
            <span>{Math.floor((rawAudioRef.current?.currentTime || 0) / 60)}:{Math.floor((rawAudioRef.current?.currentTime || 0) % 60).toString().padStart(2, '0')}</span>
            <span>{track.durationLabel}</span>
          </div>
          <div className="h-1.5 bg-zinc-800 rounded-full w-full relative overflow-hidden">
            <div 
              className="absolute h-full bg-primary rounded-full transition-all duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Toggle Button */}
        <motion.button 
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={toggleMix}
          className="w-full bg-zinc-900/90 hover:bg-zinc-800 text-zinc-200 py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2.5 transition-colors duration-200 border border-zinc-700/80 hover:border-zinc-500 shadow-sm cursor-pointer"
        >
          <RefreshCw size={17} className={isMixed ? "rotate-180 transition-transform duration-300" : "transition-transform duration-300"} />
          {isMixed ? 'Ouvir Versão Original (RAW)' : 'Ouvir Versão Mixada'}
        </motion.button>
      </div>
    </motion.div>
  );
};
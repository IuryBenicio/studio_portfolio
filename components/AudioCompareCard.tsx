import React, { useRef, useState, useEffect } from 'react';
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
    <div className="bg-background-light border border-zinc-800 rounded-2xl p-6 overflow-hidden hover:border-zinc-700 transition-colors duration-300">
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
          <h3 className="text-xl font-bold text-zinc-100">{track.title}</h3>
          <p className="text-zinc-500 text-sm mt-1">{track.description}</p>
        </div>
        <button 
          onClick={togglePlay}
          className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center hover:bg-orange-600 transition-all shadow-lg shadow-primary/20"
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
        </button>
      </div>

      {/* Visualizer / Image Area */}
      <div className="relative aspect-video rounded-xl overflow-hidden mb-6 bg-zinc-800 group">
        {/* Images */}
        <div className={`absolute inset-0 transition-opacity duration-300 ${isMixed ? 'opacity-0' : 'opacity-100'}`}>
             <img src={track.imageRaw} alt="Raw Audio Visualization" className="w-full h-full object-cover opacity-80" loading="lazy" />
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
          <div className="w-[2px] h-full bg-primary/50 shadow-[0_0_10px_rgba(255,107,0,0.5)]"></div>
          {/* Right Label (Mixed) */}
          <div className={`w-1/2 h-full flex items-center justify-center transition-opacity duration-300 ${isMixed ? 'opacity-100' : 'opacity-30'}`}>
            <span className="text-xs font-bold bg-primary text-white px-3 py-1.5 rounded shadow-lg">MIXED</span>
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
        <button 
          onClick={toggleMix}
          className="w-full bg-zinc-800 hover:bg-zinc-700 text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.99] border border-transparent hover:border-zinc-600"
        >
          <RefreshCw size={18} className={isMixed ? "rotate-180 transition-transform" : "transition-transform"} />
          {isMixed ? 'Ouvir Versão Original (RAW)' : 'Ouvir Versão Mixada'}
        </button>
      </div>
    </div>
  );
};
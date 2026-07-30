import React from 'react';
import { motion } from 'motion/react';
import { AudioCompareCard } from './AudioCompareCard';
import { AUDIO_TRACKS } from '../constants';
import { AudioTrack } from '../types';

export const AudioDiffSection: React.FC = React.memo(() => {
  return (
    <motion.section 
      id="diff" 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 0.8 }}
      className="py-24 px-6 md:px-20 bg-background"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -60, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4 text-white tracking-tight">A Diferença Técnica</h2>
            <p className="text-zinc-400 max-w-xl text-base leading-relaxed">
              Compare entre o áudio cru e tratado. Use o seletor para alternar instantaneamente entre o áudio bruto e o resultado final masterizado.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.5, rotate: -5 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, type: 'spring', stiffness: 300, damping: 20 }}
            className="px-4 py-2 bg-primary/10 text-primary text-xs font-semibold rounded-lg border border-primary/20 tracking-wider uppercase shadow-lg shadow-primary/10 self-start md:self-auto"
          >
            RAW vs MIXED
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {AUDIO_TRACKS.map((track: AudioTrack) => (
            <AudioCompareCard key={track.id} track={track} />
          ))}
        </div>
      </div>
    </motion.section>
  );
});

AudioDiffSection.displayName = 'AudioDiffSection';

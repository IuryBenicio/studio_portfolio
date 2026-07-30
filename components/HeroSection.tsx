import React from 'react';
import { motion } from 'motion/react';
import { PlayCircle } from 'lucide-react';
import { TechHeroCanvas } from './TechHeroCanvas';

export const HeroSection: React.FC = React.memo(() => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Interactive Abstract Tech / Audio Mesh Canvas Background */}
      <TechHeroCanvas />

      {/* Soft gradient overlay for seamless visual transition */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-b from-transparent via-background/40 to-background"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-5xl px-6 text-center pointer-events-none"
      >
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-display text-5xl md:text-8xl font-bold mb-8 leading-[1.1] tracking-tight text-white"
        >
          Sua Música com <span className="text-primary italic">Som de Estúdio Profissional</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="text-lg md:text-xl text-zinc-300 mb-10 max-w-2xl mx-auto font-normal leading-relaxed"
        >
          Vou transformar suas gravações brutas em sonoridades prontas para as plataformas, unindo técnica avançada e sensibilidade musical.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex flex-col md:flex-row gap-4 justify-center pointer-events-auto"
        >
          <motion.a 
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            href="#works" 
            className="bg-primary hover:bg-cyan-300 text-black px-8 py-4 rounded-xl text-base md:text-lg font-bold transition-colors shadow-lg shadow-primary/30 flex items-center justify-center cursor-pointer"
          >
            Explorar Trabalhos
          </motion.a>
          <motion.a 
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            href="#diff" 
            className="bg-zinc-900/90 hover:bg-zinc-800 text-zinc-100 border border-zinc-700/80 hover:border-cyan-500/50 px-8 py-4 rounded-xl text-base md:text-lg font-semibold transition-all flex items-center justify-center gap-2 group shadow-sm cursor-pointer"
          >
            Ouvir a Diferença <PlayCircle className="group-hover:text-primary transition-colors shrink-0" size={22} />
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
});

HeroSection.displayName = 'HeroSection';

import React from 'react';
import { motion } from 'motion/react';
import { Music2, Instagram, Mail, Video } from 'lucide-react';

export const Footer: React.FC = React.memo(() => {
  return (
    <motion.footer 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.8 }}
      className="py-12 px-6 md:px-20 border-t border-zinc-800 bg-background-light"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-3">
          <div className="text-primary bg-primary/10 p-1.5 rounded-lg border border-primary/20">
            <Music2 size={18} />
          </div>
          <span className="font-display font-bold text-white tracking-tight">Iury Benicio</span>
        </div>
        <div className="text-zinc-500 text-sm">
          Projetado por <span className="text-zinc-300 font-medium">Iury Benicio</span> | 2026
        </div>
        <div className="flex items-center gap-6">
          <motion.a 
            whileHover={{ scale: 1.25 }} 
            href="#" 
            className="text-zinc-400 hover:text-primary transition-colors"
            aria-label="Instagram"
          >
            <Instagram size={19} />
          </motion.a>
          <motion.a 
            whileHover={{ scale: 1.25 }} 
            href="#" 
            className="text-zinc-400 hover:text-primary transition-colors"
            aria-label="Mail"
          >
            <Mail size={19} />
          </motion.a>
          <motion.a 
            whileHover={{ scale: 1.25 }} 
            href="#" 
            className="text-zinc-400 hover:text-primary transition-colors"
            aria-label="Video"
          >
            <Video size={19} />
          </motion.a>
        </div>
      </div>
    </motion.footer>
  );
});

Footer.displayName = 'Footer';

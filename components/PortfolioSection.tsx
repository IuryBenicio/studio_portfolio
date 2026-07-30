import React, { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PlayCircle } from 'lucide-react';
import { PROJECTS } from '../constants';
import { Project } from '../types';

export const PortfolioSection: React.FC = React.memo(() => {
  const [activeFilter, setActiveFilter] = useState<string>('Todos');

  const categories = useMemo(() => ['Todos', 'Drum Cover', 'R&B', 'Gospel'], []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'Todos') return PROJECTS;
    return PROJECTS.filter(p => p.category === activeFilter);
  }, [activeFilter]);

  const handleFilterClick = useCallback((cat: string) => {
    setActiveFilter(cat);
  }, []);

  return (
    <motion.section 
      id="works" 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 0.8 }}
      className="py-24 px-6 md:px-20 bg-background-light/30"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-3xl md:text-5xl font-bold mb-8 text-white tracking-tight"
          >
            Alguns Já Trabalhos Feitos
          </motion.h2>

          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex gap-3 overflow-x-auto pb-4 no-scrollbar"
          >
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => handleFilterClick(cat)}
                className={`relative whitespace-nowrap px-6 py-2.5 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                  activeFilter === cat 
                  ? 'text-black font-bold' 
                  : 'bg-zinc-900/80 text-zinc-400 border border-zinc-800 hover:text-zinc-200 hover:border-zinc-700'
                }`}
              >
                {activeFilter === cat && (
                  <motion.div
                    layoutId="activeFilterBg"
                    className="absolute inset-0 bg-primary rounded-full shadow-md shadow-primary/25"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project: Project, idx: number) => (
              <motion.div 
                key={project.id} 
                layout
                initial={{ opacity: 0, scale: 0.82, y: 50, rotate: idx % 2 === 0 ? -2 : 2 }}
                whileInView={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.85, y: 30 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.6, delay: (idx % 3) * 0.12, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 cursor-pointer hover:border-zinc-600 transition-colors shadow-xl"
              >
                <div 
                  className="aspect-square bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
                  style={{ backgroundImage: `url('${project.imageUrl}')` }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-6 opacity-90 group-hover:opacity-100 transition-opacity">
                  <h4 className="font-display text-xl font-bold text-white translate-y-2 group-hover:translate-y-0 transition-transform duration-300 tracking-tight">{project.title}</h4>
                  <p className="text-zinc-400 text-sm mb-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-300 delay-75">{project.description}</p>
                  {project.link && (
                    <motion.a 
                      href={project.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-primary transition-colors translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 duration-300 delay-100 cursor-pointer"
                    >
                      <PlayCircle className="text-white fill-white/20 group-hover:text-black" size={24} />
                    </motion.a>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.section>
  );
});

PortfolioSection.displayName = 'PortfolioSection';

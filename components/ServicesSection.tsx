import React from 'react';
import { motion } from 'motion/react';
import { Drum, Music, Disc, CheckCircle } from 'lucide-react';
import { SERVICES } from '../constants';
import { Service } from '../types';

interface ServiceIconProps {
  type: Service['iconType'];
  className?: string;
  size?: number;
}

const ServiceIcon: React.FC<ServiceIconProps> = ({ type, className, size = 24 }) => {
  switch (type) {
    case 'drum': return <Drum className={className} size={size} />;
    case 'note': return <Music className={className} size={size} />;
    case 'album': return <Disc className={className} size={size} />;
    default: return <Music className={className} size={size} />;
  }
};

export const ServicesSection: React.FC = React.memo(() => {
  return (
    <motion.section 
      id="services" 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 0.8 }}
      className="py-24 px-6 md:px-20 bg-background-light"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4 text-white tracking-tight">Serviços</h2>
          <p className="text-zinc-400 max-w-2xl mx-auto text-base">Soluções profissionais adaptadas para cada necessidade artística e técnica.</p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service: Service, idx: number) => {
            // Custom directional initial states per card for a dramatic multi-directional entrance
            const cardInitial = idx === 0 
              ? { opacity: 0, x: -90, rotate: -6, scale: 0.9 }
              : idx === 1 
              ? { opacity: 0, y: 90, scale: 0.85 }
              : { opacity: 0, x: 90, rotate: 6, scale: 0.9 };

            return (
              <motion.div 
                key={service.id} 
                initial={cardInitial}
                whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: service.isPopular ? 1.05 : 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.75, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -10, scale: service.isPopular ? 1.07 : 1.03 }}
                className={`relative p-8 rounded-2xl transition-colors duration-300 group ${
                  service.isPopular 
                    ? 'bg-zinc-900 border-2 border-primary shadow-2xl shadow-primary/20 md:scale-105 z-10' 
                    : 'bg-zinc-900/90 border border-zinc-800/90 hover:border-primary/50'
                }`}
              >
                {service.isPopular && (
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: 0.4, type: 'spring', stiffness: 400 }}
                    className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-black px-4 py-1 rounded-full text-xs font-bold tracking-wider uppercase shadow-md shadow-primary/30"
                  >
                    MAIS POPULAR
                  </motion.div>
                )}
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-colors ${
                  service.isPopular ? 'bg-primary' : 'bg-primary/10 group-hover:bg-primary'
                }`}>
                  <ServiceIcon type={service.iconType} className={service.isPopular ? 'text-black' : 'text-primary group-hover:text-black'} size={28} />
                </div>
                <h3 className="font-display text-2xl font-bold mb-4 text-white tracking-tight">{service.title}</h3>
                <p className="text-zinc-400 mb-6 leading-relaxed text-sm">{service.description}</p>
                <ul className="space-y-3 mb-8 text-sm text-zinc-400">
                  {service.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="flex items-center gap-2.5">
                      <CheckCircle className="text-primary w-4 h-4 shrink-0" /> {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
});

ServicesSection.displayName = 'ServicesSection';

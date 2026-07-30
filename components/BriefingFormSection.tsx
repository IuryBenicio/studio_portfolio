import React, { useState, useCallback } from 'react';
import { motion } from 'motion/react';
import { Send } from 'lucide-react';
import { FormData } from '../types';

export const BriefingFormSection: React.FC = React.memo(() => {
  const [formData, setFormData] = useState<FormData>({
    artistName: '',
    genre: '',
    trackCount: '',
    referenceLink: '',
    notes: ''
  });
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: '5f91753c-1b77-4978-bf62-eb1081534062',
          subject: `Novo Briefing de Mixagem: ${formData.artistName}`,
          from_name: formData.artistName,
          email: email,
          whatsapp: whatsapp,
          notes: formData.notes,
        })
      });

      const result = await response.json();

      if (result.success) {
        alert('Briefing enviado com sucesso! Entrarei em contato em breve.');
        setFormData({ artistName: '', genre: '', trackCount: '', referenceLink: '', notes: '' });
        setEmail('');
        setWhatsapp('');
      } else {
        alert('Ocorreu um erro ao enviar. Por favor, tente novamente ou entre em contato diretamente.');
      }
    } catch (error) {
      console.error('Erro ao enviar formulário:', error);
      alert('Erro de conexão. Verifique sua internet e tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, email, whatsapp]);

  return (
    <motion.section 
      id="briefing" 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 0.8 }}
      className="py-24 px-6 md:px-20"
    >
      <motion.div 
        initial={{ opacity: 0, scale: 0.85, y: 60, rotateX: -10 }}
        whileInView={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl mx-auto bg-zinc-900/90 border border-zinc-800 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden"
      >
        {/* Decorative glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] rounded-full pointer-events-none"></div>

        <div className="text-center mb-12 relative z-10">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-white tracking-tight">Briefing Técnico</h2>
          <p className="text-zinc-400 max-w-xl mx-auto text-sm md:text-base">Preencha os detalhes do seu projeto para receber uma análise técnica e orçamento personalizado.</p>
        </div>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10" onSubmit={handleSubmit}>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="flex flex-col gap-2 md:col-span-2"
          >
            <label htmlFor="artistName" className="text-sm font-medium text-zinc-300">Nome do Artista/Banda *</label>
            <input 
              id="artistName" 
              name="artistName"
              required
              value={formData.artistName}
              onChange={handleInputChange}
              className="bg-zinc-950/80 border border-zinc-800 rounded-xl p-3.5 text-zinc-100 focus:outline-none focus:border-primary transition-colors text-sm" 
              placeholder="Sua banda ou nome artístico" 
              type="text" 
            />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="flex flex-col gap-2"
          >
            <label htmlFor="email" className="text-sm font-medium text-zinc-300">Email para contato *</label>
            <input 
              id="email" 
              name="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-zinc-950/80 border border-zinc-800 rounded-xl p-3.5 text-zinc-100 focus:outline-none focus:border-primary transition-colors text-sm" 
              placeholder="seuemail@exemplo.com" 
              type="email" 
            />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="flex flex-col gap-2"
          >
            <label htmlFor="whatsapp" className="text-sm font-medium text-zinc-300">Número com WhatsApp para contato *</label>
            <input 
              id="whatsapp" 
              name="whatsapp"
              required
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              className="bg-zinc-950/80 border border-zinc-800 rounded-xl p-3.5 text-zinc-100 focus:outline-none focus:border-primary transition-colors text-sm" 
              placeholder="(00) 90000-0000" 
              type="tel" 
            />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ delay: 0.45, duration: 0.5 }}
            className="flex flex-col gap-2 md:col-span-2"
          >
            <label htmlFor="notes" className="text-sm font-medium text-zinc-300">Notas Adicionais & Visão Artística</label>
            <textarea 
              id="notes" 
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              className="bg-zinc-950/80 border border-zinc-800 rounded-xl p-3.5 text-zinc-100 focus:outline-none focus:border-primary transition-colors text-sm resize-none" 
              placeholder="Descreva o som que você está buscando..." 
              rows={4}
            ></textarea>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ delay: 0.55, duration: 0.5 }}
            className="md:col-span-2 mt-4"
          >
            <motion.button 
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              type="submit" 
              disabled={isSubmitting}
              className="w-full bg-primary hover:bg-cyan-300 text-black py-4 rounded-xl text-base md:text-lg font-bold transition-colors flex items-center justify-center gap-2 shadow-md shadow-primary/25 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
            >
              {isSubmitting ? 'Enviando...' : (
                <>Enviar Briefing <Send size={18} /></>
              )}
            </motion.button>
          </motion.div>
        </form>
      </motion.div>
    </motion.section>
  );
});

BriefingFormSection.displayName = 'BriefingFormSection';

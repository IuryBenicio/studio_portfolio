import React, { useState } from 'react';
import { AudioCompareCard } from './components/AudioCompareCard';
import { 
  Menu, X, PlayCircle, CheckCircle, 
  ArrowRight, Mail, Video, Facebook, 
  Instagram, Twitter, Disc, Music, Layers, Send
} from 'lucide-react';
import { NAV_LINKS, AUDIO_TRACKS, PROJECTS, SERVICES, GENRES } from './constants';
import { Service, Project } from './types';
import logo from './photos/logo.png'

// IMPORTANT: Replace this with your actual Web3Forms Access Key for iury620@gmail.com
const WEB3FORMS_ACCESS_KEY = '4f28f6fb-1af0-493b-97fc-438e94ac620f';

// Helper component for Icon Mapping
const ServiceIcon = ({ type, className, size }: { type: string, className?: string, size?: number }) => {
  switch (type) {
    case 'drum': return <Layers className={className} size={size} />;
    case 'note': return <Music className={className} size={size} />;
    case 'album': return <Disc className={className} size={size} />;
    default: return <Music className={className} size={size} />;
  }
};

const App: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('Todos');

  // Form State
  const [formData, setFormData] = useState({
    artistName: '',
    genre: GENRES[0],
    trackCount: '',
    referenceLink: '',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Filter Projects Logic
  const filteredProjects = activeFilter === 'Todos' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeFilter);
  
  // Unique Categories for Filter
  const categories = ['Todos', ...Array.from(new Set(PROJECTS.map(p => p.category)))];

  // Handle Input Change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle Form Submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Novo Briefing Técnico - ${formData.artistName}`,
          from_name: "StudioMix Portfolio",
          ...formData
        }),
      });

      const result = await response.json();

      if (result.success) {
        alert('Briefing enviado com sucesso! Iury Benicio entrará em contato em até 24h.');
        // Reset form
        setFormData({
          artistName: '',
          genre: GENRES[0],
          trackCount: '',
          referenceLink: '',
          notes: ''
        });
      } else {
        alert('Ocorreu um erro ao enviar. Verifique a configuração ou tente novamente.');
        console.error("Web3Forms Error:", result);
      }
    } catch (error) {
      alert('Erro de conexão. Por favor, tente novamente mais tarde.');
      console.error("Submission Error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* --- Header --- */}
      <header className="fixed top-0 z-50 w-full border-b border-zinc-200/5 bg-background/80 backdrop-blur-md px-6 md:px-20 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-primary">
              <img src="https://dccfcnhg8ntycdpp.public.blob.vercel-storage.com/logo" className="w-8 h-8 rounded" alt="Logo" />
            </div>
            <h2 className="text-xl font-bold tracking-tight text-white">Iury Benicio</h2>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map(link => (
              <a key={link.name} href={link.href} className="text-sm font-medium text-zinc-400 hover:text-primary transition-colors">
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <a href="#briefing" className="bg-primary text-white px-6 py-2.5 rounded-lg text-sm font-bold hover:bg-orange-600 transition-all shadow-lg shadow-primary/20">
              Falar Comigo
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-zinc-100" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-background-light border-b border-zinc-800 p-6 flex flex-col gap-4 md:hidden animate-in slide-in-from-top-2">
             {NAV_LINKS.map(link => (
              <a key={link.name} href={link.href} className="text-lg font-medium text-zinc-100" onClick={() => setIsMobileMenuOpen(false)}>
                {link.name}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* --- Hero Section --- */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/80 to-background"></div>
          <div 
            className="w-full h-full bg-cover bg-center opacity-30" 
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=2000')` }}
          ></div>
        </div>
        
        <div className="relative z-10 max-w-5xl px-6 text-center animate-in fade-in zoom-in duration-700">
          <h1 className="text-5xl md:text-8xl font-bold mb-8 leading-[1.1] tracking-tighter text-white">
            Sua Música com <span className="text-primary italic">Som de Estúdio Profissional</span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl mx-auto font-light">
            Engenheiro de Mixagem especializado em transformar gravações brutas em sonoridades prontas para as plataformas, unindo técnica avançada e sensibilidade artística.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <a href="#works" className="bg-primary text-white px-8 py-4 rounded-xl text-lg font-bold hover:scale-[1.02] transition-transform shadow-xl shadow-primary/25">
              Explorar Trabalhos
            </a>
            <a href="#diff" className="bg-zinc-800/50 backdrop-blur text-white border border-zinc-700 px-8 py-4 rounded-xl text-lg font-bold hover:bg-zinc-800 transition-all flex items-center justify-center gap-2 group">
              Ouvir a Diferença <PlayCircle className="group-hover:text-primary transition-colors" />
            </a>
          </div>
        </div>
      </section>

      {/* --- A/B Difference Section --- */}
      <section id="diff" className="py-24 px-6 md:px-20 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">A Diferença Técnica</h2>
              <p className="text-zinc-400 max-w-xl">
                Compare a qualidade da mixagem. Use o seletor para alternar instantaneamente entre o áudio bruto e o resultado final masterizado.
              </p>
            </div>
            <div className="px-4 py-2 bg-primary/10 text-primary text-xs font-bold rounded-lg border border-primary/20 animate-pulse-slow">
              RAW vs MIXED
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {AUDIO_TRACKS.map((track) => (
              <AudioCompareCard key={track.id} track={track} />
            ))}
          </div>
        </div>
      </section>

      {/* --- Portfolio Section --- */}
      <section id="works" className="py-24 px-6 md:px-20 bg-background-light/30">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-8 text-white">Trabalhos Selecionados</h2>
            <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
              {categories.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`whitespace-nowrap px-6 py-2 rounded-full text-sm font-bold transition-all ${
                    activeFilter === cat 
                    ? 'bg-primary text-white shadow-md shadow-primary/20' 
                    : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:border-zinc-600'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project: Project) => (
              <div key={project.id} className="group relative bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 cursor-pointer hover:border-zinc-600 transition-colors">
                <div 
                  className="aspect-square bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                  style={{ backgroundImage: `url('${project.imageUrl}')` }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-6 opacity-90 group-hover:opacity-100 transition-opacity">
                  <h4 className="text-xl font-bold text-white translate-y-2 group-hover:translate-y-0 transition-transform duration-300">{project.title}</h4>
                  <p className="text-zinc-400 text-sm mb-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-300 delay-75">{project.description}</p>
                  <button className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-primary transition-all translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 duration-300 delay-100">
                    <a href={project.link}><PlayCircle className="text-white fill-white/20" /></a>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Services Section --- */}
      <section id="services" className="py-24 px-6 md:px-20 bg-background-light">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">Serviços</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">Soluções profissionais adaptadas para cada necessidade artística e técnica.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.map((service: Service) => (
              <div 
                key={service.id} 
                className={`relative p-8 rounded-2xl transition-all duration-300 group ${
                  service.isPopular 
                    ? 'bg-zinc-900 border-2 border-primary shadow-2xl shadow-primary/10 scale-105 z-10' 
                    : 'bg-zinc-900 border border-zinc-800 hover:border-primary/50 hover:-translate-y-1'
                }`}
              >
                {service.isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-xs font-bold tracking-wide shadow-lg">
                    MAIS POPULAR
                  </div>
                )}
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-colors ${
                  service.isPopular ? 'bg-primary' : 'bg-primary/10 group-hover:bg-primary'
                }`}>
                  <ServiceIcon type={service.iconType} className={service.isPopular ? 'text-white' : 'text-primary group-hover:text-white'} size={28} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">{service.title}</h3>
                <p className="text-zinc-400 mb-6 leading-relaxed text-sm">{service.description}</p>
                <ul className="space-y-3 mb-8 text-sm text-zinc-500">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <CheckCircle className="text-primary w-4 h-4 shrink-0" /> {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Briefing Form Section --- */}
      <section id="briefing" className="py-24 px-6 md:px-20">
        <div className="max-w-4xl mx-auto bg-zinc-900 border border-zinc-800 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
          {/* Decorative glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[100px] rounded-full pointer-events-none"></div>

          <div className="text-center mb-12 relative z-10">
            <h2 className="text-3xl font-bold mb-4 text-white">Briefing Técnico</h2>
            <p className="text-zinc-400">Pronto para elevar o nível do seu projeto? Preencha os detalhes técnicos abaixo.</p>
          </div>

          <form className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-2">
              <label htmlFor="artistName" className="text-sm font-medium text-zinc-400">Nome do Artista/Banda</label>
              <input 
                id="artistName" 
                name="artistName" 
                value={formData.artistName} 
                onChange={handleInputChange} 
                required 
                className="bg-zinc-800 border border-zinc-700 rounded-lg p-3 focus:border-primary focus:ring-1 focus:ring-primary text-white outline-none transition-colors" 
                placeholder="Sua banda" 
                type="text" 
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="genre" className="text-sm font-medium text-zinc-400">Gênero Principal</label>
              <select 
                id="genre" 
                name="genre" 
                value={formData.genre} 
                onChange={handleInputChange} 
                required
                className="bg-zinc-800 border border-zinc-700 rounded-lg p-3 focus:border-primary focus:ring-1 focus:ring-primary text-white outline-none transition-colors appearance-none"
              >
                {GENRES.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="trackCount" className="text-sm font-medium text-zinc-400">Número de Tracks (Canais)</label>
              <input 
                id="trackCount" 
                name="trackCount" 
                value={formData.trackCount} 
                onChange={handleInputChange} 
                min="1" 
                className="bg-zinc-800 border border-zinc-700 rounded-lg p-3 focus:border-primary focus:ring-1 focus:ring-primary text-white outline-none transition-colors" 
                placeholder="Ex: 48" 
                type="number" 
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="referenceLink" className="text-sm font-medium text-zinc-400">Link de Referência</label>
              <input 
                id="referenceLink" 
                name="referenceLink" 
                value={formData.referenceLink} 
                onChange={handleInputChange} 
                className="bg-zinc-800 border border-zinc-700 rounded-lg p-3 focus:border-primary focus:ring-1 focus:ring-primary text-white outline-none transition-colors" 
                placeholder="Spotify / YouTube URL" 
                type="url" 
              />
            </div>
            <div className="flex flex-col gap-2 md:col-span-2">
              <label htmlFor="notes" className="text-sm font-medium text-zinc-400">Notas Adicionais & Visão Artística</label>
              <textarea 
                id="notes" 
                name="notes" 
                value={formData.notes} 
                onChange={handleInputChange} 
                className="bg-zinc-800 border border-zinc-700 rounded-lg p-3 focus:border-primary focus:ring-1 focus:ring-primary text-white outline-none transition-colors resize-none" 
                placeholder="Descreva o som que você está buscando..." 
                rows={4}
              ></textarea>
            </div>
            <div className="md:col-span-2 mt-4">
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-primary text-white py-4 rounded-xl text-lg font-bold hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Enviando...' : (
                  <>Enviar Briefing <Send size={20} /></>
                )}
              </button>
              <p className="text-center text-zinc-500 text-xs mt-4">Retorno garantido em até 24 horas úteis.</p>
            </div>
          </form>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="py-12 px-6 md:px-20 border-t border-zinc-800 bg-background-light">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
             <div className="text-primary bg-primary/10 p-1 rounded-md">
                <Music size={20} />
            </div>
            <span className="font-bold tracking-tight text-white">Iury Benicio</span>
          </div>
          <div className="text-zinc-500 text-sm">
            Projetado e codificado por <span className="text-zinc-300">Iury Benicio</span> | 2026
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-zinc-400 hover:text-primary transition-colors transform hover:scale-110"><Instagram size={20} /></a>
            <a href="#" className="text-zinc-400 hover:text-primary transition-colors transform hover:scale-110"><Mail size={20} /></a>
            <a href="#" className="text-zinc-400 hover:text-primary transition-colors transform hover:scale-110"><Video size={20} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
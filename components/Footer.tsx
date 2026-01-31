import React from 'react';
import { Github, Mail, ArrowUp, Command, Hexagon, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Início', id: 'home' },
    { name: 'Expertise', id: 'stack' },
    { name: 'Projetos', id: 'projects' },
    { name: 'Criativo', id: 'creative' },
    { name: 'Sobre Mim', id: 'about' },
  ];

  const services = [
    "AI Agents Development",
    "Automated Sales Funnels",
    "n8n Workflow Design",
    "LLM Integration",
    "Voice AI Telephony",
    "Web Scraping & Data"
  ];

  return (
    <footer className="relative z-10 bg-midnight-950 border-t border-white/10 overflow-hidden pt-24" id="contact">

      {/* Background Watermark */}
      <div className="absolute left-1/2 -translate-x-1/2 top-10 select-none pointer-events-none opacity-[0.03]">
        <span className="text-[15vw] font-display font-bold text-white leading-none whitespace-nowrap">
          SYSTEM_OFF
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Main Grid Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-24">

          {/* Column 1: Brand */}
          <div className="md:col-span-4 space-y-6">
            <div className="flex items-center gap-2 text-white font-display font-bold text-xl tracking-widest">
              <Hexagon size={24} className="text-gold-500 fill-gold-500/20" />
              GUSTAVO.AI
            </div>
            <p className="text-slate-400 font-sans leading-relaxed text-sm max-w-sm">
              Engenharia de Software focada em Inteligência Artificial e Automação de Receita. Transformando processos manuais em máquinas de lucro autônomas.
            </p>
            <div className="pt-4 flex gap-4">
              <a
                href="https://wa.me/5588921658411"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center border border-white/10 rounded-full text-slate-400 hover:text-gold-500 hover:border-gold-500 hover:bg-gold-500/10 transition-all"
                aria-label="WhatsApp"
              >
                <Phone size={18} />
              </a>
              <a
                href="https://github.com/GustavoCostaSilva"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center border border-white/10 rounded-full text-slate-400 hover:text-gold-500 hover:border-gold-500 hover:bg-gold-500/10 transition-all"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="md:col-span-2 md:col-start-6 space-y-6">
            <h4 className="text-gold-500 font-mono text-xs uppercase tracking-widest font-bold">Navegação</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' })}
                    className="text-slate-400 hover:text-white hover:translate-x-1 transition-all text-sm font-sans uppercase tracking-wide flex items-center gap-2"
                  >
                    <span className="w-1 h-1 bg-gold-500 opacity-0 group-hover:opacity-100"></span>
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="md:col-span-3 space-y-6">
            <h4 className="text-gold-500 font-mono text-xs uppercase tracking-widest font-bold">Capacidades</h4>
            <ul className="grid grid-cols-1 gap-2">
              {services.map((service, index) => (
                <li key={index} className="text-slate-400 text-sm font-mono flex items-center gap-2">
                  <span className="text-white/20">/</span> {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Back to Top */}
          <div className="md:col-span-2 flex flex-col justify-end items-end">
            <button
              onClick={scrollToTop}
              className="group flex flex-col items-center gap-2 text-gold-500 hover:text-white transition-colors"
            >
              <div className="w-12 h-12 border border-gold-500/30 rounded-none flex items-center justify-center group-hover:bg-gold-500 group-hover:border-gold-500 transition-all">
                <ArrowUp size={20} className="group-hover:text-black" />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest">Topo</span>
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 py-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col md:flex-row items-center gap-6 text-[10px] font-mono uppercase tracking-widest text-slate-500">
            <span>© 2026 Gustavo | AI Engineer.</span>
            <span className="hidden md:inline text-white/10">|</span>
            <span>All Systems Operational.</span>
          </div>

          <div className="flex items-center gap-6 bg-white/5 px-4 py-2 rounded-full border border-white/5">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-[10px] font-mono font-bold text-slate-300">API: ONLINE</span>
            </div>
            <div className="w-px h-3 bg-white/10"></div>
            <div className="flex items-center gap-2">
              <Command size={12} className="text-gold-500" />
              <span className="text-[10px] font-mono font-bold text-slate-300">V.2.4.0</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
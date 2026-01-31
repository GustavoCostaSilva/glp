import React from 'react';
import { Web3MediaHero } from "./ui/web3media-hero";

const Hero: React.FC = () => {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="home">
      <Web3MediaHero
        logo="GUSTAVO | AI ENGINEER"
        navigation={[
          { label: "Início", onClick: () => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' }) },
          { label: "Expertise", onClick: () => document.getElementById('stack')?.scrollIntoView({ behavior: 'smooth' }) },
          { label: "Projetos", onClick: scrollToProjects },
          { label: "Sobre Mim", onClick: () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }) },
          { label: "Contato", onClick: scrollToContact },
        ]}
        title={
          <div className="flex flex-col items-start">
             <span className="text-2xl md:text-3xl font-mono text-gold-400 mb-2 tracking-widest uppercase opacity-80">
               Transformo Operações Manuais
             </span>
             <span className="block">EM ECOSSISTEMAS</span>
          </div>
        }
        highlightedText="DE IA AUTÔNOMOS"
        subtitle="Não entrego apenas código. Desenvolvo agentes inteligentes, automações complexas (n8n) e arquiteturas de Big Data que reduzem custos e multiplicam receitas."
        ctaButton={{
          label: "Ver Soluções Reais",
          onClick: scrollToProjects,
        }}
      >
        <span className="block mt-4 text-slate-400 font-mono tracking-wider">
          Especialista em n8n, Python & LLMs.
        </span>
      </Web3MediaHero>
    </div>
  );
};

export default Hero;
import React, { useState } from 'react';
import { Code2, Database } from 'lucide-react';
import { motion } from 'framer-motion';
import { Project } from '../types';
import { cn } from '../lib/utils';

const projects: Project[] = [
  {
    id: 1,
    title: 'Vortex Sales Bot',
    sector: 'WhatsApp AI Agents',
    year: '2024',
    description: 'Agentes autônomos que vivem dentro do WhatsApp. O sistema não apenas responde: ele qualifica leads, quebra objeções e fecha vendas sozinhos 24/7, sem intervenção humana. Integração nativa com CRM para atualização em tempo real.',
    tags: ['OpenAI', 'WhatsApp API', 'n8n', 'Vector DB'],
    metrics: [
      { label: 'Conversão Automática', value: '18%' },
      { label: 'Tempo de Resposta', value: '< 2s' },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1611746872915-64382b5c76da?q=80&w=2670&auto=format&fit=crop',
    link: '#'
  },
  {
    id: 2,
    title: 'Nexus Voice AI',
    sector: 'AI Telephony',
    year: '2024',
    description: 'Automação de chamadas telefônicas com voz ultra-realista e latência zero. A IA realiza prospecção fria (Cold Calling), agendamentos e suporte ao cliente via telefone, mantendo conversas fluidas e naturais.',
    tags: ['Vapi.ai', 'Twilio', 'Python', 'FastAPI'],
    metrics: [
      { label: 'Ligações/Dia', value: '5k+' },
      { label: 'Custo vs Humano', value: '-80%' },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2670&auto=format&fit=crop',
    link: '#'
  },
  {
    id: 3,
    title: 'Genesis Product Forge',
    sector: 'AI Software Engineering',
    year: '2024',
    description: 'Pipelines avançados que utilizam Agentes de IA para conceber, codificar e lançar micro-SaaS completos. Desde a geração da ideia até o deploy da infraestrutura, acelerando o ciclo de desenvolvimento de produtos digitais.',
    tags: ['Claude 3.5', 'Cursor', 'Docker', 'Vercel'],
    metrics: [
      { label: 'Time-to-Market', value: '3 Dias' },
      { label: 'Código Gerado', value: '100%' },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=2670&auto=format&fit=crop',
    link: '#'
  },
  {
    id: 4,
    title: 'Vibe Coding Interfaces',
    sector: 'High-End Frontend',
    year: '2023',
    description: 'Criação de sites e interfaces web com estética "Midnight & Gold" utilizando Vibe Coding (AI-Assisted Dev). Foco em animações fluidas, performance extrema e experiências de usuário imersivas.',
    tags: ['React', 'Framer Motion', 'Tailwind', 'Three.js'],
    metrics: [
      { label: 'Performance', value: '100/100' },
      { label: 'Retenção Visual', value: 'High' },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2670&auto=format&fit=crop',
    link: '#'
  },
  {
    id: 5,
    title: 'Synth Media Studio',
    sector: 'Generative AI Video/Image',
    year: '2024',
    description: 'Produção automatizada de ativos visuais de alta fidelidade. Criação de imagens publicitárias e vídeos sintéticos para marketing utilizando fluxos complexos de ComfyUI e modelos de difusão customizados.',
    tags: ['Midjourney', 'Runway Gen-2', 'ComfyUI', 'FFmpeg'],
    metrics: [
      { label: 'Custo de Produção', value: '$0.05' },
      { label: 'Output Diário', value: '500+' },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2574&auto=format&fit=crop',
    link: '#'
  },
  {
    id: 6,
    title: 'Architect Prompt Core',
    sector: 'Prompt Engineering',
    year: '2023',
    description: 'Engenharia de Prompt estruturada (XML/Markdown) para extrair raciocínio complexo de LLMs. Criação de "System Prompts" à prova de falhas para aplicações corporativas críticas, reduzindo alucinações.',
    tags: ['Chain-of-Thought', 'XML Tags', 'Evaluation', 'DSPy'],
    metrics: [
      { label: 'Precisão Lógica', value: '99.9%' },
      { label: 'Redução de Tokens', value: '30%' },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2565&auto=format&fit=crop',
    link: '#'
  }
];

const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative w-full mb-32 last:mb-0"
    >
      {/* Dynamic Connector Line */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-white/10 hidden md:block -ml-8 lg:-ml-12">
        <motion.div 
          animate={isHovered ? { height: '100%', opacity: 1 } : { height: '0%', opacity: 0 }}
          className="w-full bg-gold-500 origin-top"
          transition={{ duration: 0.5 }}
        />
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        
        {/* Visual Column (Image) */}
        <div className="lg:col-span-7 relative min-h-[400px] lg:min-h-[500px] overflow-hidden rounded-sm border border-white/10 group-hover:border-gold-500/50 transition-colors duration-500">
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-midnight-950/20 group-hover:bg-transparent z-10 transition-colors duration-500 mix-blend-multiply"></div>
          
          {/* Tech Scanline Effect */}
          <div className={cn(
            "absolute inset-0 z-20 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20",
            isHovered ? "opacity-10" : "opacity-30"
          )}></div>
          
          {/* Image */}
          <motion.img 
            src={project.imageUrl} 
            alt={project.title}
            className="absolute inset-0 w-full h-full object-cover filter grayscale contrast-125 transition-all duration-700"
            animate={isHovered ? { scale: 1.05, filter: "grayscale(0%) contrast(110%)" } : { scale: 1, filter: "grayscale(100%) contrast(125%)" }}
          />

          {/* Floating ID Tag */}
          <div className="absolute top-6 left-6 z-30 bg-midnight-950/90 backdrop-blur border border-white/20 px-4 py-2 flex items-center gap-3">
             <span className="font-mono text-gold-500 font-bold text-lg">0{project.id}</span>
             <div className="h-4 w-px bg-white/20"></div>
             <span className="font-display uppercase tracking-widest text-xs text-white">{project.sector}</span>
          </div>
        </div>

        {/* Info Column */}
        <div className="lg:col-span-5 flex flex-col justify-center py-4 h-full">
          
          <div>
            {/* Header */}
            <div className="flex justify-between items-end mb-6 border-b border-white/10 pb-6 group-hover:border-gold-500/30 transition-colors">
               <h3 className="text-4xl md:text-5xl lg:text-5xl font-display font-bold text-white uppercase leading-none tracking-tight">
                 {project.title}
               </h3>
               <span className="font-mono text-slate-500 text-sm">{project.year}</span>
            </div>

            {/* Description */}
            <div className="mb-8 relative pl-4 border-l-2 border-white/10 group-hover:border-gold-500 transition-colors">
               <p className="text-slate-400 font-sans text-lg leading-relaxed">
                 {project.description}
               </p>
            </div>

            {/* Tech Stack Chips */}
            <div className="">
               <h4 className="text-xs font-mono uppercase text-slate-500 mb-4 tracking-widest flex items-center gap-2">
                 <Code2 size={12} /> Stack Utilizada
               </h4>
               <div className="flex flex-wrap gap-2">
                 {project.tags.map((tag, i) => (
                   <span 
                    key={i} 
                    className="px-3 py-1 bg-white/5 border border-white/10 text-xs font-mono text-gold-100 uppercase tracking-wide hover:border-gold-500/50 hover:text-gold-400 transition-colors cursor-default"
                   >
                     {tag}
                   </span>
                 ))}
               </div>
            </div>
          </div>

        </div>
      </div>
    </motion.div>
  );
};

const Projects: React.FC = () => {
  return (
    <section className="relative z-10 py-32 bg-midnight-950" id="projects">
      {/* Background Decor */}
      <div className="absolute left-0 top-1/4 w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-6 border-b border-white/10 pb-8">
          <div className="border-l-4 border-gold-500 pl-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-gold-500 font-display font-bold tracking-[0.2em] uppercase text-sm mb-2 flex items-center gap-2">
                 <Database size={14} /> Selected Works
              </h2>
            </motion.div>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-7xl font-display font-bold text-white tracking-tighter uppercase leading-[0.9]"
            >
              Soluções <br/><span className="text-transparent stroke-text text-slate-700">De Alto Impacto</span>
            </motion.h3>
          </div>
          
          <div className="hidden md:flex flex-col items-end gap-2 text-right">
             <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">
               Projetos Recentes // 2023-2024
             </span>
             <div className="flex gap-1">
               {projects.map((_, i) => (
                 <div key={i} className="w-12 h-1 bg-white/10 rounded-full overflow-hidden">
                    <div className="w-full h-full bg-gold-500/50"></div>
                 </div>
               ))}
             </div>
          </div>
        </div>

        {/* Projects List */}
        <div className="flex flex-col">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default Projects;
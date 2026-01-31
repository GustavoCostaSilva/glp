import React from 'react';
import { Workflow, Brain, Database, Terminal, Cpu, Network, Code2, Layers, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const stackItems = [
  {
    id: "01",
    icon: <Workflow className="text-white" size={32} />,
    bgIcon: <Network className="text-gold-500/10" size={120} />,
    title: "Orquestração & Automação",
    description: "Criação de fluxos complexos, integração entre CRMs, gateways de pagamento e IAs sem atrito.",
    tags: ["n8n", "Webhooks", "API Rest", "Docker"],
    status: "Active"
  },
  {
    id: "02",
    icon: <Brain className="text-white" size={32} />,
    bgIcon: <Cpu className="text-gold-500/10" size={120} />,
    title: "Inteligência Artificial",
    description: "Integração com OpenAI/Anthropic para criar assistentes de vendas, triagem de leads e suporte autônomo.",
    tags: ["LLMs", "LangChain", "OpenAI", "Vector DB"],
    status: "Training"
  },
  {
    id: "03",
    icon: <Database className="text-white" size={32} />,
    bgIcon: <Terminal className="text-gold-500/10" size={120} />,
    title: "Engenharia de Dados",
    description: "Scripts de alta performance para tratamento de dados públicos, Web Scraping e gestão de bancos.",
    tags: ["Python", "Pandas", "Supabase", "PostgreSQL"],
    status: "Processing"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15
    }
  }
};

const Stack: React.FC = () => {
  return (
    <section className="relative z-10 py-32 bg-midnight-950 overflow-hidden" id="stack">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold-900/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-20 gap-4 border-l-2 border-gold-500 pl-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-gold-500 font-display font-bold tracking-[0.2em] uppercase text-sm flex items-center gap-2">
                <Layers size={14} /> Arsenal Tecnológico
              </h2>
            </motion.div>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-6xl font-display font-bold text-white tracking-tighter uppercase"
            >
              Ferramentas <span className="text-transparent stroke-text text-slate-700">do Futuro</span>
            </motion.h3>
        </div>
        
        {/* Cards Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-8"
        >
          {stackItems.map((item) => (
            <motion.div 
              key={item.id}
              variants={itemVariants}
              className="group relative"
            >
              {/* Card Container */}
              <div className="relative h-full bg-midnight-900/40 backdrop-blur-sm border border-white/10 p-8 flex flex-col overflow-hidden transition-all duration-500 group-hover:border-gold-500/50 group-hover:bg-midnight-900/60 group-hover:shadow-[0_0_30px_rgba(245,158,11,0.1)]">
                
                {/* Background Large Icon */}
                <div className="absolute -right-8 -top-8 rotate-12 opacity-50 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-6">
                    {item.bgIcon}
                </div>

                {/* Top Bar */}
                <div className="flex justify-between items-start mb-8 relative z-10">
                   <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-white/10 to-transparent border border-white/20 flex items-center justify-center group-hover:border-gold-500/50 transition-colors">
                      {item.icon}
                   </div>
                   <span className="font-mono text-4xl text-white/5 font-bold select-none group-hover:text-gold-500/10 transition-colors">
                     {item.id}
                   </span>
                </div>

                {/* Content */}
                <div className="relative z-10 flex-1">
                   <h4 className="text-xl font-display font-bold text-white mb-4 uppercase tracking-wider group-hover:text-gold-400 transition-colors">
                     {item.title}
                   </h4>
                   <p className="text-slate-400 text-sm leading-relaxed mb-8 font-mono border-l border-white/10 pl-4 group-hover:border-gold-500/30 transition-colors">
                     {item.description}
                   </p>
                </div>

                {/* Tags */}
                <div className="relative z-10 flex flex-wrap gap-2 pt-6 border-t border-white/5 group-hover:border-gold-500/20 transition-colors">
                   {item.tags.map((tag, i) => (
                     <span key={i} className="text-[10px] uppercase font-bold tracking-wider text-slate-500 bg-black/40 px-3 py-1.5 border border-white/5 rounded hover:text-gold-400 hover:border-gold-500/30 transition-all cursor-default">
                       {tag}
                     </span>
                   ))}
                </div>

                {/* Bottom Status Bar */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-500/0 to-transparent group-hover:via-gold-500/50 transition-all duration-500"></div>
                
                {/* Corner Accents */}
                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/20 group-hover:border-gold-500 transition-colors"></div>
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/20 group-hover:border-gold-500 transition-colors"></div>

              </div>
              
              {/* Connecting line (Desktop only visual) */}
              <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-px bg-white/5 z-0 group-last:hidden"></div>
            </motion.div>
          ))}
        </motion.div>
        
        {/* Bottom Technical Label */}
        <div className="mt-12 flex justify-center opacity-40">
           <div className="flex items-center gap-2 font-mono text-[10px] text-gold-500 tracking-[0.3em] uppercase">
             <Zap size={10} />
             <span>System Architecture v2.4</span>
             <Zap size={10} />
           </div>
        </div>

      </div>
    </section>
  );
};

export default Stack;
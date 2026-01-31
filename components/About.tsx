import React from 'react';
import { Target, TrendingUp, ShieldCheck, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
    return (
        <section className="relative z-10 py-32 bg-midnight-950 overflow-hidden" id="about">
            {/* Background Decor */}
            <div className="absolute right-0 top-0 w-[40%] h-full bg-gradient-to-l from-gold-900/5 to-transparent pointer-events-none"></div>
            <div className="absolute left-10 bottom-10 text-[20rem] font-display font-bold text-white/5 pointer-events-none select-none leading-none -z-10">
                DEV
            </div>

            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-16 items-center">

                {/* Left Column: Operator Card Visual */}
                <div className="lg:col-span-5 relative order-2 lg:order-1">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative group"
                    >
                        {/* Glow Effect */}
                        <div className="absolute -inset-1 bg-gradient-to-b from-gold-500/20 to-transparent blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                        {/* Card Container */}
                        <div className="bg-midnight-900 border border-white/10 p-2 relative z-10">
                            {/* Corner Accents */}
                            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-gold-500"></div>
                            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-gold-500"></div>

                            {/* Image Area */}
                            <div className="relative h-[400px] overflow-hidden bg-midnight-950 mb-2">
                                <img
                                    src="/galeria/_1oiilwf4ol2x2ptpgzp7_2.png"
                                    alt="Gustavo - AI Engineer"
                                    className="w-full h-full object-cover filter grayscale contrast-125 hover:grayscale-0 transition-all duration-700 opacity-80 hover:opacity-100"
                                />
                                {/* Scanline Overlay */}
                                <div className="absolute inset-0 bg-[linear-gradient(transparent_2px,#000_3px)] opacity-20 pointer-events-none"></div>

                                {/* Status Label */}
                                <div className="absolute bottom-4 left-4 bg-gold-500 text-black px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest">
                                    Operator: Online
                                </div>
                            </div>

                            {/* Attributes HUD */}
                            <div className="bg-black/50 p-6 space-y-4">
                                <div>
                                    <div className="flex justify-between text-[10px] uppercase font-mono text-slate-400 mb-1">
                                        <span>AI Architecture</span>
                                        <span className="text-gold-500">98%</span>
                                    </div>
                                    <div className="h-1 w-full bg-white/10">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: '98%' }}
                                            transition={{ duration: 1.5, delay: 0.2 }}
                                            className="h-full bg-gold-500"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between text-[10px] uppercase font-mono text-slate-400 mb-1">
                                        <span>Business Logic</span>
                                        <span className="text-gold-500">100%</span>
                                    </div>
                                    <div className="h-1 w-full bg-white/10">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: '100%' }}
                                            transition={{ duration: 1.5, delay: 0.4 }}
                                            className="h-full bg-gold-500"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between text-[10px] uppercase font-mono text-slate-400 mb-1">
                                        <span>Data Engineering</span>
                                        <span className="text-gold-500">92%</span>
                                    </div>
                                    <div className="h-1 w-full bg-white/10">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: '92%' }}
                                            transition={{ duration: 1.5, delay: 0.6 }}
                                            className="h-full bg-gold-500"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Right Column: Copy & Value Prop */}
                <div className="lg:col-span-7 order-1 lg:order-2">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center gap-4 mb-8">
                            <div className="h-px w-12 bg-gold-500"></div>
                            <span className="text-gold-500 font-display font-bold tracking-[0.2em] uppercase text-sm">
                                O Diferencial Competitivo
                            </span>
                        </div>

                        <h3 className="text-4xl md:text-6xl font-display font-bold text-white mb-10 leading-[0.9] uppercase">
                            Não apenas código. <br />
                            <span className="text-transparent stroke-text text-gold-600">Engenharia de Receita.</span>
                        </h3>

                        <div className="space-y-8">
                            <div className="flex gap-6">
                                <div className="mt-1">
                                    <div className="p-3 bg-white/5 border border-white/10 text-gold-500">
                                        <TrendingUp size={24} />
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-xl font-display font-bold text-white uppercase mb-2">Visão de Negócio (Growth)</h4>
                                    <p className="text-slate-400 font-sans font-light leading-relaxed max-w-md">
                                        Diferente de devs tradicionais, minha origem em Vendas (Dibai Sales) me faz priorizar o ROI. Cada linha de código deve servir a um propósito: <strong>Reduzir Custos</strong> ou <strong>Aumentar Vendas</strong>.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-6">
                                <div className="mt-1">
                                    <div className="p-3 bg-white/5 border border-white/10 text-gold-500">
                                        <ShieldCheck size={24} />
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-xl font-display font-bold text-white uppercase mb-2">Confiabilidade Enterprise</h4>
                                    <p className="text-slate-400 font-sans font-light leading-relaxed max-w-md">
                                        Sistemas que não caem. Arquiteturas escaláveis em nuvem (AWS/Supabase) e automações n8n com tratamento de erros robusto. Construo para o longo prazo.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-6">
                                <div className="mt-1">
                                    <div className="p-3 bg-white/5 border border-white/10 text-gold-500">
                                        <Target size={24} />
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-xl font-display font-bold text-white uppercase mb-2">Execução Full-Cycle</h4>
                                    <p className="text-slate-400 font-sans font-light leading-relaxed max-w-md">
                                        Da extração de dados brutos (Scraping) até o fechamento da venda via IA no WhatsApp. Eu orquestro o funil inteiro tecnologicamente.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

            </div>
        </section>
    );
};

export default About;
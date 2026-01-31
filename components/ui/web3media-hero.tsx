import React, { useMemo, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform, MotionValue } from "framer-motion";
import { cn } from "../../lib/utils";
import { ArrowRight, Terminal, Activity, Cpu, Wifi, Plus } from "lucide-react";

interface Web3MediaHeroProps {
  logo?: string;
  navigation?: Array<{
    label: string;
    onClick?: () => void;
  }>;
  title: React.ReactNode;
  highlightedText?: string;
  subtitle: string;
  ctaButton?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
  children?: React.ReactNode;
  showHeader?: boolean;
}

const TechTicker = () => (
  <div className="absolute left-6 bottom-32 top-32 w-px hidden xl:flex flex-col items-center justify-between z-10 overflow-hidden opacity-30 pointer-events-none">
    <div className="w-px h-full bg-gradient-to-b from-transparent via-gold-500 to-transparent absolute"></div>
    <motion.div 
      animate={{ y: [0, -1000] }}
      transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
      className="flex flex-col gap-12 items-center py-4"
    >
      {Array.from({ length: 20 }).map((_, i) => (
         <span key={i} className="text-[9px] font-mono text-gold-500/50 rotate-180 whitespace-nowrap" style={{ writingMode: 'vertical-rl' }}>
            SYS.OP.0{i} // GOLD.STD // KERNEL_PANIC_FALSE
         </span>
      ))}
    </motion.div>
  </div>
);

const HUD = ({ mouseX, mouseY }: { mouseX: MotionValue<number>, mouseY: MotionValue<number> }) => {
    const rotateX = useTransform(mouseY, [-1, 1], [5, -5]);
    const rotateY = useTransform(mouseX, [-1, 1], [-5, 5]);

    return (
        <motion.div 
            style={{ rotateX, rotateY, perspective: 1000 }}
            className="absolute inset-0 pointer-events-none flex items-center justify-center z-0"
        >
            {/* Rotating Outer Ring */}
            <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                className="w-[500px] h-[500px] lg:w-[850px] lg:h-[850px] border border-white/5 rounded-full flex items-center justify-center border-dashed opacity-50"
            />
            {/* Counter Rotating Inner Ring */}
            <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute w-[350px] h-[350px] lg:w-[600px] lg:h-[600px] border border-gold-500/10 rounded-full border-dotted"
            />
            {/* Scanning horizontal line */}
            <div className="absolute w-full h-full overflow-hidden opacity-10">
                 <motion.div 
                    animate={{ top: ['0%', '100%'] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    className="absolute left-0 right-0 h-px bg-gold-500 shadow-[0_0_40px_rgba(245,158,11,0.8)]"
                 />
            </div>
        </motion.div>
    );
};

const ParallaxStarField = ({ mouseX, mouseY }: { mouseX: MotionValue<number>, mouseY: MotionValue<number> }) => {
  const starsBg = useMemo(() => Array.from({ length: 40 }).map((_, i) => ({
    id: `bg-${i}`,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    size: Math.random() * 1.5 + 1,
    opacity: Math.random() * 0.3 + 0.1,
  })), []);

  const starsFg = useMemo(() => Array.from({ length: 20 }).map((_, i) => ({
    id: `fg-${i}`,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    size: Math.random() * 2 + 1.5,
    opacity: Math.random() * 0.5 + 0.3,
  })), []);

  const xBg = useTransform(mouseX, [-1, 1], [-20, 20]);
  const yBg = useTransform(mouseY, [-1, 1], [-20, 20]);
  
  const xFg = useTransform(mouseX, [-1, 1], [-50, 50]);
  const yFg = useTransform(mouseY, [-1, 1], [-50, 50]);

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Background Layer (Slow) */}
      <motion.div style={{ x: xBg, y: yBg }} className="absolute inset-[-100px] w-[120%] h-[120%]">
        {starsBg.map((star) => (
          <motion.div
            key={star.id}
            className="absolute rounded-full bg-slate-400"
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
              opacity: star.opacity,
            }}
            animate={{ opacity: [star.opacity, star.opacity * 1.5, star.opacity] }}
            transition={{ duration: Math.random() * 3 + 2, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </motion.div>

      {/* Foreground Layer (Fast + Gold) */}
      <motion.div style={{ x: xFg, y: yFg }} className="absolute inset-[-100px] w-[120%] h-[120%]">
        {starsFg.map((star) => (
          <motion.div
            key={star.id}
            className="absolute rounded-full bg-gold-200 shadow-[0_0_10px_rgba(245,158,11,0.5)]"
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
              opacity: star.opacity,
            }}
            animate={{ scale: [1, 1.2, 1], opacity: [star.opacity, 1, star.opacity] }}
            transition={{ duration: Math.random() * 2 + 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </motion.div>
    </div>
  );
};

const DynamicNebula = ({ mouseX, mouseY }: { mouseX: MotionValue<number>, mouseY: MotionValue<number> }) => {
    // Subtle movement opposite to mouse for depth
    const x1 = useTransform(mouseX, [-1, 1], [30, -30]);
    const y1 = useTransform(mouseY, [-1, 1], [30, -30]);
    const x2 = useTransform(mouseX, [-1, 1], [-20, 20]);
    const y2 = useTransform(mouseY, [-1, 1], [-20, 20]);

    return (
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
            {/* Base Glow */}
            <div className="absolute inset-0 bg-midnight-950/80" />
            
            {/* Top Left Gold Nebula */}
            <motion.div 
                style={{ x: x1, y: y1 }}
                className="absolute -top-[30%] -left-[20%] w-[100vw] h-[100vw] rounded-full bg-gold-900/10 blur-[150px] mix-blend-screen"
                animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.2, 0.3, 0.2],
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />
            
            {/* Bottom Right Contrast Nebula */}
            <motion.div 
                style={{ x: x2, y: y2 }}
                className="absolute top-[20%] -right-[20%] w-[80vw] h-[80vw] rounded-full bg-indigo-900/5 blur-[120px] mix-blend-screen"
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.1, 0.2, 0.1],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2
                }}
            />

            {/* Accent Orbs */}
            <motion.div
                className="absolute top-[40%] left-[20%] w-[200px] h-[200px] bg-gold-500/5 blur-[80px] rounded-full mix-blend-plus-lighter"
                animate={{ x: [-50, 50], y: [-20, 20] }}
                transition={{ duration: 10, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
            />
        </div>
    )
}

export function Web3MediaHero({
  logo = "N.JEY",
  navigation = [],
  title,
  highlightedText,
  subtitle,
  ctaButton,
  className,
  children,
  showHeader = true,
}: Web3MediaHeroProps) {
  // Mouse Motion Setup
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
        const { innerWidth, innerHeight } = window;
        const x = (e.clientX / innerWidth) * 2 - 1;
        const y = (e.clientY / innerHeight) * 2 - 1;
        mouseX.set(x);
        mouseY.set(y);
    };
    
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  // Smooth springs for parallax
  const springConfig = { damping: 25, stiffness: 150 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  return (
    <section
      className={cn(
        "relative w-full min-h-[100dvh] flex flex-col overflow-hidden bg-midnight-950 text-white selection:bg-gold-500 selection:text-black",
        className
      )}
    >
      {/* Dynamic Background Layers */}
      <DynamicNebula mouseX={smoothX} mouseY={smoothY} />
      <ParallaxStarField mouseX={smoothX} mouseY={smoothY} />

      {/* Grid Overlay with slight fade */}
      <div className="absolute inset-0 bg-grid pointer-events-none z-0 opacity-10 mix-blend-overlay" />
      
      {/* Decorative lines */}
      <div className="absolute left-12 top-0 bottom-0 w-px bg-white/5 hidden lg:block z-0"></div>
      <div className="absolute right-12 top-0 bottom-0 w-px bg-white/5 hidden lg:block z-0"></div>
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/5 hidden lg:block z-0"></div>

      {/* Ticker Tape */}
      <TechTicker />

      {/* Header */}
      {showHeader && (
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-30 flex justify-between items-center px-6 py-3 mx-auto mt-8 w-[90%] max-w-6xl rounded-full border border-white/10 bg-midnight-900/40 backdrop-blur-md shadow-2xl shadow-black/50"
        >
          <div className="flex items-center gap-3 pl-2">
             <div className="w-8 h-8 bg-gold-500/10 rounded-full flex items-center justify-center border border-gold-500/30 text-gold-400">
                <Terminal size={14} />
             </div>
             <div className="font-display font-bold text-lg tracking-widest text-white">
               {logo}
             </div>
          </div>

          <nav className="hidden lg:flex gap-1 bg-white/5 p-1 rounded-full border border-white/5">
            {navigation.map((item, index) => (
              <button 
                key={index} 
                onClick={item.onClick} 
                className="group relative px-5 py-2 overflow-hidden rounded-full transition-all hover:bg-white/10"
              >
                <span className="relative z-10 text-[10px] font-bold tracking-[0.2em] text-slate-300 group-hover:text-gold-400 transition-colors uppercase">
                    {item.label}
                </span>
              </button>
            ))}
          </nav>
          
          <div className="flex items-center gap-4 text-[10px] font-bold tracking-[0.2em] pr-2">
            <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-black/40 rounded-full border border-white/5">
                <div className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-gold-500"></span>
                </div>
                <span className="text-slate-400">SYS: ONLINE</span>
            </div>
          </div>
        </motion.header>
      )}

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex flex-col lg:flex-row h-full pt-20 pb-16 lg:py-0">
        
        {/* Left Column: Typography */}
        <div className="flex-1 flex flex-col justify-center px-6 lg:px-24 lg:border-r border-white/5 relative z-20">
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
            >
                {/* Accent Tag */}
                <div className="flex items-center gap-4 mb-6 lg:mb-8">
                    <div className="w-12 h-0.5 bg-gradient-to-r from-gold-500 to-gold-200"></div>
                    <span className="font-mono text-xs text-gold-400 tracking-widest uppercase">
                        V.2.0.4 // GOLD STANDARD
                    </span>
                </div>

                {/* Main Headline */}
                <div className="relative mb-4 lg:mb-6">
                    <div className="font-display font-bold text-5xl md:text-7xl lg:text-8xl xl:text-[6.5rem] leading-[0.9] lg:leading-[0.8] tracking-tight z-10 relative bg-clip-text text-transparent bg-gradient-to-b from-white via-gold-200 to-gold-500 drop-shadow-[0_0_35px_rgba(245,158,11,0.6)]">
                        {title}
                    </div>
                    <div 
                        className="font-display font-bold text-5xl md:text-7xl lg:text-8xl xl:text-[6.5rem] leading-[0.9] lg:leading-[0.8] tracking-tight text-transparent absolute top-0 left-0 z-0 opacity-20 select-none pointer-events-none"
                        style={{ WebkitTextStroke: '2px #F59E0B' }}
                    >
                        {title}
                    </div>
                </div>

                {/* Sub-headline */}
                <h2 className="text-3xl md:text-5xl lg:text-6xl font-display font-bold text-white/90 mb-8 lg:mb-10 tracking-wide">
                   {highlightedText}
                </h2>
                
                {/* Subtitle */}
                <div className="flex items-start gap-6 border-l-2 border-gold-500/50 pl-6 max-w-xl bg-gradient-to-r from-gold-900/10 to-transparent py-6 lg:py-8 backdrop-blur-sm rounded-r-lg">
                    <p className="font-sans text-base md:text-lg lg:text-xl text-slate-200 leading-relaxed font-normal tracking-wide drop-shadow-md">
                        {subtitle}
                    </p>
                </div>

                {/* CTA Button */}
                {ctaButton && (
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={ctaButton.onClick}
                        className="mt-8 lg:mt-12 group relative px-8 py-4 bg-transparent text-gold-400 overflow-hidden border border-gold-500/30 hover:border-gold-400 transition-colors"
                    >
                        <div className="absolute inset-0 bg-gold-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
                        <div className="relative flex items-center gap-4 z-10">
                            <span className="font-display text-sm font-bold tracking-[0.2em] uppercase group-hover:text-black transition-colors">
                                {ctaButton.label}
                            </span>
                            <ArrowRight className="w-4 h-4 group-hover:text-black transition-colors" />
                        </div>
                    </motion.button>
                )}
                
                {children && (
                  <div className="mt-6 text-slate-500 font-mono text-xs">
                    {children}
                  </div>
                )}
            </motion.div>
        </div>

        {/* Right Column: Imagery & HUD */}
        <div className="flex-1 relative flex items-center justify-center overflow-hidden min-h-[400px] lg:h-auto lg:min-h-auto order-first lg:order-last">
            <HUD mouseX={smoothX} mouseY={smoothY} />
            
            {/* Image Container */}
            <motion.div 
                initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                transition={{ duration: 1.2, delay: 0.2 }}
                className="relative z-10 w-full h-full flex items-center justify-center"
            >
                <img 
                    src="/ai_engineer_portrait_1769826375861.png" 
                    alt="AI Engineer" 
                    className="w-full h-[80%] object-contain opacity-90 hover:opacity-100 transition-all duration-700 hover:scale-105"
                    style={{ maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)' }}
                />
            </motion.div>

            {/* Floating Tech Cards */}
            <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 }}
                style={{ x: useTransform(smoothX, [-1, 1], [-10, 10]), y: useTransform(smoothY, [-1, 1], [-10, 10]) }}
                className="absolute right-6 top-1/4 p-4 bg-midnight-950/90 backdrop-blur-md border border-gold-500/20 hidden lg:block z-20"
            >
                <div className="flex items-center gap-3 mb-2">
                  <Activity size={16} className="text-gold-500 animate-pulse" />
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">CPU LOAD</span>
                </div>
                <div className="text-2xl font-display text-white font-bold">12%</div>
                <div className="w-full h-1 bg-white/10 mt-2">
                   <div className="w-[12%] h-full bg-gold-500"></div>
                </div>
            </motion.div>

            <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2 }}
                style={{ x: useTransform(smoothX, [-1, 1], [15, -15]), y: useTransform(smoothY, [-1, 1], [15, -15]) }}
                className="absolute left-6 bottom-1/3 p-4 bg-midnight-950/90 backdrop-blur-md border border-gold-500/20 hidden lg:block z-20"
            >
                <div className="flex items-center gap-3 mb-2">
                  <Cpu size={16} className="text-gold-500" />
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">NEURAL LINK</span>
                </div>
                <div className="text-2xl font-display text-white font-bold">ACTIVE</div>
                <div className="flex gap-1 mt-2">
                   <div className="w-1 h-1 bg-gold-500"></div>
                   <div className="w-1 h-1 bg-gold-500"></div>
                   <div className="w-1 h-1 bg-gold-500 animate-pulse"></div>
                </div>
            </motion.div>
        </div>
      </div>
      
      {/* Bottom Data Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-16 border-t border-white/5 bg-midnight-950/90 backdrop-blur-xl flex items-center px-6 lg:px-12 justify-between z-20">
            <div className="flex gap-8 lg:gap-12">
                 <div className="flex flex-col">
                    <span className="text-[9px] text-slate-600 uppercase tracking-widest font-bold">Latency</span>
                    <span className="text-xs font-mono text-gold-500">24ms</span>
                 </div>
                 <div className="flex flex-col">
                    <span className="text-[9px] text-slate-600 uppercase tracking-widest font-bold">Encryption</span>
                    <span className="text-xs font-mono text-gold-500">AES-256</span>
                 </div>
                 <div className="hidden lg:flex flex-col">
                    <span className="text-[9px] text-slate-600 uppercase tracking-widest font-bold">Server Region</span>
                    <span className="text-xs font-mono text-gold-500">US-EAST-1</span>
                 </div>
            </div>
            
            <div className="flex items-center gap-4">
                <Wifi size={14} className="text-gold-500" />
                <div className="hidden md:flex items-center gap-2">
                  <div className="w-24 h-1 bg-white/10 overflow-hidden relative">
                      <motion.div 
                          animate={{ x: ['-100%', '100%'] }}
                          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                          className="w-1/2 h-full bg-gold-500 absolute"
                      />
                  </div>
                  <span className="text-[9px] text-slate-500 uppercase tracking-widest">PROCESSING</span>
                </div>
            </div>
      </div>

      {/* Crosshairs corners */}
      <Plus className="absolute top-6 left-6 text-gold-500/30 w-4 h-4" />
      <Plus className="absolute top-6 right-6 text-gold-500/30 w-4 h-4" />
      <Plus className="absolute bottom-20 left-6 text-gold-500/30 w-4 h-4" />
      <Plus className="absolute bottom-20 right-6 text-gold-500/30 w-4 h-4" />

    </section>
  );
}
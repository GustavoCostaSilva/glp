import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 flex justify-center lg:justify-between items-center px-8 py-3 w-[95%] max-w-7xl rounded-full border border-white/10 bg-midnight-950/80 backdrop-blur-xl shadow-2xl shadow-black/50 transition-all duration-500 ease-in-out ${visible ? 'translate-y-0 opacity-100' : '-translate-y-[200%] opacity-0'}`}
      >
        <div className="font-display font-bold text-lg tracking-widest text-white">
          GUSTAVO | AI ENGINEER
        </div>

        {/* Desktop Nav (Sticky) */}
        <nav className="hidden lg:flex gap-8 text-[10px] font-bold tracking-[0.2em] text-slate-400">
          <button onClick={() => scrollTo('home')} className="hover:text-gold-500 hover:bg-white/5 px-3 py-1 rounded-full transition-all uppercase">Início</button>
          <button onClick={() => scrollTo('stack')} className="hover:text-gold-500 hover:bg-white/5 px-3 py-1 rounded-full transition-all uppercase">Expertise</button>
          <button onClick={() => scrollTo('projects')} className="hover:text-gold-500 hover:bg-white/5 px-3 py-1 rounded-full transition-all uppercase">Projetos</button>
          <button onClick={() => scrollTo('about')} className="hover:text-gold-500 hover:bg-white/5 px-3 py-1 rounded-full transition-all uppercase">Sobre Mim</button>
        </nav>

        <div className="hidden lg:block">
          <a
            href="https://wa.me/5588921658411"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-black hover:bg-gold-500 transition-colors px-6 py-2 rounded-full font-bold text-[10px] tracking-widest uppercase"
          >
            Falar no WhatsApp
          </a>
        </div>
      </header>
    </>
  );
};

export default Navbar;
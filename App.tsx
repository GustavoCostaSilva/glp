import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stack from './components/Stack';
import Projects from './components/Projects';
import CreativeOutput from './components/CreativeOutput';
import About from './components/About';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import { LimelightNav } from './components/ui/limelight-nav';
import { Home, Layers, FolderGit2, User, Phone } from 'lucide-react';

const App: React.FC = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const navItems = [
    { id: 'home', icon: <Home />, label: 'Início', onClick: () => scrollTo('home') },
    { id: 'stack', icon: <Layers />, label: 'Stack', onClick: () => scrollTo('stack') },
    { id: 'projects', icon: <FolderGit2 />, label: 'Projetos', onClick: () => scrollTo('projects') },
    { id: 'about', icon: <User />, label: 'Sobre', onClick: () => scrollTo('about') },
    { id: 'contact', icon: <Phone />, label: 'Contato', onClick: () => scrollTo('contact') },
  ];

  return (
    <div className="min-h-screen bg-midnight-950 text-slate-200 selection:bg-gold-500 selection:text-midnight-950 overflow-x-hidden font-sans relative z-10 pb-24 lg:pb-0">
      {/* Global Background Decorations */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Deep spotlight top left */}
        <div className="absolute top-[-10%] left-[-10%] w-[800px] h-[800px] bg-gold-900/5 rounded-full blur-[150px]"></div>
        {/* Subtle Gold glow top right */}
        <div className="absolute top-[10%] right-[-5%] w-[500px] h-[500px] bg-gold-500/5 rounded-full blur-[120px]"></div>
        {/* Bottom depth */}
        <div className="absolute bottom-0 left-0 w-full h-[50%] bg-gradient-to-t from-midnight-950 via-midnight-950 to-transparent"></div>
      </div>

      <Navbar />
      
      <main>
        <Hero />
        <Stack />
        <Projects />
        <CreativeOutput />
        <About />
      </main>

      <Footer />
      <ChatBot />

      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-4 left-4 right-4 z-[60] lg:hidden">
         <LimelightNav items={navItems} className="border-gold-500/20 shadow-[0_10px_40px_rgba(0,0,0,0.8)]" />
      </div>
    </div>
  );
};

export default App;
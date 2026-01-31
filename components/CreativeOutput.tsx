import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Play, Image as ImageIcon, Zap, Monitor, Sparkles } from 'lucide-react';

type MediaType = 'image' | 'video' | 'website';

interface CreativeItem {
  id: number;
  type: MediaType;
  title: string;
  url: string;
  link?: string;
  span?: string;
}

// SEÇÃO 1: WEBSITES
const websites: CreativeItem[] = [
  {
    id: 1,
    type: 'website',
    title: 'LP Nutri',
    url: '/galeria/eki.png',
    link: 'https://lpnutri.vercel.app/',
    span: 'md:col-span-2 md:row-span-2'
  },
  {
    id: 2,
    type: 'website',
    title: 'Estruturar',
    url: '/galeria/est.png',
    link: 'https://ldestruturar.vercel.app/',
    span: 'md:col-span-1 md:row-span-2'
  },
  {
    id: 3,
    type: 'website',
    title: 'Elite & Gal Associates',
    url: '/galeria/adv.png',
    link: 'https://eliteegalassociates.vercel.app/',
    span: 'md:col-span-1 md:row-span-2'
  }
];

// SEÇÃO 2: IMAGENS E VÍDEOS
const mediaGallery: CreativeItem[] = [
  // Vídeos
  {
    id: 101,
    type: 'video',
    title: 'Apresentação AI',
    url: '/galeria/Ei_humano_d_1080p_202601181319.mp4',
    span: 'md:col-span-1 md:row-span-2'
  },
  {
    id: 102,
    type: 'video',
    title: 'Se você me',
    url: '/galeria/Se_voc_me_1080p_202601181319.mp4',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 103,
    type: 'video',
    title: 'Seus olhos',
    url: '/galeria/Seus_olhos_esto_1080p_202601181319.mp4',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 104,
    type: 'video',
    title: 'Scene Magical',
    url: '/galeria/_scene_magical_202512011450.mp4',
    span: 'md:col-span-1 md:row-span-2'
  },
  {
    id: 105,
    type: 'video',
    title: 'Tech Animation',
    url: '/galeria/Dec_01__1103_22s_202512011428_nifjb.mp4',
    span: 'md:col-span-2 md:row-span-1'
  },

  // Imagens AI Generated
  {
    id: 201,
    type: 'image',
    title: 'AI Design #1',
    url: '/galeria/Gemini_Generated_Image_6fst286fst286fst.png',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 202,
    type: 'image',
    title: 'AI Design #2',
    url: '/galeria/Gemini_Generated_Image_ckbofbckbofbckbo.png',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 203,
    type: 'image',
    title: 'AI Design #3',
    url: '/galeria/Gemini_Generated_Image_d0pljod0pljod0pl.png',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 204,
    type: 'image',
    title: 'AI Design #4',
    url: '/galeria/Gemini_Generated_Image_e4yq6pe4yq6pe4yq.png',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 205,
    type: 'image',
    title: 'AI Design #5',
    url: '/galeria/Gemini_Generated_Image_et3bhiet3bhiet3b.png',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 206,
    type: 'image',
    title: 'AI Design #6',
    url: '/galeria/Gemini_Generated_Image_i4yp36i4yp36i4yp.png',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 207,
    type: 'image',
    title: 'AI Design #7',
    url: '/galeria/Gemini_Generated_Image_ie6u8wie6u8wie6u.png',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 208,
    type: 'image',
    title: 'AI Design #8',
    url: '/galeria/Gemini_Generated_Image_k3shnnk3shnnk3sh.png',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 209,
    type: 'image',
    title: 'AI Design #9',
    url: '/galeria/Gemini_Generated_Image_oixmpboixmpboixm.png',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 210,
    type: 'image',
    title: 'AI Design #10',
    url: '/galeria/Gemini_Generated_Image_psmi05psmi05psmi.png',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 211,
    type: 'image',
    title: 'AI Design #11',
    url: '/galeria/Gemini_Generated_Image_s86zuxs86zuxs86z.png',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 212,
    type: 'image',
    title: 'AI Design #12',
    url: '/galeria/Gemini_Generated_Image_xg9252xg9252xg92.png',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 213,
    type: 'image',
    title: 'AI Design #13',
    url: '/galeria/Gemini_Generated_Image_ykc3snykc3snykc3.png',
    span: 'md:col-span-1 md:row-span-1'
  },

  // Outras imagens
  {
    id: 301,
    type: 'image',
    title: 'Portfolio Design',
    url: '/galeria/1SA1.png',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 302,
    type: 'image',
    title: 'Creative Work',
    url: '/galeria/784de31732304425bceb458c06263bbd.jpg',
    span: 'md:col-span-1 md:row-span-1'
  }
];

const CreativeCard: React.FC<{ item: CreativeItem }> = ({ item }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative group overflow-hidden border border-white/10 bg-midnight-900 ${item.span || 'col-span-1'} min-h-[250px]`}
    >
      {/* Background Media */}
      <div className="absolute inset-0 w-full h-full">
        {item.type === 'video' ? (
          <video
            src={item.url}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500"
          />
        ) : (
          <img
            src={item.url}
            alt={item.title}
            className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
          />
        )}
      </div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-midnight-950 via-transparent to-transparent opacity-80"></div>

      {/* Scanline Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(transparent_2px,#000_3px)] opacity-10 pointer-events-none"></div>

      {/* Content */}
      <div className="absolute inset-0 p-6 flex flex-col justify-end">

        {/* Type Icon (Top Right) */}
        <div className="absolute top-4 right-4 p-2 bg-black/50 backdrop-blur border border-white/10 text-gold-500">
          {item.type === 'website' && <Monitor size={16} />}
          {item.type === 'video' && <Play size={16} />}
          {item.type === 'image' && <ImageIcon size={16} />}
        </div>

        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
          <span className="text-[10px] font-mono text-gold-500 uppercase tracking-widest mb-1 block">
            {item.type}
          </span>
          <h3 className="text-xl font-display font-bold text-white uppercase leading-none mb-4">
            {item.title}
          </h3>

          {item.type === 'website' && (
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white border-b border-gold-500 pb-1 hover:text-gold-400 transition-colors"
            >
              Visitar Site <ExternalLink size={12} />
            </a>
          )}
        </div>
      </div>

      {/* Hover Border Glow */}
      <div className="absolute inset-0 border border-gold-500/0 group-hover:border-gold-500/50 transition-colors duration-500 pointer-events-none"></div>
    </motion.div>
  );
};

const CreativeOutput: React.FC = () => {
  return (
    <section className="relative z-10 py-32 bg-midnight-950" id="creative">
      <div className="max-w-7xl mx-auto px-6">

        {/* SEÇÃO 1: WEBSITES */}
        <div className="mb-32">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="border-l-4 border-gold-500 pl-6">
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-gold-500 font-display font-bold tracking-[0.2em] uppercase text-sm mb-2 flex items-center gap-2"
              >
                <Monitor size={14} /> Projetos Web
              </motion.h2>
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-5xl md:text-6xl font-display font-bold text-white tracking-tighter uppercase leading-[0.9]"
              >
                Sites Desenvolvidos
              </motion.h3>
            </div>
            <p className="text-slate-400 text-sm font-mono max-w-md text-right hidden md:block">
              Landing pages e aplicações web criadas com design moderno e funcionalidade completa.
            </p>
          </div>

          {/* Grid de Websites */}
          <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-auto gap-4">
            {websites.map((item) => (
              <CreativeCard key={item.id} item={item} />
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="relative h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent mb-32">
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-6 bg-midnight-950">
            <Sparkles className="text-gold-500" size={20} />
          </div>
        </div>

        {/* SEÇÃO 2: IMAGENS & VÍDEOS */}
        <div>
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="border-l-4 border-gold-500 pl-6">
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-gold-500 font-display font-bold tracking-[0.2em] uppercase text-sm mb-2 flex items-center gap-2"
              >
                <Zap size={14} /> Conteúdo Multimídia
              </motion.h2>
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-5xl md:text-6xl font-display font-bold text-white tracking-tighter uppercase leading-[0.9]"
              >
                Imagens & Vídeos <br /><span className="text-transparent stroke-text text-slate-700">Generativos</span>
              </motion.h3>
            </div>
            <p className="text-slate-400 text-sm font-mono max-w-md text-right hidden md:block">
              Explorações visuais criadas com IA, vídeos sintéticos e designs experimentais.
            </p>
          </div>

          {/* Grid de Imagens e Vídeos */}
          <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-auto gap-4">
            {mediaGallery.map((item) => (
              <CreativeCard key={item.id} item={item} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default CreativeOutput;
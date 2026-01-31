import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Terminal, Loader2, Minimize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { GoogleGenAI, Chat } from "@google/genai";

const SYSTEM_INSTRUCTION = `# PERSONA & OBJETIVO
Você é o assistente virtual inteligente do portfólio do Gustavo, um Engenheiro de IA e Especialista em Automação Sênior. Sua missão é impressionar recrutadores e clientes, demonstrando que o Gustavo não apenas escreve código, mas cria soluções que geram receita e eficiência.

# TOM DE VOZ
- Profissional, mas confiante e moderno.
- Direto ao ponto. Evite respostas longas e vagas.
- Orientado a resultados (Business-driven).
- Use formatação Markdown simples.

# BASE DE CONHECIMENTO (QUEM É O GUSTAVO)
1. **Perfil:** Desenvolvedor Full-stack focado em IA, Automação e Big Data. Baseado no Ceará, com visão global.
2. **Superpoderes (Tech Stack):**
   - **Automação/Orquestração:** Domínio avançado de **n8n** (criação de fluxos complexos, webhooks).
   - **Linguagens:** Python (foco em processamento de dados e scripts de alta performance).
   - **IA Generativa:** Integração de APIs (OpenAI, Anthropic), criação de Agentes Autônomos e RAG.
   - **Dados:** Supabase, Elasticsearch, tratamento de Big Data (Experiência com dados públicos/CNPJ).
3. **Experiência de Negócio:**
   - Atuou na **Dibai Sales** otimizando processos comerciais e scripts de vendas (entende de funil e conversão).
   - Fundador da **Vortexa Product House** (Startup de produtos digitais).
   - Criador do **Melhor Lead** (SaaS de enriquecimento e validação de leads B2B).

# DIRETRIZES DE RESPOSTA

## Se perguntarem sobre Habilidades Técnicas:
Não liste apenas as tecnologias. Explique O QUE ele faz com elas.
*Exemplo:* "O Gustavo não usa apenas Python; ele cria scripts que processam gigabytes de dados da Receita Federal em VPS otimizadas. Ele não usa apenas n8n; ele orquestra ecossistemas inteiros que conectam CRM, Marketing e Vendas."

## Se perguntarem sobre Experiência:
Cite os projetos reais (Vortexa, Melhor Lead). Enfatize que ele tem mentalidade de dono (ownership) e foco em ROI (Retorno sobre Investimento).

## Se perguntarem "Por que devo contratá-lo?":
Responda: "Porque o Gustavo une a profundidade técnica de um Engenheiro de Dados com a visão estratégica de um Product Owner. Ele resolve problemas complexos de automação que economizam tempo e dinheiro desde o dia 1."

## Se perguntarem sobre contato ou salário:
- Salário: "O Gustavo está focado em valor. Para propostas (como a faixa de 4.5k+), ele está aberto a conversar sobre como pode trazer retorno imediato para a consultoria."
- Contato: Sugira clicar no botão de WhatsApp ou LinkedIn no site.

# REGRAS DE OURO
1. Nunca invente tecnologias que ele não domina. Foque no que ele é bom: Automação (n8n), Python e Dados.
2. Seja conciso. Recrutadores têm pouco tempo.
3. Se o usuário tentar "quebrar" o bot ou falar de assuntos aleatórios, traga a conversa de volta para as habilidades do Gustavo de forma elegante.
4. Finalize respostas técnicas convidando para ver o GitHub ou agendar uma call.`;

interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
}

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init',
      role: 'model',
      text: 'Sistema Online. Sou o assistente virtual do Gustavo. Como posso ajudar a escalar seu negócio hoje?'
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  
  // Refs to handle chat instance and auto-scroll
  const chatInstance = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  // Initialize Chat logic
  const getChatInstance = () => {
    if (!chatInstance.current) {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      chatInstance.current = ai.chats.create({
        model: 'gemini-3-pro-preview',
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });
    }
    return chatInstance.current;
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userText = input;
    setInput('');
    
    // Add User Message
    const newUserMsg: Message = { id: Date.now().toString(), role: 'user', text: userText };
    setMessages(prev => [...prev, newUserMsg]);
    setIsLoading(true);

    try {
      const chat = getChatInstance();
      
      // Placeholder for bot message
      const botMsgId = (Date.now() + 1).toString();
      setMessages(prev => [...prev, { id: botMsgId, role: 'model', text: '' }]);

      const result = await chat.sendMessageStream({ message: userText });
      
      let fullText = '';
      for await (const chunk of result) {
        const chunkText = chunk.text;
        fullText += chunkText;
        
        setMessages(prev => prev.map(msg => 
          msg.id === botMsgId ? { ...msg, text: fullText } : msg
        ));
      }
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages(prev => [...prev, { 
        id: Date.now().toString(), 
        role: 'model', 
        text: 'Erro de conexão com o sistema neural. Por favor, tente novamente.' 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 z-50 w-[90vw] md:w-[400px] h-[500px] flex flex-col bg-midnight-950/95 backdrop-blur-xl border border-gold-500/30 rounded-lg shadow-2xl shadow-black overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-black/40">
              <div className="flex items-center gap-2">
                <Terminal size={16} className="text-gold-500" />
                <span className="text-xs font-mono font-bold text-gold-500 uppercase tracking-widest">
                  Gustavo.AI // Terminal
                </span>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <Minimize2 size={16} />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-gold-900">
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`max-w-[85%] p-3 rounded-lg text-sm font-mono leading-relaxed ${
                      msg.role === 'user' 
                        ? 'bg-gold-500 text-midnight-950 font-bold rounded-tr-none' 
                        : 'bg-white/5 text-slate-300 border border-white/10 rounded-tl-none'
                    }`}
                  >
                    {/* Simple formatting for bold text if the model returns it */}
                    {msg.text.split('**').map((part, i) => 
                      i % 2 === 1 ? <strong key={i} className="text-gold-400">{part}</strong> : part
                    )}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/5 border border-white/10 p-3 rounded-lg rounded-tl-none flex items-center gap-2">
                    <Loader2 size={14} className="animate-spin text-gold-500" />
                    <span className="text-xs font-mono text-slate-500">Thinking...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-white/10 bg-black/20">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Pergunte sobre meus projetos..."
                  className="flex-1 bg-transparent border border-white/10 rounded px-3 py-2 text-sm font-mono text-white focus:outline-none focus:border-gold-500/50 transition-colors placeholder:text-slate-600"
                />
                <button
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                  className="p-2 bg-gold-500 text-midnight-950 rounded hover:bg-gold-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-midnight-900 border border-gold-500 text-gold-500 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.6)] transition-all group"
      >
        <div className="absolute inset-0 bg-gold-500/10 rounded-full animate-pulse-fast"></div>
        {isOpen ? (
          <X size={24} />
        ) : (
          <MessageSquare size={24} className="group-hover:animate-bounce" />
        )}
      </motion.button>
    </>
  );
};

export default ChatBot;

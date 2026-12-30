import React, { useState, useRef, useEffect } from 'react';
import { Send, CornerDownLeft, Sparkles, HelpCircle } from 'lucide-react';
import { Language, WindowId } from '../types/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { soundFx } from '../utils/soundEffects';
import { RetroIcon } from './RetroIcon';

interface ClippyAIProps {
  currentLang: Language;
  isOpen: boolean;
  onClose: () => void;
  onOpenWindow: (id: WindowId) => void;
}

interface Message {
  sender: 'clippy' | 'user';
  text: string;
  action?: { label: string; windowId: WindowId };
}

export const ClippyAI: React.FC<ClippyAIProps> = ({ 
  currentLang, 
  isOpen, 
  onClose, 
  onOpenWindow 
}) => {
  const t = TRANSLATIONS[currentLang];

  const getInitialMessage = (lang: Language): string => {
    switch (lang) {
      case 'id':
        return `Halo! Saya Clippy, asisten cerdas Windows 98. Ada yang bisa saya bantu terkait resume 1-halaman, proyek unggulan, atau informasi kontak Mirza Maulana?`;
      case 'es':
        return `¡Hola! Soy Clippy, tu asistente de Windows 98. ¿En qué puedo ayudarte respecto al currículum, proyectos destacados o contacto de Mirza Maulana?`;
      case 'ja':
        return `こんにちは！Windows 98アシスタントのClippyです。Mirza Maulanaの1ページ履歴書、プロジェクト一覧、スキルについて質問はありますか？`;
      case 'en':
      default:
        return `Hi! I'm Clippy, your Windows 98 assistant. How can I help you explore Mirza Maulana's 1-page resume, skills, or featured projects?`;
    }
  };

  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'clippy',
      text: getInitialMessage(currentLang),
      action: { label: `⚡ ${t.ui.recruiterFastPass}`, windowId: 'fast-cv' }
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  if (!isOpen) return null;

  const handleSend = (textToSend?: string) => {
    const query = (textToSend || inputText).trim();
    if (!query) return;

    soundFx.playClick();
    const userMsg: Message = { sender: 'user', text: query };
    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      soundFx.playEasterEgg();
      setIsTyping(false);

      const lower = query.toLowerCase();
      let matched = t.clippyKnowledge.find(k => k.keywords.some(kw => lower.includes(kw)));

      let botReply = matched
        ? matched.response
        : currentLang === 'id'
        ? `Saya dapat membantu Anda membuka Resume 1-Halaman, Proyek Unggulan, atau Formulir Kontak Mirza Maulana.`
        : currentLang === 'es'
        ? `Puedo ayudarte a abrir el Currículum de 1 página, los Proyectos destacados o el formulario de contacto de Mirza.`
        : currentLang === 'ja'
        ? `履歴書（1ページサマリー）、プロジェクト一覧、または連絡先をご案内できます。`
        : `I can help you open Mirza's 1-Page Fast CV, Project Catalog, or Contact form.`;

      let action: { label: string; windowId: WindowId } | undefined = undefined;

      if (lower.includes('cv') || lower.includes('resume') || lower.includes('gaji') || lower.includes('hire') || lower.includes('salario') || lower.includes('経歴')) {
        action = { label: `⚡ ${t.ui.recruiterFastPass}`, windowId: 'fast-cv' };
      } else if (lower.includes('project') || lower.includes('proyek') || lower.includes('proyecto') || lower.includes('work') || lower.includes('開発')) {
        action = { label: `📁 ${t.desktopShortcuts.find(s => s.id === 'projects')?.title || 'Projects'}`, windowId: 'projects' };
      } else if (lower.includes('skill') || lower.includes('tech') || lower.includes('keahlian') || lower.includes('habilidades') || lower.includes('技術')) {
        action = { label: `⚙️ ${t.desktopShortcuts.find(s => s.id === 'skills')?.title || 'Device Manager'}`, windowId: 'skills' };
      } else if (lower.includes('contact') || lower.includes('email') || lower.includes('hubungi') || lower.includes('contacto') || lower.includes('連絡')) {
        action = { label: `✉️ ${t.desktopShortcuts.find(s => s.id === 'contact')?.title || 'Mail Composer'}`, windowId: 'contact' };
      } else if (lower.includes('terminal') || lower.includes('dos') || lower.includes('cmd')) {
        action = { label: `💻 MS-DOS Prompt`, windowId: 'terminal' };
      }

      setMessages(prev => [...prev, { sender: 'clippy', text: botReply, action }]);
    }, 450);
  };

  const getQuickPrompts = () => {
    switch (currentLang) {
      case 'id':
        return [
          { label: "⚡ Resume Cepat", query: "Bisa lihat resume cepat Mirza Maulana?" },
          { label: "💼 Proyek Utama", query: "Apa saja proyek unggulan Mirza?" },
          { label: "🛠️ Keahlian Teknis", query: "Apa keahlian teknis Mirza Maulana?" },
          { label: "✉️ Hubungi Mirza", query: "Bagaimana cara menghubungi Mirza?" },
        ];
      case 'es':
        return [
          { label: "⚡ Currículum 1-Pág", query: "¿Puedo ver el resumen rápido de Mirza?" },
          { label: "💼 Proyectos", query: "¿Cuáles son los proyectos destacados de Mirza?" },
          { label: "🛠️ Habilidades", query: "¿Cuáles son las habilidades técnicas de Mirza?" },
          { label: "✉️ Contactar", query: "¿Cómo contactar a Mirza Maulana?" },
        ];
      case 'ja':
        return [
          { label: "⚡ 履歴書 1ページ", query: "Mirza Maulanaのレジュメを見せてください" },
          { label: "💼 主なプロジェクト", query: "主なプロジェクトは何ですか？" },
          { label: "🛠️ 保有技術", query: "技術スタックについて教えてください" },
          { label: "✉️ 連絡先", query: "Mirzaへの連絡方法を教えてください" },
        ];
      case 'en':
      default:
        return [
          { label: "⚡ Fast 1-Page CV", query: "Can I see Mirza's quick resume?" },
          { label: "💼 Key Projects", query: "Show me Mirza's featured projects" },
          { label: "🛠️ Tech Skills", query: "What are Mirza's technical skills?" },
          { label: "✉️ Contact Mirza", query: "How do I reach out to Mirza?" },
        ];
    }
  };

  return (
    <div className="fixed bottom-12 right-3 z-[9995] w-80 sm:w-96 window shadow-2xl bg-[#c0c0c0] flex flex-col max-h-[520px] border-2 border-t-white border-l-white border-r-black border-b-black text-xs select-none animate-in fade-in slide-in-from-bottom-5 duration-150">
      {/* Title Bar */}
      <div className="title-bar flex items-center justify-between select-none">
        <div className="title-bar-text flex items-center gap-1.5 font-bold">
          <RetroIcon name="clippy" size={16} />
          <span>{t.ui.clippyTitle}</span>
        </div>
        <div className="title-bar-controls">
          <button aria-label="Close" onClick={() => { soundFx.playClick(); onClose(); }} />
        </div>
      </div>

      {/* Clippy Avatar & Interactive Header */}
      <div className="p-2.5 bg-[#d4d0c8] border-b border-[#808080] flex items-center gap-3">
        {/* Authentic Animated Clippy SVG */}
        <div className="p-1.5 bg-yellow-50 border border-yellow-400 rounded-sm shrink-0 shadow-inner flex items-center justify-center">
          <RetroIcon name="clippy" size={38} animate={isTyping} />
        </div>

        <div className="space-y-0.5 flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-xs text-black flex items-center gap-1">
              <span>Microsoft Office Assistant</span>
            </h4>
            <span className="text-[9px] bg-green-100 text-green-800 font-bold px-1.5 py-0.2 border border-green-300 font-mono">
              ONLINE
            </span>
          </div>
          <p className="text-[11px] text-gray-700 leading-tight truncate">
            {currentLang === 'id' ? 'Asisten interaktif resume & navigasi' : currentLang === 'es' ? 'Asistente de navegación de portafolio' : currentLang === 'ja' ? 'ポートフォリオ案内アシスタント' : 'Interactive portfolio assistant'}
          </p>
        </div>
      </div>

      {/* Messages History Stream */}
      <div className="flex-1 p-2.5 bg-white overflow-y-auto space-y-2.5 min-h-[170px] max-h-[240px] text-xs font-sans border-t border-b border-gray-400">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[88%] p-2 rounded leading-relaxed select-text ${
                msg.sender === 'user'
                  ? 'bg-[#000080] text-white font-medium shadow-sm'
                  : 'bg-[#FFFFE1] text-black border border-[#D0C070] shadow-sm'
              }`}
            >
              {msg.text}
            </div>

            {/* Quick Action Button if provided */}
            {msg.action && (
              <button
                onClick={() => {
                  soundFx.playWindowOpen();
                  if (msg.action) onOpenWindow(msg.action.windowId);
                }}
                className="mt-1 px-2.5 py-1 bg-[#d4d0c8] hover:bg-gray-200 text-black font-bold text-[11px] border-2 border-t-white border-l-white border-r-black border-b-black active:border-t-black active:border-l-black active:border-r-white active:border-b-white flex items-center gap-1"
              >
                <span>{msg.action.label}</span>
                <CornerDownLeft className="w-3 h-3 text-blue-900" />
              </button>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-[11px] text-gray-600 font-mono bg-yellow-50 p-1 border border-yellow-200 w-fit">
            <RetroIcon name="clippy" size={16} animate={true} />
            <span>Clippy sedang berpikir...</span>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Quick Prompts Row */}
      <div className="px-2 py-1.5 bg-[#d4d0c8] border-t border-gray-300 flex items-center gap-1 overflow-x-auto">
        {getQuickPrompts().map((qp, i) => (
          <button
            key={i}
            onClick={() => handleSend(qp.query)}
            className="px-2 py-0.5 bg-white hover:bg-yellow-100 text-black border border-gray-400 text-[10px] font-semibold shrink-0 whitespace-nowrap active:scale-95 shadow-sm"
          >
            {qp.label}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="p-1.5 bg-[#c0c0c0] border-t border-[#808080] flex items-center gap-1"
      >
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={currentLang === 'id' ? "Ketik pertanyaan..." : currentLang === 'es' ? "Escribe tu pregunta..." : currentLang === 'ja' ? "質問を入力..." : "Type your question..."}
          className="flex-1 px-2 py-1 bg-white border-t border-l border-[#808080] border-r border-b border-white text-xs outline-none text-black"
        />
        <button
          type="submit"
          className="px-3 py-1 bg-[#c0c0c0] hover:bg-gray-200 border-2 border-t-white border-l-white border-r-black border-b-black font-bold text-xs active:border-t-black active:border-l-black active:border-r-white active:border-b-white text-black flex items-center gap-1"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
};

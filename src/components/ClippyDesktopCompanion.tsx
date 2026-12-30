import React, { useState, useEffect } from 'react';
import { X, MessageSquare, Sparkles } from 'lucide-react';
import { RetroIcon } from './RetroIcon';
import { Language } from '../types/portfolio';
import { soundFx } from '../utils/soundEffects';

interface ClippyDesktopCompanionProps {
  currentLang: Language;
  onToggleClippy: () => void;
  isChatOpen: boolean;
}

export const ClippyDesktopCompanion: React.FC<ClippyDesktopCompanionProps> = ({
  currentLang,
  onToggleClippy,
  isChatOpen,
}) => {
  const [visible, setVisible] = useState(true);
  const [bubbleTextIndex, setBubbleTextIndex] = useState(0);
  const [isWiggling, setIsWiggling] = useState(false);

  const bubblePhrases: Record<Language, string[]> = {
    id: [
      "Ada yang bisa saya bantu? Klik saya!",
      "Ingin lihat Fast CV 1-Halaman Mirza?",
      "Coba buka MS-DOS Prompt atau Proyek!",
    ],
    en: [
      "Need help exploring Mirza's CV? Click me!",
      "Check out Mirza's 1-Page Fast CV!",
      "Try MS-DOS Prompt or Device Manager!",
    ],
    es: [
      "¿Necesitas ayuda con el currículum? ¡Haz clic!",
      "¡Mira el Fast CV de 1 página de Mirza!",
      "¡Explora los proyectos destacados!",
    ],
    ja: [
      "ご質問はありますか？クリックしてください！",
      "1ページのレジュメをチェック！",
      "MS-DOSプロンプトも使えます！",
    ],
  };

  const currentPhrase = bubblePhrases[currentLang][bubbleTextIndex % bubblePhrases[currentLang].length];

  // Rotate helpful speech phrases every 8 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setBubbleTextIndex(prev => prev + 1);
      setIsWiggling(true);
      setTimeout(() => setIsWiggling(false), 1000);
    }, 9000);
    return () => clearInterval(timer);
  }, []);

  if (!visible || isChatOpen) return null;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundFx.playStartup();
    onToggleClippy();
  };

  const handleDismiss = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundFx.playClick();
    setVisible(false);
  };

  return (
    <div 
      className="fixed bottom-12 right-4 z-[9980] flex flex-col items-end gap-1 select-none pointer-events-auto"
      style={{ filter: 'drop-shadow(2px 4px 6px rgba(0,0,0,0.4))' }}
    >
      {/* Retro 90s Comic Speech Bubble */}
      <div 
        onClick={handleClick}
        className="relative bg-[#FFFFE1] border-2 border-black rounded-lg p-2.5 max-w-[210px] text-xs font-sans text-black shadow-md cursor-pointer hover:bg-yellow-100 transition-all active:scale-95 group"
      >
        {/* Dismiss 'x' button */}
        <button
          onClick={handleDismiss}
          className="absolute -top-2 -left-2 w-4 h-4 bg-red-600 hover:bg-red-700 text-white rounded-full flex items-center justify-center text-[10px] font-bold border border-black shadow"
          title="Tutup asisten"
        >
          <X className="w-2.5 h-2.5" />
        </button>

        <div className="flex items-start gap-1.5">
          <MessageSquare className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
          <p className="text-[11px] leading-tight font-medium text-gray-900">
            {currentPhrase}
          </p>
        </div>

        {/* Comic Speech Pointer Tail */}
        <div className="absolute -bottom-2 right-6 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-black"></div>
        <div className="absolute -bottom-[6px] right-[25px] w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[7px] border-t-[#FFFFE1]"></div>
      </div>

      {/* Floating Animated Clippy Icon */}
      <div
        onClick={handleClick}
        className={`cursor-pointer p-1.5 rounded-full hover:scale-110 active:scale-90 transition-transform ${
          isWiggling ? 'animate-bounce' : ''
        }`}
        title="Microsoft Office Assistant 98 - Klik untuk membuka chat"
      >
        <RetroIcon name="clippy" size={54} animate={isWiggling} />
      </div>
    </div>
  );
};

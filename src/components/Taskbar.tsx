import React, { useState, useEffect } from 'react';
import { 
  WindowId, 
  WindowState,
  Language
} from '../types/portfolio';
import { 
  Power, 
  Volume2, 
  VolumeX, 
  Wifi, 
  Monitor,
  Github,
  Linkedin,
  Languages,
  Check
} from 'lucide-react';
import { soundFx } from '../utils/soundEffects';
import { TRANSLATIONS } from '../data/translations';
import { RetroIcon } from './RetroIcon';

interface TaskbarProps {
  currentLang: Language;
  onSetLanguage: (lang: Language) => void;
  windows: WindowState[];
  activeWindowId: WindowId | null;
  onOpenWindow: (id: WindowId) => void;
  onToggleWindow: (id: WindowId) => void;
  onOpenShutdown: () => void;
  onToggleClippy: () => void;
  crtEnabled: boolean;
  onToggleCrt: () => void;
}

export const Taskbar: React.FC<TaskbarProps> = ({
  currentLang,
  onSetLanguage,
  windows,
  activeWindowId,
  onOpenWindow,
  onToggleWindow,
  onOpenShutdown,
  onToggleClippy,
  crtEnabled,
  onToggleCrt,
}) => {
  const [startOpen, setStartOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  const [soundEnabled, setSoundEnabled] = useState(true);

  const t = TRANSLATIONS[currentLang];

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const toggleStart = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundFx.playClick();
    setStartOpen(!startOpen);
    setLangMenuOpen(false);
  };

  const handleStartItemClick = (id: WindowId) => {
    soundFx.playWindowOpen();
    onOpenWindow(id);
    setStartOpen(false);
  };

  const toggleAudio = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundFx.playClick();
    const next = !soundEnabled;
    soundFx.enabled = next;
    setSoundEnabled(next);
  };

  const toggleLangMenu = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundFx.playClick();
    setLangMenuOpen(!langMenuOpen);
    setStartOpen(false);
  };

  return (
    <>
      {/* Start Menu Overlay */}
      {startOpen && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="fixed bottom-[36px] left-0 z-[9999] w-64 md:w-72 bg-[#c0c0c0] border-2 border-t-white border-l-white border-r-black border-b-black shadow-2xl flex text-xs select-none"
        >
          {/* Left Vertical Brand Banner */}
          <div className="w-8 bg-gradient-to-t from-[#000080] via-[#1084d0] to-[#000080] flex flex-col justify-end p-1 text-white font-bold tracking-widest select-none">
            <span
              style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
              className="text-sm tracking-wider font-sans text-white whitespace-nowrap mb-2 font-black"
            >
              Windows<span className="font-normal text-gray-200">98</span>
            </span>
          </div>

          {/* Right Menu List */}
          <div className="flex-1 p-1 bg-[#c0c0c0] flex flex-col justify-between">
            <div className="space-y-0.5">
              {/* Fast CV with bold badge */}
              <button
                onClick={() => handleStartItemClick('fast-cv')}
                className="w-full text-left px-2 py-1.5 hover:bg-[#000080] hover:text-white text-black font-bold flex items-center justify-between group"
              >
                <div className="flex items-center gap-2">
                  <RetroIcon name="fast-cv" size={20} />
                  <span>{t.desktopShortcuts.find(s => s.id === 'fast-cv')?.title || 'Fast CV'}</span>
                </div>
                <span className="px-1 text-[9px] bg-yellow-200 text-black border border-black group-hover:bg-white">
                  1-PAGE
                </span>
              </button>

              <button
                onClick={() => handleStartItemClick('projects')}
                className="w-full text-left px-2 py-1.5 hover:bg-[#000080] hover:text-white text-black flex items-center gap-2"
              >
                <RetroIcon name="projects" size={20} />
                <span>{t.desktopShortcuts.find(s => s.id === 'projects')?.title || 'Projects'}</span>
              </button>

              <button
                onClick={() => handleStartItemClick('skills')}
                className="w-full text-left px-2 py-1.5 hover:bg-[#000080] hover:text-white text-black flex items-center gap-2"
              >
                <RetroIcon name="skills" size={20} />
                <span>{t.desktopShortcuts.find(s => s.id === 'skills')?.title || 'Device Manager'}</span>
              </button>

              <button
                onClick={() => handleStartItemClick('terminal')}
                className="w-full text-left px-2 py-1.5 hover:bg-[#000080] hover:text-white text-black flex items-center gap-2"
              >
                <RetroIcon name="terminal" size={20} />
                <span>{t.desktopShortcuts.find(s => s.id === 'terminal')?.title || 'MS-DOS Prompt'}</span>
              </button>

              <button
                onClick={() => handleStartItemClick('about')}
                className="w-full text-left px-2 py-1.5 hover:bg-[#000080] hover:text-white text-black flex items-center gap-2"
              >
                <RetroIcon name="about" size={20} />
                <span>{t.desktopShortcuts.find(s => s.id === 'about')?.title || 'Tentang Mirza'}</span>
              </button>

              <button
                onClick={() => handleStartItemClick('contact')}
                className="w-full text-left px-2 py-1.5 hover:bg-[#000080] hover:text-white text-black flex items-center gap-2"
              >
                <RetroIcon name="contact" size={20} />
                <span>{t.desktopShortcuts.find(s => s.id === 'contact')?.title || 'Kontak Mirza'}</span>
              </button>

              <button
                onClick={() => handleStartItemClick('media-player')}
                className="w-full text-left px-2 py-1.5 hover:bg-[#000080] hover:text-white text-black flex items-center gap-2"
              >
                <RetroIcon name="media-player" size={20} />
                <span>{t.desktopShortcuts.find(s => s.id === 'media-player')?.title || 'Media Player'}</span>
              </button>

              <div className="border-t border-[#808080] border-b border-white my-1"></div>

              {/* Social Channels */}
              <a
                href={t.personal.github}
                target="_blank"
                rel="noreferrer"
                className="w-full text-left px-2 py-1 hover:bg-[#000080] hover:text-white text-black flex items-center gap-2"
              >
                <Github className="w-4 h-4 text-gray-800" />
                <span>GitHub (Source Repos)</span>
              </a>

              <a
                href={t.personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-full text-left px-2 py-1 hover:bg-[#000080] hover:text-white text-black flex items-center gap-2"
              >
                <Linkedin className="w-4 h-4 text-blue-700" />
                <span>LinkedIn Profile</span>
              </a>
            </div>

            {/* Bottom Shut Down */}
            <div className="pt-2 border-t border-[#808080]">
              <button
                onClick={() => {
                  setStartOpen(false);
                  onOpenShutdown();
                }}
                className="w-full text-left px-2 py-1.5 hover:bg-[#000080] hover:text-white text-black font-bold flex items-center gap-2"
              >
                <Power className="w-4 h-4 text-red-600" />
                <span>{t.ui.shutDown}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Language Selection Popup Menu */}
      {langMenuOpen && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="fixed bottom-[36px] right-2 z-[9999] w-56 bg-[#c0c0c0] border-2 border-t-white border-l-white border-r-black border-b-black shadow-2xl p-1 text-xs select-none"
        >
          <div className="px-2 py-1 font-bold text-gray-800 border-b border-[#808080] mb-1 flex items-center justify-between">
            <span>{t.ui.switchLanguage}</span>
            <Languages className="w-3.5 h-3.5 text-blue-800" />
          </div>
          <div className="space-y-0.5">
            {(['id', 'en', 'es', 'ja'] as Language[]).map((lang) => {
              const info = TRANSLATIONS[lang];
              const isSelected = currentLang === lang;
              return (
                <button
                  key={lang}
                  onClick={() => {
                    soundFx.playClick();
                    onSetLanguage(lang);
                    setLangMenuOpen(false);
                  }}
                  className={`w-full text-left px-2.5 py-1.5 flex items-center justify-between hover:bg-[#000080] hover:text-white ${
                    isSelected ? 'bg-[#000080] text-white font-bold' : 'text-black'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-base">{info.flag}</span>
                    <span>{info.languageName}</span>
                  </span>
                  {isSelected && <Check className="w-3.5 h-3.5" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Taskbar Main Bottom Strip */}
      <div 
        onClick={() => {
          if (startOpen) setStartOpen(false);
          if (langMenuOpen) setLangMenuOpen(false);
        }}
        className="fixed bottom-0 left-0 right-0 h-[36px] bg-[#c0c0c0] border-t-2 border-white flex items-center justify-between px-1 z-[9990] select-none text-xs"
      >
        {/* Left Side: Start Button + Open Windows */}
        <div className="flex items-center gap-1.5 flex-1 min-w-0 overflow-x-auto py-0.5">
          {/* Start Button */}
          <button
            onClick={toggleStart}
            className={`flex items-center gap-1.5 px-2 py-1 font-bold text-xs border-2 shadow-sm shrink-0 active:border-t-black active:border-l-black active:border-r-white active:border-b-white ${
              startOpen
                ? 'border-t-black border-l-black border-r-white border-b-white bg-gray-300'
                : 'border-t-white border-l-white border-r-black border-b-black bg-[#c0c0c0]'
            }`}
          >
            {/* Retro Wavy Windows Flag */}
            <RetroIcon name="win98-flag" size={16} />
            <span className="font-bold text-black tracking-tight">{t.ui.start}</span>
          </button>

          {/* Running Windows Task Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto">
            {windows.filter(w => w.isOpen).map((win) => {
              const isActive = activeWindowId === win.id && !win.isMinimized;
              return (
                <button
                  key={win.id}
                  onClick={() => {
                    soundFx.playClick();
                    onToggleWindow(win.id);
                  }}
                  className={`flex items-center gap-1.5 px-2 py-1 text-xs max-w-[150px] truncate border-2 shrink-0 ${
                    isActive
                      ? 'border-t-black border-l-black border-r-white border-b-white bg-[#dedede] font-bold text-black shadow-inner'
                      : 'border-t-white border-l-white border-r-black border-b-black bg-[#c0c0c0] text-black hover:bg-gray-100'
                  }`}
                >
                  <RetroIcon name={win.id} size={14} />
                  <span className="truncate">{win.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: System Tray */}
        <div className="flex items-center gap-1.5 px-2 py-0.5 bg-[#c0c0c0] border-t border-l border-[#808080] border-r border-b border-white shrink-0">
          {/* Interactive Multilingual Switcher Button */}
          <button
            onClick={toggleLangMenu}
            className={`px-1.5 py-0.5 text-[11px] font-bold font-mono flex items-center gap-1 border border-transparent hover:border-gray-500 rounded-none ${
              langMenuOpen ? 'bg-[#000080] text-white' : 'bg-transparent text-black'
            }`}
            title={t.ui.switchLanguage}
          >
            <span>{t.flag}</span>
            <span>{currentLang.toUpperCase()}</span>
          </button>

          {/* Clippy Assistant Summoner with Crisp Authentic Icon & Yellow Badge */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              soundFx.playEasterEgg();
              onToggleClippy();
            }}
            className="p-0.5 hover:bg-yellow-200 border border-transparent hover:border-yellow-600 rounded flex items-center justify-center transition-all group"
            title="Asisten Portofolio Windows 98 (Clippy) - Klik untuk bantuan"
          >
            <RetroIcon name="clippy" size={18} animate={false} className="group-hover:scale-110" />
          </button>

          {/* CRT Scanline Toggle */}
          <button
            onClick={onToggleCrt}
            className={`p-1 ${crtEnabled ? 'bg-[#000080] text-white' : 'hover:bg-gray-200 text-gray-800'}`}
            title={t.ui.crtFilter}
          >
            <Monitor className="w-3.5 h-3.5" />
          </button>

          {/* Audio Synthesizer Toggle */}
          <button
            onClick={toggleAudio}
            className="p-1 hover:bg-gray-200 text-gray-800"
            title={soundEnabled ? t.ui.soundEnabled : t.ui.soundDisabled}
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5 text-red-600" />}
          </button>

          {/* 56k Dial-up status */}
          <div className="flex items-center text-green-700 px-0.5" title="TCP/IP Connected (56.6 kbps)">
            <Wifi className="w-3.5 h-3.5" />
          </div>

          {/* Digital Clock */}
          <span className="font-mono text-xs font-semibold text-black pl-1 border-l border-gray-400">
            {currentTime}
          </span>
        </div>
      </div>
    </>
  );
};

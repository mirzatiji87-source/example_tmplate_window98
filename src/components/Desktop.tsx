import React, { useState } from 'react';
import { 
  Zap, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  Power,
  Info,
  Sparkles
} from 'lucide-react';
import { WindowId, Language } from '../types/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { soundFx } from '../utils/soundEffects';
import { RetroIcon } from './RetroIcon';
import { LogoModal } from './LogoModal';

interface DesktopProps {
  currentLang: Language;
  onSetLanguage: (lang: Language) => void;
  onOpenWindow: (id: WindowId) => void;
  onOpenShutdown: () => void;
}

export const Desktop: React.FC<DesktopProps> = ({ 
  currentLang, 
  onSetLanguage, 
  onOpenWindow, 
  onOpenShutdown 
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; show: boolean }>({ x: 0, y: 0, show: false });
  const [logoModalOpen, setLogoModalOpen] = useState(false);

  const t = TRANSLATIONS[currentLang];

  const handleIconClick = (e: React.MouseEvent, id: WindowId | string) => {
    e.stopPropagation();
    soundFx.playClick();
    setSelectedId(id);

    // Windows 98-style desktop shortcuts open with a single click.
    if (id === 'logo-gallery') {
      soundFx.playEasterEgg();
      setLogoModalOpen(true);
    } else {
      soundFx.playWindowOpen();
      onOpenWindow(id as WindowId);
    }
  };

  const handleIconDoubleClick = (e: React.MouseEvent, id: WindowId | string) => {
    e.stopPropagation();
    if (id === 'logo-gallery') {
      soundFx.playEasterEgg();
      setLogoModalOpen(true);
    } else {
      soundFx.playWindowOpen();
      onOpenWindow(id as WindowId);
    }
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    soundFx.playClick();
    setContextMenu({
      x: Math.min(e.clientX, window.innerWidth - 220),
      y: Math.min(e.clientY, window.innerHeight - 260),
      show: true
    });
  };

  const handleDesktopClick = () => {
    setSelectedId(null);
    if (contextMenu.show) {
      setContextMenu({ ...contextMenu, show: false });
    }
  };

  return (
    <div
      onClick={handleDesktopClick}
      onContextMenu={handleContextMenu}
      className="absolute inset-0 pb-[36px] win98-desktop overflow-hidden select-none"
    >
      {/* Top-Right Windows 98 Interactive Logo & Watermark */}
      <div 
        onClick={() => {
          soundFx.playEasterEgg();
          setLogoModalOpen(true);
        }}
        className="absolute top-3 right-4 cursor-pointer text-right group select-none hidden sm:flex items-center gap-3 p-2 rounded hover:bg-black/20 transition-colors"
        title="Klik untuk membuka Galeri Logo & Identitas Sistem"
      >
        <div className="text-right">
          <div className="text-base md:text-lg font-bold tracking-wider text-white font-sans win98-shadow-text group-hover:text-yellow-300 transition-colors flex items-center justify-end gap-1.5">
            <span>Microsoft Windows 98</span>
            <span className="text-[9px] bg-[#000080] text-yellow-300 px-1 py-0.2 border border-yellow-400 font-mono">
              PRO
            </span>
          </div>
          <div className="text-xs font-sans text-teal-100 win98-shadow-text">
            {t.personal.name} • <span className="text-yellow-200">{t.personal.title}</span>
          </div>
        </div>
        <div className="p-1 bg-black/20 rounded border border-white/20 group-hover:scale-105 transition-transform">
          <RetroIcon name="win98-flag" size={32} />
        </div>
      </div>

      {/* Desktop Icons Grid */}
      <div className="p-3 grid grid-flow-col grid-rows-6 gap-y-3.5 gap-x-4 max-h-full w-fit">
        {/* Standard Shortcuts */}
        {t.desktopShortcuts.map((shortcut) => {
          const isSelected = selectedId === shortcut.id;
          const isFastCV = shortcut.id === 'fast-cv';

          return (
            <div
              key={shortcut.id}
              onClick={(e) => handleIconClick(e, shortcut.id)}
              onDoubleClick={(e) => handleIconDoubleClick(e, shortcut.id)}
              onTouchEnd={() => {
                soundFx.playWindowOpen();
                onOpenWindow(shortcut.id);
              }}
              className={`desktop-icon-btn group flex flex-col items-center justify-center p-1 rounded-none cursor-pointer w-24 text-center ${
                isSelected ? 'selected' : ''
              }`}
            >
              {/* Icon Container with Badge */}
              <div className="relative">
                <div
                  className={`w-12 h-12 flex items-center justify-center p-1 rounded-sm transition-transform group-hover:scale-105 ${
                    isSelected ? 'bg-navy-900/30 ring-1 ring-dotted ring-yellow-300' : ''
                  }`}
                >
                  <RetroIcon name={shortcut.id} size={36} />
                </div>

                {/* Badge if present */}
                {shortcut.badge && (
                  <span
                    className={`absolute -top-1 -right-2 px-1 py-0.2 text-[9px] font-bold uppercase rounded border border-black shadow-sm whitespace-nowrap ${
                      shortcut.badgeColor === 'green'
                        ? 'bg-[#c0ffc0] text-black'
                        : shortcut.badgeColor === 'yellow'
                        ? 'bg-[#ffffc0] text-black'
                        : shortcut.badgeColor === 'red'
                        ? 'bg-[#ffc0c0] text-black'
                        : 'bg-[#c0c0ff] text-black'
                    }`}
                  >
                    {shortcut.badge}
                  </span>
                )}
              </div>

              {/* Icon Text Label with Navy Highlight when selected */}
              <span
                className={`icon-label mt-1 px-1 py-0.5 text-[11px] font-sans text-white win98-shadow-text max-w-full break-words leading-tight ${
                  isFastCV ? 'font-bold text-yellow-200' : ''
                }`}
              >
                {shortcut.title}
              </span>
            </div>
          );
        })}

        {/* Dedicated Logo & Avatar Gallery Shortcut */}
        <div
          onClick={(e) => handleIconClick(e, 'logo-gallery')}
          onDoubleClick={(e) => handleIconDoubleClick(e, 'logo-gallery')}
          onTouchEnd={() => {
            soundFx.playEasterEgg();
            setLogoModalOpen(true);
          }}
          className={`desktop-icon-btn group flex flex-col items-center justify-center p-1 rounded-none cursor-pointer w-24 text-center ${
            selectedId === 'logo-gallery' ? 'selected' : ''
          }`}
        >
          <div className="relative">
            <div
              className={`w-12 h-12 flex items-center justify-center p-1 rounded-sm transition-transform group-hover:scale-105 ${
                selectedId === 'logo-gallery' ? 'bg-navy-900/30 ring-1 ring-dotted ring-yellow-300' : ''
              }`}
            >
              <RetroIcon name="avatar" size={36} />
            </div>
            <span className="absolute -top-1 -right-2 px-1 py-0.2 text-[9px] font-bold uppercase rounded border border-black shadow-sm whitespace-nowrap bg-yellow-200 text-black">
              LOGO
            </span>
          </div>
          <span className="icon-label mt-1 px-1 py-0.5 text-[11px] font-sans text-white win98-shadow-text max-w-full break-words leading-tight">
            Identitas_Logo.ico
          </span>
        </div>
      </div>

      {/* Right Click Desktop Context Menu */}
      {contextMenu.show && (
        <div
          style={{ top: contextMenu.y, left: contextMenu.x }}
          className="absolute z-50 window w-56 bg-[#c0c0c0] shadow-2xl text-xs py-1 border-2 border-t-white border-l-white border-r-black border-b-black"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-0.5 space-y-0.5">
            <button
              onClick={() => {
                soundFx.playWindowOpen();
                onOpenWindow('fast-cv');
                setContextMenu({ ...contextMenu, show: false });
              }}
              className="w-full text-left px-3 py-1 font-bold text-black hover:bg-[#000080] hover:text-white flex items-center gap-2"
            >
              <RetroIcon name="fast-cv" size={16} /> {t.ui.recruiterFastPass.replace('⚡ ', '')}
            </button>

            <button
              onClick={() => {
                soundFx.playWindowOpen();
                onOpenWindow('projects');
                setContextMenu({ ...contextMenu, show: false });
              }}
              className="w-full text-left px-3 py-1 text-black hover:bg-[#000080] hover:text-white flex items-center gap-2"
            >
              <RetroIcon name="projects" size={16} /> {t.ui.properties}
            </button>

            <button
              onClick={() => {
                soundFx.playWindowOpen();
                onOpenWindow('terminal');
                setContextMenu({ ...contextMenu, show: false });
              }}
              className="w-full text-left px-3 py-1 text-black hover:bg-[#000080] hover:text-white flex items-center gap-2"
            >
              <RetroIcon name="terminal" size={16} /> MS-DOS Prompt
            </button>

            <button
              onClick={() => {
                soundFx.playEasterEgg();
                setLogoModalOpen(true);
                setContextMenu({ ...contextMenu, show: false });
              }}
              className="w-full text-left px-3 py-1 text-black hover:bg-[#000080] hover:text-white flex items-center gap-2"
            >
              <RetroIcon name="win98-flag" size={16} /> Galeri Logo & Identitas
            </button>

            <div className="border-t border-[#808080] border-b border-white my-1"></div>

            {/* Language Switch Submenu inside Context Menu */}
            <div className="px-3 py-0.5 text-[10px] font-bold text-gray-600 uppercase">
              {t.ui.switchLanguage}
            </div>
            {(['id', 'en', 'es', 'ja'] as Language[]).map((lang) => (
              <button
                key={lang}
                onClick={() => {
                  soundFx.playClick();
                  onSetLanguage(lang);
                  setContextMenu({ ...contextMenu, show: false });
                }}
                className={`w-full text-left px-3 py-0.5 flex items-center justify-between text-black hover:bg-[#000080] hover:text-white ${
                  currentLang === lang ? 'font-bold bg-gray-300' : ''
                }`}
              >
                <span>{TRANSLATIONS[lang].flag} {TRANSLATIONS[lang].languageName}</span>
                {currentLang === lang && <span>✓</span>}
              </button>
            ))}

            <div className="border-t border-[#808080] border-b border-white my-1"></div>

            <button
              onClick={() => {
                soundFx.playClick();
                soundFx.enabled = !soundFx.enabled;
                setContextMenu({ ...contextMenu, show: false });
              }}
              className="w-full text-left px-3 py-1 text-black hover:bg-[#000080] hover:text-white flex items-center gap-2"
            >
              {soundFx.enabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              {soundFx.enabled ? t.ui.soundEnabled : t.ui.soundDisabled}
            </button>

            <button
              onClick={() => {
                soundFx.playStartup();
                setContextMenu({ ...contextMenu, show: false });
              }}
              className="w-full text-left px-3 py-1 text-black hover:bg-[#000080] hover:text-white flex items-center gap-2"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Refresh Desktop
            </button>

            <div className="border-t border-[#808080] border-b border-white my-1"></div>

            <button
              onClick={() => {
                setContextMenu({ ...contextMenu, show: false });
                onOpenShutdown();
              }}
              className="w-full text-left px-3 py-1 text-red-900 hover:bg-[#000080] hover:text-white flex items-center gap-2 font-semibold"
            >
              <Power className="w-3.5 h-3.5 text-red-700" /> {t.ui.shutDown}
            </button>
          </div>
        </div>
      )}

      {/* Logo & Identity Modal */}
      <LogoModal
        currentLang={currentLang}
        isOpen={logoModalOpen}
        onClose={() => setLogoModalOpen(false)}
      />
    </div>
  );
};

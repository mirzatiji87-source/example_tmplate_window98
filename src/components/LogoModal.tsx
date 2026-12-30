import React, { useState } from 'react';
import { Download, Copy, Check, Sparkles, ShieldCheck, Eye } from 'lucide-react';
import { RetroIcon } from './RetroIcon';
import { Language } from '../types/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { soundFx } from '../utils/soundEffects';

interface LogoModalProps {
  currentLang: Language;
  isOpen: boolean;
  onClose: () => void;
}

export const LogoModal: React.FC<LogoModalProps> = ({ currentLang, isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'logo' | 'avatar' | 'badges'>('logo');
  const [copied, setCopied] = useState(false);
  const t = TRANSLATIONS[currentLang];

  if (!isOpen) return null;

  const handleCopySpec = () => {
    soundFx.playClick();
    navigator.clipboard.writeText(`${t.personal.name} - ${t.personal.title}\nWindows 98 Portfolio Edition\n${t.personal.email}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-[9998] bg-black/40 flex items-center justify-center p-4">
      <div className="window w-full max-w-lg bg-[#c0c0c0] shadow-2xl border-2 border-t-white border-l-white border-r-black border-b-black text-xs select-none animate-in fade-in zoom-in-95 duration-150">
        {/* Title Bar */}
        <div className="title-bar flex items-center justify-between select-none">
          <div className="title-bar-text flex items-center gap-1.5 font-bold">
            <RetroIcon name="win98-flag" size={16} />
            <span>Windows 98 Logo & Developer Identity Gallery</span>
          </div>
          <div className="title-bar-controls">
            <button aria-label="Close" onClick={() => { soundFx.playClick(); onClose(); }} />
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1 px-3 pt-2 bg-[#d4d0c8] border-b border-[#808080]">
          <button
            onClick={() => { soundFx.playClick(); setActiveTab('logo'); }}
            className={`px-3 py-1 text-xs font-bold border-t-2 border-l-2 border-r-2 ${
              activeTab === 'logo'
                ? 'bg-[#c0c0c0] border-t-white border-l-white border-r-black -mb-[1px] pb-1.5'
                : 'bg-gray-300 border-gray-400 text-gray-700'
            }`}
          >
            Windows 98 Logo
          </button>

          <button
            onClick={() => { soundFx.playClick(); setActiveTab('avatar'); }}
            className={`px-3 py-1 text-xs font-bold border-t-2 border-l-2 border-r-2 ${
              activeTab === 'avatar'
                ? 'bg-[#c0c0c0] border-t-white border-l-white border-r-black -mb-[1px] pb-1.5'
                : 'bg-gray-300 border-gray-400 text-gray-700'
            }`}
          >
            Mirza Maulana Avatar
          </button>

          <button
            onClick={() => { soundFx.playClick(); setActiveTab('badges'); }}
            className={`px-3 py-1 text-xs font-bold border-t-2 border-l-2 border-r-2 ${
              activeTab === 'badges'
                ? 'bg-[#c0c0c0] border-t-white border-l-white border-r-black -mb-[1px] pb-1.5'
                : 'bg-gray-300 border-gray-400 text-gray-700'
            }`}
          >
            Icon Assets (32x32)
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 bg-[#c0c0c0] space-y-4">
          {activeTab === 'logo' && (
            <div className="space-y-3">
              <div className="p-4 bg-gradient-to-r from-[#000080] via-[#004080] to-[#008080] border-t-2 border-l-2 border-[#808080] border-r-2 border-b-2 border-white flex flex-col sm:flex-row items-center justify-center gap-4 text-center sm:text-left">
                <RetroIcon name="win98-flag" size={72} />
                <div className="text-white space-y-1">
                  <h2 className="text-lg font-black tracking-wider win98-shadow-text">
                    Microsoft Windows 98
                  </h2>
                  <p className="text-xs text-yellow-300 font-mono font-bold">
                    Portfolio & Interactive Resume System
                  </p>
                  <p className="text-[11px] text-teal-100">
                    Designed for {t.personal.name} • {t.personal.title}
                  </p>
                </div>
              </div>

              <div className="p-2.5 bg-white border-t border-l border-[#808080] border-r border-b border-white text-xs space-y-1.5">
                <div className="font-bold text-gray-900 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-blue-900" />
                  <span>Autentikasi Sistem & Desain Logo:</span>
                </div>
                <p className="text-gray-700 text-[11px] leading-relaxed">
                  Logo 4-warna klasik Microsoft Windows 98 merepresentasikan era emas komputasi personal 32-bit (Merah, Hijau, Biru, Kuning) dengan jejak piksel khas.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'avatar' && (
            <div className="space-y-3">
              <div className="p-4 bg-white border-t-2 border-l-2 border-[#808080] border-r-2 border-b-2 border-white flex items-center gap-4">
                <div className="p-2 bg-[#000080] rounded border-2 border-yellow-400 shrink-0">
                  <RetroIcon name="avatar" size={80} />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] bg-green-100 text-green-800 font-bold px-1.5 py-0.5 border border-green-300 font-mono">
                    PIXEL ART IDENTITY
                  </span>
                  <h3 className="text-base font-bold text-gray-900">{t.personal.name}</h3>
                  <p className="text-xs text-blue-900 font-semibold">{t.personal.title}</p>
                  <p className="text-[11px] text-gray-600">📍 {t.personal.location} • ✉️ {t.personal.email}</p>
                </div>
              </div>

              <div className="p-2.5 bg-gray-50 border border-gray-300 text-[11px] text-gray-700 leading-relaxed font-mono">
                [SYSTEM PROFILE CHECK]<br />
                Stack: TypeScript, React, Node.js, Distributed Systems<br />
                Status: Available for Full-Time & High-Impact Contracts
              </div>
            </div>
          )}

          {activeTab === 'badges' && (
            <div className="p-3 bg-white border-t-2 border-l-2 border-[#808080] border-r-2 border-b-2 border-white space-y-2">
              <div className="text-[11px] font-bold text-gray-800">
                Piksel Ikon Sistem Windows 98:
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 text-center">
                <div className="p-2 hover:bg-blue-50 border border-gray-200 flex flex-col items-center">
                  <RetroIcon name="fast-cv" size={28} />
                  <span className="text-[9px] mt-1 font-mono">Fast CV</span>
                </div>
                <div className="p-2 hover:bg-blue-50 border border-gray-200 flex flex-col items-center">
                  <RetroIcon name="projects" size={28} />
                  <span className="text-[9px] mt-1 font-mono">Projects</span>
                </div>
                <div className="p-2 hover:bg-blue-50 border border-gray-200 flex flex-col items-center">
                  <RetroIcon name="skills" size={28} />
                  <span className="text-[9px] mt-1 font-mono">Device</span>
                </div>
                <div className="p-2 hover:bg-blue-50 border border-gray-200 flex flex-col items-center">
                  <RetroIcon name="terminal" size={28} />
                  <span className="text-[9px] mt-1 font-mono">MS-DOS</span>
                </div>
                <div className="p-2 hover:bg-blue-50 border border-gray-200 flex flex-col items-center">
                  <RetroIcon name="about" size={28} />
                  <span className="text-[9px] mt-1 font-mono">Notepad</span>
                </div>
                <div className="p-2 hover:bg-blue-50 border border-gray-200 flex flex-col items-center">
                  <RetroIcon name="contact" size={28} />
                  <span className="text-[9px] mt-1 font-mono">Outlook</span>
                </div>
                <div className="p-2 hover:bg-blue-50 border border-gray-200 flex flex-col items-center">
                  <RetroIcon name="media-player" size={28} />
                  <span className="text-[9px] mt-1 font-mono">CD Player</span>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#808080]">
            <button
              onClick={handleCopySpec}
              className="px-3 py-1 bg-[#c0c0c0] hover:bg-gray-200 border-2 border-t-white border-l-white border-r-black border-b-black font-bold text-xs text-black flex items-center gap-1.5 active:border-t-black active:border-l-black active:border-r-white active:border-b-white"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-green-700" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Tersalin!' : 'Salin Info Pengembang'}
            </button>

            <button
              onClick={() => { soundFx.playClick(); onClose(); }}
              className="px-5 py-1 bg-[#000080] hover:bg-blue-900 text-white border-2 border-t-blue-400 border-l-blue-400 border-r-black border-b-black font-bold text-xs active:border-t-black active:border-l-black active:border-r-blue-400 active:border-b-blue-400"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

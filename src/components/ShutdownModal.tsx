import React, { useState } from 'react';
import { Power } from 'lucide-react';
import { Language } from '../types/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { soundFx } from '../utils/soundEffects';

interface ShutdownModalProps {
  currentLang: Language;
  isOpen: boolean;
  onClose: () => void;
}

export const ShutdownModal: React.FC<ShutdownModalProps> = ({ 
  currentLang, 
  isOpen, 
  onClose 
}) => {
  const t = TRANSLATIONS[currentLang];
  const [selectedAction, setSelectedAction] = useState<'shutdown' | 'restart' | 'dos'>('shutdown');
  const [isPoweredOff, setIsPoweredOff] = useState(false);

  if (!isOpen) return null;

  const handleConfirm = () => {
    soundFx.playStartup();
    setIsPoweredOff(true);
  };

  const handleReboot = () => {
    soundFx.playStartup();
    setIsPoweredOff(false);
    onClose();
  };

  if (isPoweredOff) {
    return (
      <div className="fixed inset-0 z-[99999] bg-black flex flex-col items-center justify-center p-6 text-center select-none font-sans">
        <div className="max-w-md space-y-4">
          <div className="text-[#ff8800] font-bold text-lg md:text-xl tracking-wider">
            {t.ui.shutdownSafe}
          </div>
          <p className="text-gray-400 text-xs">
            {t.ui.rebootPrompt}
          </p>
          <div className="pt-4">
            <button
              onClick={handleReboot}
              className="px-5 py-1.5 bg-[#c0c0c0] hover:bg-gray-200 text-black border-2 border-t-white border-l-white border-r-black border-b-black font-bold text-xs active:border-t-black active:border-l-black active:border-r-white active:border-b-white"
            >
              ⚡ {t.ui.restartComputer}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[9998] bg-black/40 flex items-center justify-center p-4">
      <div className="window w-80 sm:w-96 bg-[#c0c0c0] shadow-2xl border-2 border-t-white border-l-white border-r-black border-b-black text-xs">
        {/* Title Bar */}
        <div className="title-bar flex items-center justify-between select-none">
          <div className="title-bar-text flex items-center gap-1.5 font-bold">
            <Power className="w-3.5 h-3.5 text-white" />
            <span>{t.ui.shutDown} Windows</span>
          </div>
          <div className="title-bar-controls">
            <button aria-label="Close" onClick={() => { soundFx.playClick(); onClose(); }} />
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-4 space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 bg-gray-200 border border-gray-400 flex items-center justify-center shrink-0">
              <Power className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="font-bold text-gray-900 text-xs">{t.ui.whatWouldYouLike}</p>
              <p className="text-gray-600 text-[11px]">{t.ui.selectOption}</p>
            </div>
          </div>

          {/* Radio Options */}
          <div className="space-y-2 pl-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="shutdown-action"
                checked={selectedAction === 'shutdown'}
                onChange={() => setSelectedAction('shutdown')}
              />
              <span className="font-semibold text-gray-900">{t.ui.shutDown}</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="shutdown-action"
                checked={selectedAction === 'restart'}
                onChange={() => setSelectedAction('restart')}
              />
              <span className="font-semibold text-gray-900">{t.ui.restartComputer}</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="shutdown-action"
                checked={selectedAction === 'dos'}
                onChange={() => setSelectedAction('dos')}
              />
              <span className="font-semibold text-gray-900">{t.ui.restartInDos}</span>
            </label>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-2 pt-2 border-t border-gray-400">
            <button
              onClick={handleConfirm}
              className="px-4 py-1 bg-[#c0c0c0] hover:bg-gray-200 border-2 border-t-white border-l-white border-r-black border-b-black font-bold text-xs text-black active:border-t-black active:border-l-black active:border-r-white active:border-b-white"
            >
              OK
            </button>
            <button
              onClick={() => { soundFx.playClick(); onClose(); }}
              className="px-4 py-1 bg-[#c0c0c0] hover:bg-gray-200 border-2 border-t-white border-l-white border-r-black border-b-black text-xs active:border-t-black active:border-l-black active:border-r-white active:border-b-white text-black"
            >
              {t.ui.cancel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

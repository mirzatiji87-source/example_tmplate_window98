import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, Copy } from 'lucide-react';
import { Language } from '../../types/portfolio';
import { TRANSLATIONS } from '../../data/translations';
import { soundFx } from '../../utils/soundEffects';

interface ContactAppProps {
  currentLang: Language;
}

export const ContactApp: React.FC<ContactAppProps> = ({ currentLang }) => {
  const t = TRANSLATIONS[currentLang];
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    soundFx.playClick();
    navigator.clipboard.writeText(t.personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    soundFx.playEasterEgg();
    const mailto = `mailto:${t.personal.email}?subject=${encodeURIComponent(subject || 'Inquiry from Windows 98 Portfolio')}&body=${encodeURIComponent(`Halo Mirza,\n\nDari: ${senderName} (${senderEmail})\n\n${message}`)}`;
    window.open(mailto, '_blank');
    setSentSuccess(true);
  };

  return (
    <div className="flex flex-col h-full bg-[#c0c0c0] text-gray-900 select-none text-xs">
      {/* Header */}
      <div className="p-2 bg-[#d4d0c8] border-b border-[#808080] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Mail className="w-4 h-4 text-blue-900" />
          <span className="font-bold text-gray-800">Mail Composer (TCP/IP Connected)</span>
        </div>
        <span className="text-[10px] text-green-800 bg-green-100 px-1.5 py-0.5 border border-green-300 font-mono">
          Online
        </span>
      </div>

      <div className="flex-1 p-3 overflow-y-auto space-y-3">
        {sentSuccess ? (
          <div className="bg-white p-4 border border-green-600 text-center space-y-2 my-auto">
            <CheckCircle2 className="w-8 h-8 text-green-700 mx-auto" />
            <h3 className="font-bold text-sm text-gray-900">{t.ui.sendSuccess}</h3>
            <p className="text-xs text-gray-600">
              Email client Anda telah disiapkan. Jika belum terbuka, silakan hubungi langsung ke:
            </p>
            <div className="p-2 bg-gray-100 border border-gray-300 font-mono font-bold text-blue-950 text-xs">
              {t.personal.email}
            </div>
            <button
              onClick={() => setSentSuccess(false)}
              className="px-3 py-1 bg-[#c0c0c0] border-2 border-t-white border-l-white border-r-black border-b-black font-bold text-xs"
            >
              Kirim Pesan Lain
            </button>
          </div>
        ) : (
          <>
            {/* Quick Contact Bar */}
            <div className="p-2.5 bg-white border-t-2 border-l-2 border-[#808080] border-r-2 border-b-2 border-white flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-0.5">
                <div className="font-bold text-xs text-gray-900 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-600"></span>
                  Email: <span className="font-mono text-blue-900">{t.personal.email}</span>
                </div>
                <div className="text-[11px] text-gray-600 flex items-center gap-2">
                  <span>📍 {t.personal.location}</span>
                  <span>⚡ Respon Cepat</span>
                </div>
              </div>

              <button
                onClick={handleCopy}
                className="px-2.5 py-1 bg-[#d4d0c8] hover:bg-gray-200 border-2 border-t-white border-l-white border-r-black border-b-black font-bold text-xs flex items-center gap-1 active:border-t-black active:border-l-black active:border-r-white active:border-b-white text-black"
              >
                <Copy className="w-3.5 h-3.5" />
                {copied ? t.ui.copied : t.ui.copyEmail}
              </button>
            </div>

            {/* Email Form */}
            <form onSubmit={handleSend} className="space-y-2.5 bg-white p-3 border-t-2 border-l-2 border-[#808080] border-r-2 border-b-2 border-white">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-[11px] text-gray-700 mb-0.5">{t.ui.name}:</label>
                  <input
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Nama Lengkap / Rekruter"
                    className="w-full px-2 py-1 bg-white border-t border-l border-[#808080] border-r border-b border-white outline-none text-xs text-black"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[11px] text-gray-700 mb-0.5">{t.ui.email}:</label>
                  <input
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full px-2 py-1 bg-white border-t border-l border-[#808080] border-r border-b border-white outline-none text-xs text-black"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[11px] text-gray-700 mb-0.5">{t.ui.subject}:</label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Peluang Karir / Kolaborasi Proyek"
                  className="w-full px-2 py-1 bg-white border-t border-l border-[#808080] border-r border-b border-white outline-none text-xs text-black"
                />
              </div>

              <div>
                <label className="block font-bold text-[11px] text-gray-700 mb-0.5">{t.ui.message}:</label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tulis pesan Anda..."
                  className="w-full px-2 py-1 bg-white border-t border-l border-[#808080] border-r border-b border-white outline-none text-xs text-black resize-none"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] text-gray-500 font-mono">
                  Standard Internet Message Format (RFC 822)
                </span>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-4 py-1.5 bg-[#000080] hover:bg-blue-900 text-white border-2 border-t-blue-400 border-l-blue-400 border-r-black border-b-black font-bold text-xs shadow active:border-t-black active:border-l-black active:border-r-blue-400 active:border-b-blue-400"
                >
                  <Send className="w-3.5 h-3.5" /> {t.ui.sendMessage}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

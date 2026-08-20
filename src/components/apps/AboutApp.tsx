import React, { useState } from 'react';
import { Language } from '../../types/portfolio';
import { TRANSLATIONS } from '../../data/translations';
import { soundFx } from '../../utils/soundEffects';

interface AboutAppProps {
  currentLang: Language;
}

export const AboutApp: React.FC<AboutAppProps> = ({ currentLang }) => {
  const [wordWrap, setWordWrap] = useState(true);
  const t = TRANSLATIONS[currentLang];

  const textContent = `===================================================================
README_AboutMe.txt - Profil & Ringkasan Portofolio
Last Modified: 2026 | File Size: 3.8 KB | Encoding: UTF-8
Language: [ ${t.flag} ${t.languageName} ]
===================================================================

${t.personal.name}
${t.personal.title}
Location: ${t.personal.location}
Email: ${t.personal.email}
Status: ${t.personal.status}

-------------------------------------------------------------------
[ PROFIL & DESKRIPSI ]
-------------------------------------------------------------------
${t.personal.bio}

-------------------------------------------------------------------
[ SPESIFIKASI SISTEM KERJA ]
-------------------------------------------------------------------
- OS / Environment : ${t.personal.systemSpecs.os}
- Processing Core  : ${t.personal.systemSpecs.cpu}
- Memory Capacity  : ${t.personal.systemSpecs.memory}
- Display Graphics : ${t.personal.systemSpecs.graphics}
- Subsystem        : ${t.personal.systemSpecs.directX}

-------------------------------------------------------------------
[ PRINSIP REKAYASA PERANGKAT LUNAK ]
-------------------------------------------------------------------
1. Efisiensi & Kecepatan:
   Setiap interaksi dan perenderan UI dioptimalkan untuk respons cepat tanpa latensi yang tidak perlu.

2. Arsitektur Bersih & Berkelanjutan:
   Memisahkan logika bisnis dari antarmuka dengan type-safety ketat (TypeScript) dan modularitas tinggi.

3. Standar Produksi Teruji:
   Pengujian otomatis, integrasi CI/CD, dan observabilitas metrik pada seluruh sistem yang dibangun.

-------------------------------------------------------------------
[ KONTAK & LINK ]
-------------------------------------------------------------------
Email   : ${t.personal.email}
GitHub  : ${t.personal.github}
LinkedIn: ${t.personal.linkedin}
`;

  return (
    <div className="flex flex-col h-full bg-white select-text text-xs font-mono">
      {/* Notepad Menu Bar */}
      <div className="flex items-center gap-3 px-2 py-0.5 bg-[#d4d0c8] border-b border-[#808080] select-none text-black font-sans text-xs">
        <span className="cursor-pointer hover:bg-[#000080] hover:text-white px-1">File</span>
        <span className="cursor-pointer hover:bg-[#000080] hover:text-white px-1">Edit</span>
        <span 
          onClick={() => { soundFx.playClick(); setWordWrap(!wordWrap); }}
          className="cursor-pointer hover:bg-[#000080] hover:text-white px-1"
        >
          Format ({wordWrap ? 'Wrap: ON' : 'Wrap: OFF'})
        </span>
        <span className="cursor-pointer hover:bg-[#000080] hover:text-white px-1">Help</span>
      </div>

      {/* Editor Content */}
      <div className="flex-1 p-3 overflow-y-auto bg-white text-black leading-relaxed">
        <textarea
          readOnly
          value={textContent}
          className={`w-full h-full resize-none outline-none border-none bg-transparent font-mono text-xs text-black leading-relaxed ${
            wordWrap ? 'whitespace-pre-wrap' : 'whitespace-pre overflow-x-auto'
          }`}
        />
      </div>

      {/* Status Bar */}
      <div className="status-bar flex items-center justify-between px-2 py-0.5 bg-[#d4d0c8] border-t border-[#808080] text-[11px] text-gray-700 font-sans select-none">
        <span>Ln 1, Col 1</span>
        <span>100% Zoom</span>
        <span>Windows (CRLF)</span>
        <span>ANSI</span>
      </div>
    </div>
  );
};

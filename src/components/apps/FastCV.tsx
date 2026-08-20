import React, { useState } from 'react';
import { 
  Printer, 
  Mail, 
  Copy, 
  Check, 
  ExternalLink, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Sparkles, 
  MapPin, 
  Globe 
} from 'lucide-react';
import { Language } from '../../types/portfolio';
import { TRANSLATIONS } from '../../data/translations';
import { soundFx } from '../../utils/soundEffects';
import { RetroIcon } from '../RetroIcon';

interface FastCVProps {
  currentLang: Language;
}

export const FastCV: React.FC<FastCVProps> = ({ currentLang }) => {
  const [copied, setCopied] = useState(false);
  const t = TRANSLATIONS[currentLang];

  const handleCopyEmail = () => {
    soundFx.playClick();
    navigator.clipboard.writeText(t.personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    soundFx.playClick();
    window.print();
  };

  return (
    <div className="h-full overflow-y-auto bg-white text-gray-900 font-sans p-4 md:p-6 select-text text-xs fast-cv-print-area">
      {/* Top Action Bar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-300 mb-4">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-blue-50 text-blue-900 font-bold text-[11px] border border-blue-200">
            <span className="w-2 h-2 rounded-full bg-blue-600"></span>
            {t.ui.recruiterFastPass}
          </span>
          <span className="text-[11px] text-gray-500 hidden sm:inline">{t.personal.systemSpecs.os}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopyEmail}
            className="flex items-center gap-1 px-2.5 py-1 bg-[#d4d0c8] hover:bg-gray-200 border-2 border-t-white border-l-white border-r-black border-b-black font-semibold text-xs active:border-t-black active:border-l-black active:border-r-white active:border-b-white"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-green-700" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? t.ui.copied : t.ui.copyEmail}
          </button>
          
          <button
            onClick={handlePrint}
            className="flex items-center gap-1 px-3 py-1 bg-[#000080] hover:bg-blue-900 text-white font-bold text-xs border-2 border-t-blue-400 border-l-blue-400 border-r-black border-b-black active:border-t-black active:border-l-black active:border-r-blue-400 active:border-b-blue-400"
          >
            <Printer className="w-3.5 h-3.5" />
            {t.ui.printResume}
          </button>
        </div>
      </div>

      {/* Main Resume Header */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-5 pb-4 border-b border-gray-200">
        <div className="flex items-start gap-3.5">
          {/* Pixel Developer Badge */}
          <div className="p-1 bg-[#000080] border-2 border-yellow-400 rounded shrink-0 shadow-sm">
            <RetroIcon name="avatar" size={54} />
          </div>

          <div>
            <h1 className="text-xl md:text-2xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
              <span>{t.personal.name}</span>
              <span className="text-[10px] bg-blue-100 text-blue-900 font-bold px-1.5 py-0.5 border border-blue-300 font-mono">
                VERIFIED
              </span>
            </h1>
            <p className="text-sm font-semibold text-blue-900 mt-0.5">
              {t.personal.title}
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-600 mt-2">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-gray-400" />
                {t.personal.location}
              </span>
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-gray-400" />
                {t.personal.email}
              </span>
              <span className="flex items-center gap-1">
                <Globe className="w-3.5 h-3.5 text-green-700 font-medium" />
                {t.personal.status}
              </span>
            </div>
          </div>
        </div>

        {/* External Links */}
        <div className="no-print flex items-center gap-2 self-start">
          <a
            href={t.personal.github}
            target="_blank"
            rel="noreferrer"
            className="px-2 py-1 text-xs bg-gray-800 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono rounded-none"
          >
            GitHub <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={t.personal.linkedin}
            target="_blank"
            rel="noreferrer"
            className="px-2 py-1 text-xs bg-blue-700 text-white hover:bg-blue-800 transition-colors flex items-center gap-1 font-mono rounded-none"
          >
            LinkedIn <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Executive Summary */}
      <div className="mb-5 p-3 bg-gray-50 border border-gray-300">
        <h2 className="text-xs font-bold uppercase tracking-wider text-gray-700 mb-1 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-blue-800" /> Profil Profesional
        </h2>
        <p className="text-gray-800 leading-relaxed text-xs">
          {t.personal.bio}
        </p>
      </div>

      {/* Core Technical Stack Matrix */}
      <div className="mb-5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-gray-800 mb-2 border-b border-gray-300 pb-1">
          {t.skillsTabs.devices}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {t.skillCategories.map((cat) => (
            <div key={cat.id} className="p-2 bg-gray-50 border border-gray-300">
              <div className="font-bold text-xs text-blue-900 mb-0.5 flex items-center justify-between">
                <span>{cat.name.split('(')[0]}</span>
                <span className="text-[10px] px-1 bg-green-100 text-green-800 font-mono">
                  {cat.status}
                </span>
              </div>
              <p className="text-xs text-gray-700">
                {cat.skills.map((s) => s.name.split('(')[0].trim()).join(' • ')}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Career Experience */}
      <div className="mb-5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-gray-800 mb-3 border-b border-gray-300 pb-1 flex items-center gap-1.5">
          <Briefcase className="w-3.5 h-3.5 text-blue-800" /> Riwayat Pengalaman Kerja
        </h2>
        <div className="space-y-3.5">
          {t.career.map((job, idx) => (
            <div key={idx} className="relative pl-3.5 border-l-2 border-blue-700">
              <div className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-blue-700"></div>
              <div className="flex flex-wrap items-baseline justify-between gap-1 mb-0.5">
                <span className="font-bold text-gray-900 text-xs">{job.role}</span>
                <span className="text-[11px] font-semibold text-blue-800 font-mono">{job.period}</span>
              </div>
              <div className="text-xs text-gray-600 font-medium mb-1.5">
                {job.company} — <span className="text-gray-500">{job.location}</span> ({job.type})
              </div>
              <ul className="list-disc list-inside space-y-0.5 text-xs text-gray-800 mb-2">
                {job.achievements.map((ach, i) => (
                  <li key={i} className="leading-relaxed">{ach}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-1">
                {job.technologies.map((tech, i) => (
                  <span key={i} className="px-1.5 py-0.2 bg-gray-100 text-gray-700 text-[10px] font-mono border border-gray-300">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education & Certifications Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-gray-300">
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-gray-800 mb-1.5 flex items-center gap-1.5">
            <GraduationCap className="w-3.5 h-3.5 text-blue-800" /> Pendidikan
          </h2>
          {t.education.map((edu, idx) => (
            <div key={idx} className="text-xs bg-gray-50 p-2 border border-gray-300">
              <p className="font-bold text-gray-900">{edu.degree}</p>
              <p className="text-gray-700">{edu.institution} ({edu.period})</p>
              <p className="text-gray-600 mt-1 text-[11px]">{edu.details}</p>
            </div>
          ))}
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-gray-800 mb-1.5 flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-blue-800" /> Sertifikasi
          </h2>
          <div className="space-y-1.5 text-xs">
            {t.certifications.map((cert, idx) => (
              <div key={idx} className="bg-gray-50 p-2 border border-gray-300 flex justify-between items-center">
                <div>
                  <div className="font-semibold text-gray-900">{cert.name}</div>
                  <div className="text-[10px] text-gray-500">{cert.issuer} • {cert.badgeId}</div>
                </div>
                <span className="text-[11px] text-gray-600 font-mono font-bold">{cert.year}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

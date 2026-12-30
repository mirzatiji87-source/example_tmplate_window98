import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Monitor, 
  Activity
} from 'lucide-react';
import { Language } from '../../types/portfolio';
import { TRANSLATIONS } from '../../data/translations';
import { soundFx } from '../../utils/soundEffects';

interface SkillsAppProps {
  currentLang: Language;
}

export const SkillsApp: React.FC<SkillsAppProps> = ({ currentLang }) => {
  const t = TRANSLATIONS[currentLang];
  const [activeTab, setActiveTab] = useState<'general' | 'devices' | 'performance' | 'env'>('devices');
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({
    'ai-core': true,
    'frontend-display': true,
    'backend-chipset': true,
    'cloud-network': true,
  });

  const toggleCategory = (id: string) => {
    soundFx.playClick();
    setExpandedCategories(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="flex flex-col h-full bg-[#c0c0c0] text-gray-900 select-none text-xs">
      {/* Tab Navigation */}
      <div className="flex border-b border-[#808080] bg-[#d4d0c8] px-2 pt-2 gap-1 overflow-x-auto">
        <button
          onClick={() => { soundFx.playClick(); setActiveTab('general'); }}
          className={`px-3 py-1 text-xs font-bold border-t-2 border-l-2 border-r-2 ${
            activeTab === 'general'
              ? 'bg-[#c0c0c0] border-t-white border-l-white border-r-black -mb-[1px] z-10 text-black'
              : 'bg-[#b0b0b0] border-t-gray-300 border-l-gray-300 border-r-gray-600 text-gray-700'
          }`}
        >
          {t.skillsTabs.general}
        </button>

        <button
          onClick={() => { soundFx.playClick(); setActiveTab('devices'); }}
          className={`px-3 py-1 text-xs font-bold border-t-2 border-l-2 border-r-2 ${
            activeTab === 'devices'
              ? 'bg-[#c0c0c0] border-t-white border-l-white border-r-black -mb-[1px] z-10 text-black'
              : 'bg-[#b0b0b0] border-t-gray-300 border-l-gray-300 border-r-gray-600 text-gray-700'
          }`}
        >
          {t.skillsTabs.devices}
        </button>

        <button
          onClick={() => { soundFx.playClick(); setActiveTab('performance'); }}
          className={`px-3 py-1 text-xs font-bold border-t-2 border-l-2 border-r-2 ${
            activeTab === 'performance'
              ? 'bg-[#c0c0c0] border-t-white border-l-white border-r-black -mb-[1px] z-10 text-black'
              : 'bg-[#b0b0b0] border-t-gray-300 border-l-gray-300 border-r-gray-600 text-gray-700'
          }`}
        >
          {t.skillsTabs.performance}
        </button>

        <button
          onClick={() => { soundFx.playClick(); setActiveTab('env'); }}
          className={`px-3 py-1 text-xs font-bold border-t-2 border-l-2 border-r-2 ${
            activeTab === 'env'
              ? 'bg-[#c0c0c0] border-t-white border-l-white border-r-black -mb-[1px] z-10 text-black'
              : 'bg-[#b0b0b0] border-t-gray-300 border-l-gray-300 border-r-gray-600 text-gray-700'
          }`}
        >
          {t.skillsTabs.env}
        </button>
      </div>

      {/* Tab Content Body */}
      <div className="flex-1 p-3 bg-[#c0c0c0] overflow-y-auto">
        {/* TAB 1: GENERAL SYSTEM PROPERTIES */}
        {activeTab === 'general' && (
          <div className="space-y-3">
            <div className="flex items-start gap-4 p-3 bg-white border-t-2 border-l-2 border-[#808080] border-r-2 border-b-2 border-white">
              {/* Computer Icon */}
              <div className="w-14 h-14 bg-[#000080] rounded flex items-center justify-center text-white font-bold text-lg shrink-0">
                W98
              </div>
              <div className="space-y-0.5">
                <h2 className="font-bold text-sm text-black">{t.personal.systemSpecs.os}</h2>
                <p className="text-xs text-gray-700 font-mono">Licensed to: {t.personal.name} ({t.personal.handle})</p>
                <p className="text-xs text-blue-900 font-semibold">{t.personal.title}</p>
                <p className="text-xs text-gray-600">{t.personal.location} • {t.personal.status}</p>
              </div>
            </div>

            <fieldset className="border border-gray-400 p-2.5 bg-gray-50">
              <legend className="font-bold px-1 text-black">Computer & System Specification</legend>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between border-b pb-1">
                  <span className="text-gray-600">Processor / Compute:</span>
                  <span className="font-mono font-bold text-black">{t.personal.systemSpecs.cpu}</span>
                </div>
                <div className="flex justify-between border-b pb-1">
                  <span className="text-gray-600">Memory:</span>
                  <span className="font-mono font-bold text-black">{t.personal.systemSpecs.memory}</span>
                </div>
                <div className="flex justify-between border-b pb-1">
                  <span className="text-gray-600">Display Graphics:</span>
                  <span className="font-mono font-bold text-black">{t.personal.systemSpecs.graphics}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Subsystem & Runtime:</span>
                  <span className="font-mono font-bold text-black">{t.personal.systemSpecs.directX}</span>
                </div>
              </div>
            </fieldset>

            <fieldset className="border border-gray-400 p-2.5 bg-gray-50">
              <legend className="font-bold px-1 text-black">Engineering Standard</legend>
              <ul className="list-disc list-inside space-y-1 text-xs text-gray-800">
                <li><strong>Clean Architecture:</strong> Modularity, SOLID principles, high testability.</li>
                <li><strong>Strict Type-Safety:</strong> TypeScript and predictable state pipelines.</li>
                <li><strong>High Reliability:</strong> Production monitoring and automated CI/CD.</li>
              </ul>
            </fieldset>
          </div>
        )}

        {/* TAB 2: DEVICE MANAGER (TREE VIEW) */}
        {activeTab === 'devices' && (
          <div className="h-full flex flex-col">
            <div className="text-xs text-gray-700 mb-1.5 flex items-center justify-between">
              <span>View devices by hardware & competency tree:</span>
              <span className="text-[11px] font-mono text-green-800 bg-green-100 px-1.5 py-0.2 border border-green-300">
                ✓ All Drivers OK
              </span>
            </div>

            <div className="flex-1 bg-white border-t-2 border-l-2 border-[#808080] border-r-2 border-b-2 border-white p-2 overflow-y-auto font-mono text-xs">
              <div className="font-bold text-black mb-1 flex items-center gap-1.5">
                <Monitor className="w-3.5 h-3.5 text-blue-800" />
                <span>MIRZA-DEV-STATION</span>
              </div>

              <div className="pl-4 space-y-2 mt-1">
                {t.skillCategories.map((category) => {
                  const isExpanded = !!expandedCategories[category.id];
                  return (
                    <div key={category.id} className="border-b border-gray-200 pb-1.5">
                      <div
                        onClick={() => toggleCategory(category.id)}
                        className="flex items-center justify-between cursor-pointer hover:bg-gray-100 p-0.5 font-sans"
                      >
                        <div className="flex items-center gap-1 font-bold text-black">
                          <span className="font-mono text-gray-500 w-3 inline-block">
                            {isExpanded ? '[-]' : '[+]'}
                          </span>
                          <span className="text-xs">{category.name}</span>
                        </div>
                        <span className="text-[10px] bg-gray-200 text-gray-800 px-1 font-mono">
                          {category.status}
                        </span>
                      </div>

                      {isExpanded && (
                        <div className="pl-5 pt-1.5 space-y-1.5 font-sans">
                          <div className="text-[10px] text-gray-500 font-mono">
                            Driver: {category.driverVersion}
                          </div>
                          {category.skills.map((skill, sIdx) => (
                            <div key={sIdx} className="bg-gray-50 p-1.5 border border-gray-300">
                              <div className="flex items-center justify-between gap-1 mb-0.5">
                                <span className="font-bold text-xs text-black flex items-center gap-1">
                                  <CheckCircle2 className="w-3 h-3 text-green-700 shrink-0" />
                                  {skill.name}
                                </span>
                                <span className="text-[11px] font-mono font-bold text-blue-900 shrink-0">
                                  {skill.level}%
                                </span>
                              </div>

                              {/* Classic Windows 98 Progress Bar */}
                              <div className="w-full h-3 bg-white border-t border-l border-[#808080] border-r border-b border-white p-[1px] flex gap-[2px] mb-1">
                                {Array.from({ length: Math.floor(skill.level / 5) }).map((_, barIdx) => (
                                  <div
                                    key={barIdx}
                                    className="h-full w-1.5 bg-[#000080]"
                                  ></div>
                                ))}
                              </div>

                              <p className="text-[11px] text-gray-600">
                                {skill.details} • <span className="text-black font-semibold">{skill.experience}</span>
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: PERFORMANCE BENCHMARK */}
        {activeTab === 'performance' && (
          <div className="space-y-3">
            <div className="p-2.5 bg-gray-100 border border-gray-400">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-blue-900" />
                  <span className="font-bold text-xs text-black">SYSBENCH 98 PERFORMANCE SCORE</span>
                </div>
                <span className="text-xs font-mono bg-[#000080] text-white px-2 py-0.5 font-bold">
                  9,840 PTS
                </span>
              </div>
              <p className="text-xs text-gray-700">
                Benchmark pengujian efisiensi arsitektur full-stack, latensi respons UI, dan ketahanan sistem.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="p-2.5 bg-white border border-gray-300">
                <div className="font-bold text-xs text-black mb-1 flex items-center justify-between">
                  <span>AI / LLM Orchestration</span>
                  <span className="text-blue-900 font-mono font-bold">98%</span>
                </div>
                <div className="w-full bg-gray-200 h-2 overflow-hidden mb-1">
                  <div className="bg-[#000080] h-full w-[98%]"></div>
                </div>
                <p className="text-[10px] text-gray-600">RAG indexing, tool-calling pipelines, structured schema.</p>
              </div>

              <div className="p-2.5 bg-white border border-gray-300">
                <div className="font-bold text-xs text-black mb-1 flex items-center justify-between">
                  <span>Frontend Engineering (React 19)</span>
                  <span className="text-blue-900 font-mono font-bold">99%</span>
                </div>
                <div className="w-full bg-gray-200 h-2 overflow-hidden mb-1">
                  <div className="bg-[#000080] h-full w-[99%]"></div>
                </div>
                <p className="text-[10px] text-gray-600">Fast rendering, responsive state management, zero layout shift.</p>
              </div>

              <div className="p-2.5 bg-white border border-gray-300">
                <div className="font-bold text-xs text-black mb-1 flex items-center justify-between">
                  <span>Backend & API Architecture</span>
                  <span className="text-blue-900 font-mono font-bold">95%</span>
                </div>
                <div className="w-full bg-gray-200 h-2 overflow-hidden mb-1">
                  <div className="bg-[#000080] h-full w-[95%]"></div>
                </div>
                <p className="text-[10px] text-gray-600">Node/Go services, database caching, concurrent transactions.</p>
              </div>

              <div className="p-2.5 bg-white border border-gray-300">
                <div className="font-bold text-xs text-black mb-1 flex items-center justify-between">
                  <span>DevOps & Cloud (Docker/K8s)</span>
                  <span className="text-blue-900 font-mono font-bold">94%</span>
                </div>
                <div className="w-full bg-gray-200 h-2 overflow-hidden mb-1">
                  <div className="bg-[#000080] h-full w-[94%]"></div>
                </div>
                <p className="text-[10px] text-gray-600">CI/CD pipelines, container orchestration, zero-downtime deploy.</p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: ENVIRONMENT VARIABLES */}
        {activeTab === 'env' && (
          <div className="space-y-2">
            <p className="text-xs text-gray-700">
              System runtime configuration and developer setup:
            </p>
            <div className="bg-white border-t-2 border-l-2 border-[#808080] border-r-2 border-b-2 border-white p-2.5 font-mono text-xs space-y-1.5 text-black">
              <div>
                <span className="text-blue-900 font-bold">PRIMARY_EDITOR</span> = "VS Code / Neovim"
              </div>
              <div>
                <span className="text-blue-900 font-bold">SHELL_RUNTIME</span> = "Zsh + Starship Terminal"
              </div>
              <div>
                <span className="text-blue-900 font-bold">FAVORITE_FONT</span> = "JetBrains Mono / Inter"
              </div>
              <div>
                <span className="text-blue-900 font-bold">PREFERRED_LANG</span> = "{currentLang.toUpperCase()}"
              </div>
              <div>
                <span className="text-blue-900 font-bold">STATUS</span> = "Available for Full-time & High-Impact Contracts"
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Dialog Action Buttons */}
      <div className="p-2 bg-[#d4d0c8] border-t border-[#808080] flex justify-end gap-2">
        <button
          onClick={() => { soundFx.playClick(); }}
          className="px-4 py-0.5 bg-[#c0c0c0] hover:bg-gray-200 border-2 border-t-white border-l-white border-r-black border-b-black font-bold text-xs active:border-t-black active:border-l-black active:border-r-white active:border-b-white"
        >
          OK
        </button>
        <button
          onClick={() => { soundFx.playClick(); }}
          className="px-4 py-0.5 bg-[#c0c0c0] hover:bg-gray-200 border-2 border-t-white border-l-white border-r-black border-b-black text-xs active:border-t-black active:border-l-black active:border-r-white active:border-b-white"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

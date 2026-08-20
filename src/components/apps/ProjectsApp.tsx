import React, { useState } from 'react';
import { 
  Folder, 
  ExternalLink, 
  Github, 
  Layers, 
  Boxes, 
  Globe, 
  Info, 
  Search,
  HardDrive,
  Cpu,
  Star
} from 'lucide-react';
import { Language, Project, ProjectCategory } from '../../types/portfolio';
import { TRANSLATIONS } from '../../data/translations';
import { soundFx } from '../../utils/soundEffects';

interface ProjectsAppProps {
  currentLang: Language;
}

export const ProjectsApp: React.FC<ProjectsAppProps> = ({ currentLang }) => {
  const t = TRANSLATIONS[currentLang];
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<Project>(t.projects[0]);

  // Keep selectedProject synchronized if language switches
  const currentProject = t.projects.find(p => p.id === selectedProject?.id) || t.projects[0];

  const filteredProjects = t.projects.filter((p) => {
    const matchesCat = selectedCategory === 'all' || p.category === selectedCategory;
    const matchesSearch = 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'all':
        return <HardDrive className="w-3.5 h-3.5 text-blue-700" />;
      case 'fullstack':
        return <Layers className="w-3.5 h-3.5 text-blue-600" />;
      case 'frontend':
        return <Cpu className="w-3.5 h-3.5 text-purple-700" />;
      case 'backend':
        return <Boxes className="w-3.5 h-3.5 text-amber-700" />;
      case 'tools':
        return <Folder className="w-3.5 h-3.5 text-cyan-700" />;
      case 'opensource':
        return <Globe className="w-3.5 h-3.5 text-green-700" />;
      default:
        return <Folder className="w-3.5 h-3.5 text-yellow-600" />;
    }
  };

  const categories = (t.projectCategories || [
    { id: 'all', label: 'All' },
    { id: 'fullstack', label: 'Full-Stack' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'tools', label: 'Tools' },
    { id: 'opensource', label: 'Open Source' },
  ]).map((cat) => ({
    id: cat.id as ProjectCategory,
    label: cat.label,
    icon: getCategoryIcon(cat.id),
    count: cat.id === 'all' ? t.projects.length : t.projects.filter(p => p.category === cat.id).length
  }));

  return (
    <div className="flex flex-col h-full bg-[#c0c0c0] select-none text-xs">
      {/* Explorer Menu Bar */}
      <div className="flex items-center gap-3 px-2 py-0.5 bg-[#c0c0c0] border-b border-[#808080] text-black">
        <span className="cursor-pointer hover:bg-[#000080] hover:text-white px-1">File</span>
        <span className="cursor-pointer hover:bg-[#000080] hover:text-white px-1">Edit</span>
        <span className="cursor-pointer hover:bg-[#000080] hover:text-white px-1">View</span>
        <span className="cursor-pointer hover:bg-[#000080] hover:text-white px-1">Go</span>
        <span className="cursor-pointer hover:bg-[#000080] hover:text-white px-1">Favorites</span>
        <span className="cursor-pointer hover:bg-[#000080] hover:text-white px-1">Help</span>
      </div>

      {/* Address Bar & Search */}
      <div className="p-1.5 bg-[#d4d0c8] border-b border-[#808080] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 flex-1 min-w-[200px]">
          <span className="font-bold text-gray-800">Address:</span>
          <div className="flex-1 bg-white px-2 py-0.5 border-t-2 border-l-2 border-[#808080] border-r-2 border-b-2 border-white font-mono text-gray-900 flex items-center gap-1.5 overflow-hidden text-ellipsis whitespace-nowrap">
            <Folder className="w-3.5 h-3.5 text-yellow-600 shrink-0" />
            <span>C:\Portfolio\Projects\{selectedCategory.toUpperCase()}</span>
          </div>
        </div>

        {/* Search Input */}
        <div className="flex items-center gap-1.5">
          <Search className="w-3.5 h-3.5 text-gray-700" />
          <input
            type="text"
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="px-2 py-0.5 bg-white border-t border-l border-[#808080] border-r border-b border-white text-xs outline-none w-36 sm:w-44 text-black"
          />
        </div>
      </div>

      {/* Main Split: Folder Sidebar + Project Items + Details Inspector */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-12 min-h-0 overflow-hidden">
        {/* Left Sidebar (Directory Tree) */}
        <div className="hidden md:block md:col-span-3 bg-white border-r-2 border-[#808080] overflow-y-auto p-2">
          <div className="font-bold text-gray-700 mb-1.5 pb-1 border-b border-gray-300 uppercase tracking-wider text-[10px]">
            Folders
          </div>
          <div className="space-y-0.5">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    soundFx.playClick();
                    setSelectedCategory(cat.id);
                  }}
                  className={`w-full text-left flex items-center justify-between px-2 py-1 text-xs ${
                    isSelected
                      ? 'bg-[#000080] text-white font-bold'
                      : 'hover:bg-gray-100 text-black'
                  }`}
                >
                  <div className="flex items-center gap-1.5 truncate">
                    {cat.icon}
                    <span className="truncate">{cat.label}</span>
                  </div>
                  <span className={`text-[10px] px-1 rounded-none ${isSelected ? 'bg-blue-900 text-white' : 'bg-gray-200 text-gray-700'}`}>
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 p-2 bg-gray-100 border border-gray-300 text-gray-700 text-[11px]">
            <div className="font-bold text-black mb-1">ℹ️ Portofolio Projects</div>
            Semua repositori dan demo terverifikasi siap uji.
          </div>
        </div>

        {/* Center: Projects Grid List */}
        <div className="col-span-1 md:col-span-5 bg-white border-r-2 border-[#808080] overflow-y-auto p-2">
          <div className="flex items-center justify-between mb-2 pb-1 border-b border-gray-200">
            <span className="font-bold text-gray-800 text-[11px]">
              {filteredProjects.length} Object(s)
            </span>
            <div className="md:hidden flex gap-1 overflow-x-auto py-0.5">
              {categories.map(c => (
                <button
                  key={c.id}
                  onClick={() => setSelectedCategory(c.id)}
                  className={`px-1.5 py-0.5 text-[10px] ${selectedCategory === c.id ? 'bg-[#000080] text-white' : 'bg-gray-200 text-black'}`}
                >
                  {c.label.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            {filteredProjects.map((project) => {
              const isSelected = currentProject.id === project.id;
              return (
                <div
                  key={project.id}
                  onClick={() => {
                    soundFx.playClick();
                    setSelectedProject(project);
                  }}
                  className={`p-2 border cursor-pointer ${
                    isSelected
                      ? 'border-blue-900 bg-blue-50 text-blue-950 shadow-sm'
                      : 'border-gray-300 hover:bg-gray-50 text-black'
                  }`}
                >
                  <div className="flex items-start justify-between gap-1 mb-1">
                    <div className="flex items-center gap-1.5">
                      <Folder className="w-4 h-4 text-yellow-600 shrink-0" />
                      <span className="font-bold text-xs line-clamp-1">
                        {project.title}
                      </span>
                    </div>
                    {project.featured && (
                      <span className="shrink-0 flex items-center gap-0.5 text-[10px] bg-yellow-100 text-amber-800 font-bold px-1 py-0.2 border border-amber-300">
                        <Star className="w-2.5 h-2.5 fill-amber-500 text-amber-600" /> Featured
                      </span>
                    )}
                  </div>

                  <p className="text-[11px] text-gray-600 line-clamp-2 mb-1.5">
                    {project.tagline}
                  </p>

                  <div className="flex flex-wrap items-center gap-1">
                    {project.tags.slice(0, 3).map((tag, i) => (
                      <span key={i} className="px-1 py-0.2 bg-gray-100 text-gray-700 text-[10px] border border-gray-300 font-mono">
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="text-[10px] text-gray-500 font-mono">
                        +{project.tags.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}

            {filteredProjects.length === 0 && (
              <div className="p-6 text-center text-gray-500">
                Tidak ada proyek yang sesuai dengan pencarian.
              </div>
            )}
          </div>
        </div>

        {/* Right Details / Inspector Pane */}
        <div className="col-span-1 md:col-span-4 bg-[#d4d0c8] p-2.5 overflow-y-auto flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-gray-800 font-bold text-xs pb-1.5 border-b border-[#808080] mb-2">
              <Info className="w-4 h-4 text-blue-900" />
              <span>{t.ui.properties}</span>
            </div>

            <div className="bg-white p-2.5 border-t-2 border-l-2 border-[#808080] border-r-2 border-b-2 border-white mb-2 text-black">
              <h3 className="font-bold text-sm text-blue-950 mb-0.5">
                {currentProject.title}
              </h3>
              <p className="text-xs text-blue-800 font-medium mb-1.5">
                {currentProject.tagline}
              </p>
              <div className="text-[11px] text-gray-600 mb-2 font-mono flex items-center justify-between border-b pb-1">
                <span>Version: {currentProject.version}</span>
                <span>{currentProject.lastUpdated}</span>
              </div>
              <p className="text-xs text-gray-800 leading-relaxed mb-2.5">
                {currentProject.description}
              </p>

              {currentProject.metrics && (
                <div className="p-1.5 bg-green-50 border border-green-300 text-xs font-bold text-green-900 mb-2.5">
                  📈 {currentProject.metrics}
                </div>
              )}

              {/* Highlights */}
              <div className="mb-2.5">
                <div className="font-bold text-[11px] text-gray-700 uppercase mb-1">
                  Fitur Utama:
                </div>
                <ul className="list-disc list-inside space-y-0.5 text-[11px] text-gray-800">
                  {currentProject.highlights.map((hl, i) => (
                    <li key={i} className="leading-tight">{hl}</li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div>
                <div className="font-bold text-[11px] text-gray-700 uppercase mb-1">
                  Tech Stack:
                </div>
                <div className="flex flex-wrap gap-1">
                  {currentProject.tags.map((t, idx) => (
                    <span key={idx} className="px-1.5 py-0.5 bg-gray-100 text-gray-800 text-[10px] font-mono border border-gray-300">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 pt-1 border-t border-gray-400">
            {currentProject.githubUrl && (
              <a
                href={currentProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-1 px-2.5 py-1 bg-[#c0c0c0] hover:bg-gray-200 border-2 border-t-white border-l-white border-r-black border-b-black font-bold text-xs active:border-t-black active:border-l-black active:border-r-white active:border-b-white text-black"
              >
                <Github className="w-3.5 h-3.5" /> Source
              </a>
            )}
            {currentProject.liveUrl && (
              <a
                href={currentProject.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-1 px-2.5 py-1 bg-[#000080] hover:bg-blue-900 text-white border-2 border-t-blue-400 border-l-blue-400 border-r-black border-b-black font-bold text-xs active:border-t-black active:border-l-black active:border-r-blue-400 active:border-b-blue-400"
              >
                <ExternalLink className="w-3.5 h-3.5" /> Live Demo
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <div className="status-bar flex items-center justify-between px-2 py-0.5 bg-[#d4d0c8] border-t border-[#808080] text-[11px] text-gray-700">
        <span>Ready</span>
        <span>ID: {currentProject.id}</span>
        <span>FAT32 (Classic Portfolio System)</span>
      </div>
    </div>
  );
};

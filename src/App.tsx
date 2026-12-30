import React, { useState, useEffect, useCallback } from 'react';
import { WindowId, WindowState, Language } from './types/portfolio';
import { TRANSLATIONS } from './data/translations';
import { Desktop } from './components/Desktop';
import { Taskbar } from './components/Taskbar';
import { Window } from './components/Window';
import { ClippyAI } from './components/ClippyAI';
import { ClippyDesktopCompanion } from './components/ClippyDesktopCompanion';
import { ShutdownModal } from './components/ShutdownModal';
import { RetroIcon } from './components/RetroIcon';

// Apps
import { FastCV } from './components/apps/FastCV';
import { ProjectsApp } from './components/apps/ProjectsApp';
import { SkillsApp } from './components/apps/SkillsApp';
import { TerminalApp } from './components/apps/TerminalApp';
import { AboutApp } from './components/apps/AboutApp';
import { ContactApp } from './components/apps/ContactApp';
import { MediaPlayerApp } from './components/apps/MediaPlayerApp';

// Icons for window title bars
import { 
  FileText, 
  FolderGit2, 
  Cpu, 
  Terminal as TerminalIcon, 
  FileCode, 
  Mail, 
  Disc 
} from 'lucide-react';
import { soundFx } from './utils/soundEffects';

const getInitialWindows = (lang: Language): WindowState[] => {
  const t = TRANSLATIONS[lang];
  const viewportWidth = typeof window !== 'undefined' ? window.innerWidth : 1366;
  const canShowStartupWindow = viewportWidth >= 900;
  const startupWindowX = viewportWidth >= 900
    ? Math.max(240, Math.min(340, viewportWidth - 760))
    : 8;

  return [
    {
      id: 'fast-cv',
      title: `${t.desktopShortcuts.find(s => s.id === 'fast-cv')?.title || 'Fast CV'} - 1-Page Summary`,
      // Keep the desktop shortcuts clickable by placing Fast CV to the right.
      // On narrow screens, start on the desktop with no window covering the icons.
      isOpen: canShowStartupWindow,
      isMinimized: false,
      isMaximized: false,
      zIndex: 10,
      position: { x: startupWindowX, y: 25 },
      size: { width: 720, height: 540 },
      icon: 'file-text',
    },
    {
      id: 'projects',
      title: `${t.desktopShortcuts.find(s => s.id === 'projects')?.title || 'Projects'} - C:\\Portfolio\\Projects`,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 11,
      position: { x: startupWindowX + 24, y: 55 },
      size: { width: 780, height: 530 },
      icon: 'folder-git2',
    },
    {
      id: 'skills',
      title: `${t.desktopShortcuts.find(s => s.id === 'skills')?.title || 'Device Manager'} - System Properties`,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 12,
      position: { x: startupWindowX + 24, y: 75 },
      size: { width: 620, height: 510 },
      icon: 'cpu',
    },
    {
      id: 'terminal',
      title: `${t.desktopShortcuts.find(s => s.id === 'terminal')?.title || 'MS-DOS Prompt'}`,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 13,
      position: { x: startupWindowX + 24, y: 95 },
      size: { width: 640, height: 420 },
      icon: 'terminal',
    },
    {
      id: 'about',
      title: `${t.desktopShortcuts.find(s => s.id === 'about')?.title || 'Tentang Mirza'} - Notepad`,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 14,
      position: { x: startupWindowX + 24, y: 115 },
      size: { width: 580, height: 480 },
      icon: 'file-code',
    },
    {
      id: 'contact',
      title: `${t.desktopShortcuts.find(s => s.id === 'contact')?.title || 'Kontak Mirza'} (${t.personal.email})`,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 15,
      position: { x: startupWindowX + 24, y: 135 },
      size: { width: 540, height: 460 },
      icon: 'mail',
    },
    {
      id: 'media-player',
      title: `${t.desktopShortcuts.find(s => s.id === 'media-player')?.title || 'Media Player'}`,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 16,
      position: { x: startupWindowX + 24, y: 85 },
      size: { width: 440, height: 460 },
      icon: 'disc',
    },
  ];
};

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('id');
  const [windows, setWindows] = useState<WindowState[]>(() => getInitialWindows('id'));
  const [activeWindowId, setActiveWindowId] = useState<WindowId | null>(
    () => windows.find((win) => win.isOpen && !win.isMinimized)?.id ?? null
  );
  const [clippyOpen, setClippyOpen] = useState(false);
  const [shutdownOpen, setShutdownOpen] = useState(false);
  const [crtEnabled, setCrtEnabled] = useState(false);
  const [highestZIndex, setHighestZIndex] = useState(20);

  // Switch language and update window titles while preserving open/position state
  const handleSetLanguage = useCallback((newLang: Language) => {
    setCurrentLang(newLang);
    const newTemplate = getInitialWindows(newLang);
    setWindows((prevWindows) =>
      prevWindows.map((win) => {
        const matched = newTemplate.find((t) => t.id === win.id);
        return matched ? { ...win, title: matched.title } : win;
      })
    );
  }, []);

  // Play startup sound on first click anywhere
  useEffect(() => {
    const handleFirstUserGesture = () => {
      soundFx.playStartup();
      window.removeEventListener('click', handleFirstUserGesture);
    };
    window.addEventListener('click', handleFirstUserGesture, { once: true });
    return () => window.removeEventListener('click', handleFirstUserGesture);
  }, []);

  const focusWindow = useCallback((id: WindowId, open = false) => {
    const nextZIndex = highestZIndex + 1;
    setHighestZIndex(nextZIndex);
    setWindows((prevWindows) =>
      prevWindows.map((win) =>
        win.id === id
          ? {
              ...win,
              isOpen: open ? true : win.isOpen,
              isMinimized: false,
              zIndex: nextZIndex,
            }
          : win
      )
    );
    setActiveWindowId(id);
  }, [highestZIndex]);

  const bringToFront = useCallback((id: WindowId) => {
    focusWindow(id, false);
  }, [focusWindow]);

  const handleOpenWindow = useCallback((id: WindowId) => {
    soundFx.playWindowOpen();
    focusWindow(id, true);
  }, [focusWindow]);

  const handleCloseWindow = useCallback((id: WindowId) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isOpen: false } : w))
    );
    if (activeWindowId === id) {
      setActiveWindowId(null);
    }
  }, [activeWindowId]);

  const handleMinimizeWindow = useCallback((id: WindowId) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isMinimized: true } : w))
    );
    if (activeWindowId === id) {
      setActiveWindowId(null);
    }
  }, [activeWindowId]);

  const handleMaximizeWindow = useCallback((id: WindowId) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isMaximized: !w.isMaximized } : w))
    );
  }, []);

  const handleToggleWindow = useCallback((id: WindowId) => {
    const win = windows.find((w) => w.id === id);
    if (!win) return;

    if (!win.isOpen) {
      handleOpenWindow(id);
    } else if (win.isMinimized) {
      bringToFront(id);
    } else if (activeWindowId === id) {
      handleMinimizeWindow(id);
    } else {
      bringToFront(id);
    }
  }, [windows, activeWindowId, handleOpenWindow, bringToFront, handleMinimizeWindow]);

  const getWindowIcon = (id: WindowId) => {
    return <RetroIcon name={id} size={15} />;
  };

  const renderAppContent = (id: WindowId) => {
    switch (id) {
      case 'fast-cv':
        return <FastCV currentLang={currentLang} />;
      case 'projects':
        return <ProjectsApp currentLang={currentLang} />;
      case 'skills':
        return <SkillsApp currentLang={currentLang} />;
      case 'terminal':
        return (
          <TerminalApp 
            currentLang={currentLang} 
            onSetLanguage={handleSetLanguage} 
            onOpenWindow={handleOpenWindow} 
          />
        );
      case 'about':
        return <AboutApp currentLang={currentLang} />;
      case 'contact':
        return <ContactApp currentLang={currentLang} />;
      case 'media-player':
        return <MediaPlayerApp />;
      default:
        return null;
    }
  };

  return (
    <div className={`w-screen h-screen overflow-hidden relative ${crtEnabled ? 'crt-overlay' : ''}`}>
      {/* Desktop Canvas */}
      <Desktop
        currentLang={currentLang}
        onSetLanguage={handleSetLanguage}
        onOpenWindow={handleOpenWindow}
        onOpenShutdown={() => setShutdownOpen(true)}
      />

      {/* Render All Open Windows */}
      {windows.map((win) => (
        <Window
          key={win.id}
          windowState={win}
          isActive={activeWindowId === win.id && !win.isMinimized}
          icon={getWindowIcon(win.id)}
          onFocus={() => bringToFront(win.id)}
          onClose={() => handleCloseWindow(win.id)}
          onMinimize={() => handleMinimizeWindow(win.id)}
          onMaximize={() => handleMaximizeWindow(win.id)}
        >
          {renderAppContent(win.id)}
        </Window>
      ))}

      {/* Floating Animated Clippy Companion on Desktop Bottom Right */}
      <ClippyDesktopCompanion
        currentLang={currentLang}
        onToggleClippy={() => setClippyOpen(true)}
        isChatOpen={clippyOpen}
      />

      {/* Clippy Assistant Modal */}
      <ClippyAI
        currentLang={currentLang}
        isOpen={clippyOpen}
        onClose={() => setClippyOpen(false)}
        onOpenWindow={handleOpenWindow}
      />

      {/* Shutdown Modal */}
      <ShutdownModal
        currentLang={currentLang}
        isOpen={shutdownOpen}
        onClose={() => setShutdownOpen(false)}
      />

      {/* Fixed Taskbar & Start Menu */}
      <Taskbar
        currentLang={currentLang}
        onSetLanguage={handleSetLanguage}
        windows={windows}
        activeWindowId={activeWindowId}
        onOpenWindow={handleOpenWindow}
        onToggleWindow={handleToggleWindow}
        onOpenShutdown={() => setShutdownOpen(true)}
        onToggleClippy={() => setClippyOpen(!clippyOpen)}
        crtEnabled={crtEnabled}
        onToggleCrt={() => setCrtEnabled(!crtEnabled)}
      />
    </div>
  );
}

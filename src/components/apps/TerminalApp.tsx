import React, { useState, useRef, useEffect } from 'react';
import { Language, WindowId } from '../../types/portfolio';
import { TRANSLATIONS } from '../../data/translations';
import { soundFx } from '../../utils/soundEffects';

interface TerminalAppProps {
  currentLang: Language;
  onSetLanguage: (lang: Language) => void;
  onOpenWindow?: (id: WindowId) => void;
}

interface CommandHistoryItem {
  command: string;
  output: string;
  isError?: boolean;
}

export const TerminalApp: React.FC<TerminalAppProps> = ({ 
  currentLang, 
  onSetLanguage, 
  onOpenWindow 
}) => {
  const t = TRANSLATIONS[currentLang];
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<CommandHistoryItem[]>([
    {
      command: 'boot',
      output: `Microsoft(R) Windows 98 MS-DOS Prompt
(C)Copyright Microsoft Corp 1981-1998.

${t.personal.name} - ${t.personal.title}
Active Language: [ ${t.flag} ${t.languageName} ]

Type 'help' to display command list.
Type 'fastcv' to open 1-page resume.
Type 'projects' to browse project catalog.
Type 'lang <id|en|es|ja>' to switch system language.`,
    }
  ]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [commandList, setCommandList] = useState<string[]>([]);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    soundFx.playClick();
    setCommandList(prev => [...prev, trimmed]);
    setHistoryIndex(-1);

    const parts = trimmed.split(' ');
    const mainCmd = parts[0].toLowerCase();
    const subArg = parts[1]?.toLowerCase();

    if (mainCmd === 'clear' || mainCmd === 'cls') {
      setHistory([]);
      setInput('');
      return;
    }

    if (mainCmd === 'lang' || mainCmd === 'language') {
      if (['id', 'en', 'es', 'ja'].includes(subArg)) {
        const nextLang = subArg as Language;
        onSetLanguage(nextLang);
        setHistory(prev => [
          ...prev,
          {
            command: trimmed,
            output: `Language updated to: ${TRANSLATIONS[nextLang].flag} ${TRANSLATIONS[nextLang].languageName}`
          }
        ]);
        setInput('');
        return;
      } else {
        setHistory(prev => [
          ...prev,
          {
            command: trimmed,
            output: `Usage: lang <id|en|es|ja>\nAvailable:\n  - id: Bahasa Indonesia\n  - en: English\n  - es: Español\n  - ja: 日本語`
          }
        ]);
        setInput('');
        return;
      }
    }

    if (mainCmd === 'fastcv' || mainCmd === 'resume' || mainCmd === 'cv') {
      if (onOpenWindow) onOpenWindow('fast-cv');
      setHistory(prev => [
        ...prev,
        { command: trimmed, output: `Opening Fast CV Resume...` }
      ]);
      setInput('');
      return;
    }

    if (mainCmd === 'projects' || mainCmd === 'proj') {
      if (onOpenWindow) onOpenWindow('projects');
      setHistory(prev => [
        ...prev,
        { command: trimmed, output: `Opening Projects Explorer (${t.projects.length} objects found)...` }
      ]);
      setInput('');
      return;
    }

    if (mainCmd === 'skills' || mainCmd === 'device' || mainCmd === 'devicemanager') {
      if (onOpenWindow) onOpenWindow('skills');
      setHistory(prev => [
        ...prev,
        { command: trimmed, output: `Opening Device Manager & Skills Matrix...` }
      ]);
      setInput('');
      return;
    }

    if (mainCmd === 'about' || mainCmd === 'bio') {
      if (onOpenWindow) onOpenWindow('about');
      setHistory(prev => [
        ...prev,
        { command: trimmed, output: `Opening Tentang Mirza (Notepad)...` }
      ]);
      setInput('');
      return;
    }

    if (mainCmd === 'contact' || mainCmd === 'mail' || mainCmd === 'email') {
      if (onOpenWindow) onOpenWindow('contact');
      setHistory(prev => [
        ...prev,
        { command: trimmed, output: `Opening Mail Composer (Contact: ${t.personal.email})...` }
      ]);
      setInput('');
      return;
    }

    if (mainCmd === 'help' || mainCmd === '?') {
      const helpOutput = `Available MS-DOS Commands:
  - fastcv     : Open 1-Page Summary & Print Resume
  - projects   : Open Projects Explorer
  - skills     : Open Device Manager
  - about      : Open Notepad Profile
  - contact    : Open Outlook Mail Composer
  - lang <lng> : Switch language (id, en, es, ja)
  - whoami     : Display developer info
  - date       : Display current system date and time
  - clear/cls  : Clear command line screen
  - exit       : Minimize terminal`;
      setHistory(prev => [
        ...prev,
        { command: trimmed, output: helpOutput }
      ]);
      setInput('');
      return;
    }

    if (mainCmd === 'whoami') {
      setHistory(prev => [
        ...prev,
        {
          command: trimmed,
          output: `User: ${t.personal.name} (${t.personal.handle})\nRole: ${t.personal.title}\nLocation: ${t.personal.location}\nEmail: ${t.personal.email}\nStatus: ${t.personal.status}`
        }
      ]);
      setInput('');
      return;
    }

    if (mainCmd === 'date' || mainCmd === 'time') {
      setHistory(prev => [
        ...prev,
        {
          command: trimmed,
          output: `Current date and time: ${new Date().toLocaleString()}`
        }
      ]);
      setInput('');
      return;
    }

    // Default error
    setHistory(prev => [
      ...prev,
      {
        command: trimmed,
        output: `Bad command or file name: '${trimmed}'. Type 'help' for command list.`,
        isError: true
      }
    ]);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandList.length === 0) return;
      const nextIdx = historyIndex === -1 ? commandList.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIdx);
      setInput(commandList[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex === -1) return;
      const nextIdx = historyIndex + 1;
      if (nextIdx >= commandList.length) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        setHistoryIndex(nextIdx);
        setInput(commandList[nextIdx]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const available = ['help', 'fastcv', 'projects', 'skills', 'whoami', 'contact', 'about', 'clear', 'cls', 'date', 'lang'];
      const matched = available.find(c => c.startsWith(input.toLowerCase()));
      if (matched) {
        setInput(matched);
      }
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="h-full flex flex-col font-mono text-xs p-3 overflow-hidden select-text bg-black text-gray-100"
    >
      {/* Output Stream */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-1">
        {history.map((item, idx) => (
          <div key={idx} className="space-y-0.5">
            {item.command !== 'boot' && (
              <div className="flex items-center gap-1.5 text-gray-400">
                <span>C:\PORTFOLIO&gt;</span>
                <span className="text-white font-bold">{item.command}</span>
              </div>
            )}
            <div className={`whitespace-pre-wrap leading-relaxed ${item.isError ? 'text-red-400' : 'text-gray-200'}`}>
              {item.output}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input Prompt */}
      <div className="flex items-center gap-1.5 pt-2 border-t border-gray-800 mt-1">
        <span className="text-white shrink-0 font-bold">
          C:\PORTFOLIO&gt;
        </span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
          className="flex-1 bg-transparent text-white outline-none border-none p-0 font-mono text-xs"
          placeholder="type 'help' or 'fastcv'..."
        />
        <span className="w-2 h-3.5 bg-white cursor-blink inline-block"></span>
      </div>
    </div>
  );
};

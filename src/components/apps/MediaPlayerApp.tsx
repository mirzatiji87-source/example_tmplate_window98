import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Disc } from 'lucide-react';
import { soundFx } from '../../utils/soundEffects';

interface Track {
  title: string;
  artist: string;
  duration: string;
  bpm: number;
  genre: string;
}

const PLAYLIST: Track[] = [
  { title: "Windows 98 Ambient Symphony", artist: "Mirza Maulana (Synth DSP)", duration: "03:42", bpm: 128, genre: "Classic MIDI" },
  { title: "Distributed System Pulse", artist: "Kernel Studio", duration: "02:55", bpm: 110, genre: "Chiptune" },
  { title: "Dial-Up Moonlight (56kbps)", artist: "W98 Sound System", duration: "04:10", bpm: 95, genre: "Retro Wave" },
  { title: "Clean Code & Fast Latency", artist: "Dev Collective", duration: "03:15", bpm: 135, genre: "Electronic" },
];

export const MediaPlayerApp: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(25);
  const [volume, setVolume] = useState(80);
  const [muted, setMuted] = useState(false);
  const [eqBars, setEqBars] = useState<number[]>([40, 65, 80, 50, 70, 90, 45, 60, 75, 30, 85, 95]);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setProgress((prev) => (prev >= 100 ? 0 : prev + 1));
        setEqBars(prev => prev.map(() => Math.floor(Math.random() * 80) + 15));
      }, 300);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      setEqBars(prev => prev.map(v => Math.max(10, v * 0.7)));
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying]);

  const togglePlay = () => {
    soundFx.playClick();
    if (!isPlaying) {
      soundFx.playStartup();
    }
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    soundFx.playClick();
    setCurrentTrackIndex((prev) => (prev + 1) % PLAYLIST.length);
    setProgress(0);
  };

  const handlePrev = () => {
    soundFx.playClick();
    setCurrentTrackIndex((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length);
    setProgress(0);
  };

  const currentTrack = PLAYLIST[currentTrackIndex];

  return (
    <div className="flex flex-col h-full bg-[#c0c0c0] text-black select-none text-xs p-2.5 font-sans">
      {/* Visualizer Display Panel */}
      <div className="bg-black p-2.5 border-t-2 border-l-2 border-[#808080] border-r-2 border-b-2 border-white mb-2 font-mono">
        <div className="flex items-center justify-between text-[11px] mb-1.5 text-green-400">
          <span className="font-bold flex items-center gap-1.5">
            <Disc className={`w-3.5 h-3.5 text-green-400 ${isPlaying ? 'animate-spin' : ''}`} />
            {isPlaying ? 'PLAYING [STEREO 44.1kHz]' : 'STOPPED'}
          </span>
          <span className="text-yellow-300">128 KBPS</span>
        </div>

        <div className="text-sm font-bold text-white mb-0.5 truncate">
          {currentTrack.title}
        </div>
        <div className="text-xs text-gray-400 mb-2">
          {currentTrack.artist} • <span className="text-green-300">{currentTrack.genre}</span>
        </div>

        {/* 12-Band Spectrum EQ Bars */}
        <div className="h-12 bg-gray-950 p-1 flex items-end justify-between gap-1 border border-gray-800">
          {eqBars.map((height, i) => (
            <div key={i} className="flex-1 bg-gray-900 h-full flex flex-col justify-end">
              <div
                style={{ height: `${height}%` }}
                className="w-full bg-[#000080] transition-all duration-150"
              ></div>
            </div>
          ))}
        </div>

        {/* Track Progress Slider */}
        <div className="mt-2 flex items-center gap-2 text-[10px] text-gray-300">
          <span>01:14</span>
          <div className="flex-1 h-2 bg-gray-800 border border-gray-600">
            <div
              style={{ width: `${progress}%` }}
              className="h-full bg-blue-600 transition-all duration-300"
            ></div>
          </div>
          <span>{currentTrack.duration}</span>
        </div>
      </div>

      {/* Media Controls Bar */}
      <div className="flex items-center justify-between gap-2 p-1.5 bg-[#d4d0c8] border-t border-l border-white border-r border-b border-[#808080] mb-2">
        <div className="flex items-center gap-1">
          <button
            onClick={handlePrev}
            className="px-2 py-1 bg-[#c0c0c0] hover:bg-gray-200 border-2 border-t-white border-l-white border-r-black border-b-black active:border-t-black active:border-l-black active:border-r-white active:border-b-white"
          >
            <SkipBack className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={togglePlay}
            className="px-3 py-1 bg-[#c0c0c0] hover:bg-gray-200 border-2 border-t-white border-l-white border-r-black border-b-black font-bold text-xs flex items-center gap-1 active:border-t-black active:border-l-black active:border-r-white active:border-b-white"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5 fill-black" /> : <Play className="w-3.5 h-3.5 fill-black" />}
            <span>{isPlaying ? 'PAUSE' : 'PLAY'}</span>
          </button>
          <button
            onClick={handleNext}
            className="px-2 py-1 bg-[#c0c0c0] hover:bg-gray-200 border-2 border-t-white border-l-white border-r-black border-b-black active:border-t-black active:border-l-black active:border-r-white active:border-b-white"
          >
            <SkipForward className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Volume */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setMuted(!muted)}
            className="text-black hover:text-gray-700"
          >
            {muted ? <VolumeX className="w-4 h-4 text-red-600" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <input
            type="range"
            min="0"
            max="100"
            value={muted ? 0 : volume}
            onChange={(e) => { setVolume(Number(e.target.value)); setMuted(false); }}
            className="w-16 h-1 accent-[#000080]"
          />
        </div>
      </div>

      {/* Playlist view */}
      <div className="flex-1 bg-white p-2 border-t-2 border-l-2 border-[#808080] border-r-2 border-b-2 border-white overflow-y-auto">
        <div className="text-[10px] font-bold text-gray-700 mb-1 pb-0.5 border-b border-gray-300 uppercase">
          Track Queue ({PLAYLIST.length} Tracks)
        </div>
        <div className="space-y-0.5">
          {PLAYLIST.map((t, idx) => (
            <div
              key={idx}
              onClick={() => {
                soundFx.playClick();
                setCurrentTrackIndex(idx);
                setIsPlaying(true);
              }}
              className={`flex items-center justify-between px-1.5 py-1 cursor-pointer text-xs ${
                currentTrackIndex === idx
                  ? 'bg-[#000080] text-white font-bold'
                  : 'hover:bg-gray-100 text-black'
              }`}
            >
              <div className="flex items-center gap-1.5 truncate">
                <span className="text-[10px] font-mono opacity-80">{idx + 1}.</span>
                <span className="truncate">{t.title}</span>
              </div>
              <span className="text-[10px] font-mono opacity-80 ml-2 shrink-0">{t.duration}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

import React from 'react';

export type RetroIconType = 
  | 'fast-cv'
  | 'projects'
  | 'skills'
  | 'terminal'
  | 'about'
  | 'contact'
  | 'media-player'
  | 'my-computer'
  | 'network'
  | 'recycle-bin'
  | 'clippy'
  | 'win98-flag'
  | 'avatar'
  | 'logo-gallery';

interface RetroIconProps {
  name: RetroIconType | string;
  size?: number;
  className?: string;
  animate?: boolean;
}

export const RetroIcon: React.FC<RetroIconProps> = ({ 
  name, 
  size = 32, 
  className = '',
  animate = false 
}) => {
  switch (name) {
    case 'fast-cv':
      return (
        <svg 
          width={size} 
          height={size} 
          viewBox="0 0 32 32" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className={`drop-shadow-sm ${className}`}
        >
          {/* Document Base */}
          <rect x="4" y="2" width="20" height="26" fill="#FFFFFF" stroke="#000000" strokeWidth="1" />
          <polygon points="18,2 24,8 18,8" fill="#D4D0C8" stroke="#000000" strokeWidth="0.8" />
          {/* Top Blue Header */}
          <rect x="6" y="4" width="10" height="3" fill="#000080" />
          {/* Text lines */}
          <rect x="6" y="10" width="14" height="1.5" fill="#333333" />
          <rect x="6" y="13" width="16" height="1.5" fill="#555555" />
          <rect x="6" y="16" width="13" height="1.5" fill="#555555" />
          <rect x="6" y="19" width="15" height="1.5" fill="#555555" />
          <rect x="6" y="22" width="11" height="1.5" fill="#555555" />
          {/* Golden Seal / Star on bottom right */}
          <circle cx="21" cy="22" r="5" fill="#FFD700" stroke="#B8860B" strokeWidth="1" />
          <path d="M21 18.5 L22.2 21 L25 21.3 L23 23 L23.5 25.5 L21 24.2 L18.5 25.5 L19 23 L17 21.3 L19.8 21 Z" fill="#FFFFFF" />
          {/* 3D Bevel highlight */}
          <line x1="4" y1="2" x2="24" y2="2" stroke="#FFFFFF" strokeWidth="1" opacity="0.8" />
          <line x1="4" y1="2" x2="4" y2="28" stroke="#FFFFFF" strokeWidth="1" opacity="0.8" />
        </svg>
      );

    case 'projects':
      return (
        <svg 
          width={size} 
          height={size} 
          viewBox="0 0 32 32" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className={`drop-shadow-sm ${className}`}
        >
          {/* Folder Back Tab */}
          <path d="M3 7 L12 7 L15 10 L28 10 L28 25 L3 25 Z" fill="#D49B00" stroke="#000000" strokeWidth="1" />
          {/* Folder Sheet inside */}
          <rect x="6" y="9" width="18" height="12" fill="#FFFFFF" stroke="#000000" strokeWidth="0.8" />
          <line x1="8" y1="12" x2="18" y2="12" stroke="#000080" strokeWidth="1.2" />
          <line x1="8" y1="15" x2="20" y2="15" stroke="#888888" strokeWidth="1" />
          <line x1="8" y1="18" x2="16" y2="18" stroke="#888888" strokeWidth="1" />
          {/* Folder Front Flap */}
          <path d="M2 12 L14 12 L17 15 L30 15 L28 27 L2 27 Z" fill="#FFC836" stroke="#000000" strokeWidth="1" />
          {/* 3.5 Floppy / Project Disk Badge in front */}
          <rect x="15" y="16" width="13" height="11" fill="#000080" stroke="#000000" strokeWidth="0.8" rx="1" />
          <rect x="17" y="17" width="9" height="4" fill="#FFFFFF" />
          <rect x="23" y="18" width="2" height="2" fill="#FF0000" />
          <circle cx="21.5" cy="23.5" r="1.5" fill="#C0C0C0" stroke="#333" strokeWidth="0.5" />
          {/* Highlights */}
          <line x1="3" y1="13" x2="13" y2="13" stroke="#FFE999" strokeWidth="1" />
        </svg>
      );

    case 'skills':
      return (
        <svg 
          width={size} 
          height={size} 
          viewBox="0 0 32 32" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className={`drop-shadow-sm ${className}`}
        >
          {/* Motherboard Green Circuit Base */}
          <rect x="5" y="5" width="22" height="22" fill="#005A36" stroke="#000000" strokeWidth="1" rx="1" />
          {/* Gold PCB Pins Top/Bottom/Left/Right */}
          <rect x="8" y="2" width="2" height="3" fill="#D4AF37" stroke="#000" strokeWidth="0.5" />
          <rect x="12" y="2" width="2" height="3" fill="#D4AF37" stroke="#000" strokeWidth="0.5" />
          <rect x="18" y="2" width="2" height="3" fill="#D4AF37" stroke="#000" strokeWidth="0.5" />
          <rect x="22" y="2" width="2" height="3" fill="#D4AF37" stroke="#000" strokeWidth="0.5" />

          <rect x="8" y="27" width="2" height="3" fill="#D4AF37" stroke="#000" strokeWidth="0.5" />
          <rect x="12" y="27" width="2" height="3" fill="#D4AF37" stroke="#000" strokeWidth="0.5" />
          <rect x="18" y="27" width="2" height="3" fill="#D4AF37" stroke="#000" strokeWidth="0.5" />
          <rect x="22" y="27" width="2" height="3" fill="#D4AF37" stroke="#000" strokeWidth="0.5" />

          <rect x="2" y="9" width="3" height="2" fill="#D4AF37" stroke="#000" strokeWidth="0.5" />
          <rect x="2" y="14" width="3" height="2" fill="#D4AF37" stroke="#000" strokeWidth="0.5" />
          <rect x="2" y="20" width="3" height="2" fill="#D4AF37" stroke="#000" strokeWidth="0.5" />

          <rect x="27" y="9" width="3" height="2" fill="#D4AF37" stroke="#000" strokeWidth="0.5" />
          <rect x="27" y="14" width="3" height="2" fill="#D4AF37" stroke="#000" strokeWidth="0.5" />
          <rect x="27" y="20" width="3" height="2" fill="#D4AF37" stroke="#000" strokeWidth="0.5" />

          {/* Central Ceramic CPU Core */}
          <rect x="9" y="9" width="14" height="14" fill="#303030" stroke="#D4D0C8" strokeWidth="1" />
          <rect x="11" y="11" width="10" height="10" fill="#008080" />
          {/* Gold Core Die */}
          <rect x="13" y="13" width="6" height="6" fill="#FFE066" stroke="#B8860B" strokeWidth="0.6" />
          {/* Status LED */}
          <circle cx="23" cy="9" r="1.5" fill="#00FF66" stroke="#000" strokeWidth="0.5" />
        </svg>
      );

    case 'terminal':
      return (
        <svg 
          width={size} 
          height={size} 
          viewBox="0 0 32 32" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className={`drop-shadow-sm ${className}`}
        >
          {/* Classic Beige CRT Bezel */}
          <rect x="3" y="4" width="26" height="21" fill="#D4D0C8" stroke="#000000" strokeWidth="1" rx="2" />
          <line x1="3" y1="4" x2="29" y2="4" stroke="#FFFFFF" strokeWidth="1" />
          <line x1="3" y1="4" x2="3" y2="25" stroke="#FFFFFF" strokeWidth="1" />
          <line x1="29" y1="4" x2="29" y2="25" stroke="#808080" strokeWidth="1" />
          <line x1="3" y1="25" x2="29" y2="25" stroke="#808080" strokeWidth="1" />
          
          {/* Black Glass Screen */}
          <rect x="6" y="7" width="20" height="15" fill="#000000" stroke="#808080" strokeWidth="0.8" rx="1" />
          {/* MS-DOS Prompt prompt `C:\>` in neon green / white */}
          <text x="8" y="14" fill="#00FF66" fontSize="5" fontFamily="monospace" fontWeight="bold">C:\&gt;</text>
          {/* Blinking Cursor */}
          <rect x="17" y="10" width="3" height="4.5" fill="#00FF66" />
          {/* Monitor Stand Base */}
          <path d="M12 25 L10 28 L22 28 L20 25 Z" fill="#B0ACA5" stroke="#000000" strokeWidth="1" />
        </svg>
      );

    case 'about':
      return (
        <svg 
          width={size} 
          height={size} 
          viewBox="0 0 32 32" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className={`drop-shadow-sm ${className}`}
        >
          {/* Spiral Notepad Base */}
          <rect x="5" y="4" width="21" height="24" fill="#FFFFFF" stroke="#000000" strokeWidth="1" rx="1" />
          {/* Notepad Blue Spiral Binding at Top */}
          <rect x="5" y="4" width="21" height="5" fill="#000080" />
          <circle cx="8" cy="6.5" r="1" fill="#FFFFFF" />
          <circle cx="12" cy="6.5" r="1" fill="#FFFFFF" />
          <circle cx="16" cy="6.5" r="1" fill="#FFFFFF" />
          <circle cx="20" cy="6.5" r="1" fill="#FFFFFF" />
          {/* Ruled lines */}
          <line x1="8" y1="12" x2="23" y2="12" stroke="#A0C0E0" strokeWidth="1" />
          <line x1="8" y1="15" x2="23" y2="15" stroke="#A0C0E0" strokeWidth="1" />
          <line x1="8" y1="18" x2="23" y2="18" stroke="#A0C0E0" strokeWidth="1" />
          <line x1="8" y1="21" x2="23" y2="21" stroke="#A0C0E0" strokeWidth="1" />
          <line x1="8" y1="24" x2="18" y2="24" stroke="#A0C0E0" strokeWidth="1" />
          {/* Yellow Pencil Overlaid */}
          <g transform="rotate(-30 20 20)">
            <rect x="18" y="10" width="4" height="15" fill="#FFC836" stroke="#000000" strokeWidth="0.8" />
            <polygon points="18,25 22,25 20,29" fill="#F0C080" stroke="#000000" strokeWidth="0.8" />
            <polygon points="19.5,28 20.5,28 20,29" fill="#000000" />
            <rect x="18" y="8" width="4" height="2" fill="#FF6688" stroke="#000000" strokeWidth="0.8" />
          </g>
        </svg>
      );

    case 'contact':
      return (
        <svg 
          width={size} 
          height={size} 
          viewBox="0 0 32 32" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className={`drop-shadow-sm ${className}`}
        >
          {/* White Envelope Base */}
          <rect x="3" y="7" width="26" height="18" fill="#FFFFFF" stroke="#000000" strokeWidth="1" rx="1" />
          {/* Airmail Border Stripes */}
          <path d="M3 7 L7 7 L5 9 L3 9 Z" fill="#000080" />
          <path d="M9 7 L13 7 L11 9 L7 9 Z" fill="#FF0000" />
          <path d="M15 7 L19 7 L17 9 L13 9 Z" fill="#000080" />
          <path d="M21 7 L25 7 L23 9 L19 9 Z" fill="#FF0000" />
          {/* Envelope Flap Lines */}
          <polyline points="3,9 16,19 29,9" stroke="#808080" strokeWidth="1.2" fill="none" />
          <line x1="3" y1="25" x2="12" y2="17" stroke="#B0B0B0" strokeWidth="1" />
          <line x1="29" y1="25" x2="20" y2="17" stroke="#B0B0B0" strokeWidth="1" />
          {/* Red Stamp on Top-Right */}
          <rect x="22" y="10" width="5" height="6" fill="#FFE5E5" stroke="#FF0000" strokeWidth="0.8" />
          <circle cx="24.5" cy="13" r="1.5" fill="#FF0000" />
          {/* Speed Wings / Dial-up Sparkle */}
          <path d="M14 18 L18 18 L16 23 Z" fill="#FFCC00" stroke="#000" strokeWidth="0.5" />
        </svg>
      );

    case 'media-player':
      return (
        <svg 
          width={size} 
          height={size} 
          viewBox="0 0 32 32" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className={`drop-shadow-sm ${className}`}
        >
          {/* Compact Disc Case / Disc */}
          <circle cx="16" cy="16" r="13" fill="#E8E8E8" stroke="#000000" strokeWidth="1" />
          {/* Rainbow Spectral Refraction Rings */}
          <circle cx="16" cy="16" r="10" fill="none" stroke="#80E0FF" strokeWidth="1.5" opacity="0.8" />
          <circle cx="16" cy="16" r="8" fill="none" stroke="#FF80DF" strokeWidth="1.5" opacity="0.8" />
          <circle cx="16" cy="16" r="6" fill="none" stroke="#FFE066" strokeWidth="1.5" opacity="0.8" />
          {/* CD Spindle Hole */}
          <circle cx="16" cy="16" r="4.5" fill="#C0C0C0" stroke="#000000" strokeWidth="1" />
          <circle cx="16" cy="16" r="2" fill="#FFFFFF" stroke="#000000" strokeWidth="1" />
          {/* Play Arrow in Corner */}
          <polygon points="21,21 28,25 21,29" fill="#000080" stroke="#FFFFFF" strokeWidth="0.8" />
        </svg>
      );

    case 'clippy':
      return (
        <svg 
          width={size} 
          height={size} 
          viewBox="0 0 36 36" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className={`${animate ? 'animate-bounce' : ''} ${className}`}
        >
          <defs>
            {/* Metallic Silver Paperclip Gradient */}
            <linearGradient id="clippyMetal" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="30%" stopColor="#C0C0C0" />
              <stop offset="70%" stopColor="#808080" />
              <stop offset="100%" stopColor="#404040" />
            </linearGradient>
            <filter id="clippyGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="1" dy="1" stdDeviation="1" floodColor="#000000" floodOpacity="0.4" />
            </filter>
          </defs>

          {/* Paperclip Outer Loop */}
          <path 
            d="M 12 30 C 6 30 6 12 12 6 C 18 0 26 2 26 12 L 26 28 C 26 33 21 34 18 34 C 13 34 11 31 11 26 L 11 11 C 11 8 13 7 15 7 C 18 7 19 8 19 12 L 19 25" 
            stroke="url(#clippyMetal)" 
            strokeWidth="3.2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            fill="none"
            filter="url(#clippyGlow)"
          />

          {/* Paperclip Highlight Wire */}
          <path 
            d="M 12 30 C 6 30 6 12 12 6 C 18 0 26 2 26 12 L 26 28 C 26 33 21 34 18 34 C 13 34 11 31 11 26 L 11 11 C 11 8 13 7 15 7 C 18 7 19 8 19 12 L 19 25" 
            stroke="#FFFFFF" 
            strokeWidth="1" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            fill="none"
            opacity="0.7"
          />

          {/* Left Googly Eye */}
          <ellipse cx="14" cy="11" rx="4.2" ry="5.5" fill="#FFFFFF" stroke="#000000" strokeWidth="1.2" />
          <circle cx="14.5" cy="11.5" r="2.2" fill="#000000" />
          <circle cx="13.5" cy="10" r="1" fill="#FFFFFF" />

          {/* Right Googly Eye */}
          <ellipse cx="23" cy="11" rx="4.2" ry="5.5" fill="#FFFFFF" stroke="#000000" strokeWidth="1.2" />
          <circle cx="22.5" cy="11.5" r="2.2" fill="#000000" />
          <circle cx="21.5" cy="10" r="1" fill="#FFFFFF" />

          {/* Expressive Eyebrows */}
          <path d="M 10 5.5 Q 14 3.5 17 5.5" stroke="#000000" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          <path d="M 20 5.5 Q 23 3.5 27 5.5" stroke="#000000" strokeWidth="1.6" strokeLinecap="round" fill="none" />

          {/* Smile / Mouth */}
          <path d="M 16 19 Q 18.5 22 21 19" stroke="#000000" strokeWidth="1.4" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'win98-flag':
      return (
        <svg 
          width={size} 
          height={size} 
          viewBox="0 0 32 32" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className={`drop-shadow-sm ${className}`}
        >
          {/* Classic Wavy 4-Color Windows Flag */}
          {/* Red Top-Left */}
          <path d="M 5 6 Q 10 4 14 7 L 14 15 Q 10 12 5 14 Z" fill="#FF1E00" stroke="#000" strokeWidth="0.8" />
          {/* Green Top-Right */}
          <path d="M 16 7 Q 21 10 26 7 L 26 15 Q 21 18 16 15 Z" fill="#00D000" stroke="#000" strokeWidth="0.8" />
          {/* Blue Bottom-Left */}
          <path d="M 5 16 Q 10 14 14 17 L 14 25 Q 10 22 5 24 Z" fill="#0055FF" stroke="#000" strokeWidth="0.8" />
          {/* Yellow Bottom-Right */}
          <path d="M 16 17 Q 21 20 26 17 L 26 25 Q 21 28 16 25 Z" fill="#FFCC00" stroke="#000" strokeWidth="0.8" />
          {/* Trailing Windows Pixel Tails */}
          <rect x="2" y="8" width="2" height="2" fill="#FF1E00" />
          <rect x="1" y="11" width="1.5" height="1.5" fill="#FF1E00" />
          <rect x="2" y="18" width="2" height="2" fill="#0055FF" />
          <rect x="1" y="21" width="1.5" height="1.5" fill="#0055FF" />
        </svg>
      );

    case 'my-computer':
      return (
        <svg 
          width={size} 
          height={size} 
          viewBox="0 0 32 32" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className={`drop-shadow-sm ${className}`}
        >
          {/* Desktop CRT Monitor */}
          <rect x="4" y="3" width="24" height="18" fill="#D4D0C8" stroke="#000000" strokeWidth="1" rx="1" />
          <rect x="7" y="5" width="18" height="13" fill="#008080" stroke="#000000" strokeWidth="0.8" />
          {/* Inner blue screen shine */}
          <polygon points="7,5 15,5 7,13" fill="#20B2AA" opacity="0.6" />
          {/* Stand */}
          <rect x="13" y="21" width="6" height="3" fill="#B0ACA5" stroke="#000000" strokeWidth="0.8" />
          <rect x="9" y="24" width="14" height="2" fill="#D4D0C8" stroke="#000000" strokeWidth="0.8" />
          {/* Horizontal Desktop Case / Tower */}
          <rect x="2" y="26" width="28" height="5" fill="#D4D0C8" stroke="#000000" strokeWidth="1" />
          <rect x="5" y="28" width="8" height="1.5" fill="#333333" />
          <circle cx="25" cy="28.5" r="1" fill="#00FF66" />
        </svg>
      );

    case 'avatar':
    case 'logo-gallery':
      return (
        <svg 
          width={size} 
          height={size} 
          viewBox="0 0 32 32" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className={`drop-shadow-sm ${className}`}
        >
          {/* Gold Framed Pixel Badge */}
          <rect x="2" y="2" width="28" height="28" fill="#000080" stroke="#FFD700" strokeWidth="1.5" rx="2" />
          <rect x="4" y="4" width="24" height="24" fill="#004080" />
          {/* Pixel Developer Face */}
          {/* Hair */}
          <rect x="9" y="7" width="14" height="5" fill="#2A1B0E" />
          <rect x="8" y="9" width="3" height="6" fill="#2A1B0E" />
          <rect x="21" y="9" width="3" height="6" fill="#2A1B0E" />
          {/* Face Skin */}
          <rect x="10" y="11" width="12" height="10" fill="#FDDFB8" />
          {/* Eyes with Glasses */}
          <rect x="10" y="13" width="5" height="4" fill="#FFFFFF" stroke="#000000" strokeWidth="0.8" />
          <rect x="17" y="13" width="5" height="4" fill="#FFFFFF" stroke="#000000" strokeWidth="0.8" />
          <line x1="15" y1="15" x2="17" y2="15" stroke="#000000" strokeWidth="0.8" />
          <circle cx="12.5" cy="15" r="1" fill="#000080" />
          <circle cx="19.5" cy="15" r="1" fill="#000080" />
          {/* Smile */}
          <rect x="14" y="18" width="4" height="1" fill="#C0504D" />
          {/* Blue Polo Shirt */}
          <path d="M 6 27 L 11 22 L 21 22 L 26 27 Z" fill="#00B0FF" stroke="#000080" strokeWidth="0.8" />
          <polygon points="14,22 16,25 18,22" fill="#FFFFFF" />
        </svg>
      );

    default:
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="4" y="4" width="24" height="24" fill="#FFFFFF" stroke="#000" strokeWidth="1" />
          <rect x="6" y="6" width="20" height="4" fill="#000080" />
          <line x1="8" y1="14" x2="24" y2="14" stroke="#555" strokeWidth="1" />
          <line x1="8" y1="18" x2="20" y2="18" stroke="#555" strokeWidth="1" />
        </svg>
      );
  }
};

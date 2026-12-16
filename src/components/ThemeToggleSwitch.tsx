import React from 'react';

interface ThemeToggleSwitchProps {
  isDark: boolean;
  onToggle: () => void;
}

export function ThemeToggleSwitch({isDark, onToggle}: ThemeToggleSwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      onClick={onToggle}
      aria-label={
        isDark
          ? 'Dark Mode চালু আছে, Light Mode চালু করতে ক্লিক করুন'
          : 'Light Mode চালু আছে, Dark Mode চালু করতে ক্লিক করুন'
      }
      title={isDark ? 'Light Mode চালু করুন' : 'Dark Mode চালু করুন'}
      className={`group relative inline-flex items-center p-[5px] rounded-full shrink-0 cursor-pointer select-none transition-all duration-500 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 ${
        isDark
          ? 'bg-[#14171f] border border-white/[0.06] shadow-[-4px_-4px_10px_rgba(255,255,255,0.05),5px_5px_12px_rgba(0,0,0,0.85)] hover:shadow-[-5px_-5px_12px_rgba(255,255,255,0.07),6px_6px_14px_rgba(0,0,0,0.9)] focus-visible:outline-white'
          : 'bg-[#eef2f7] border border-white/80 shadow-[-5px_-5px_10px_rgba(255,255,255,0.95),5px_5px_12px_rgba(163,177,198,0.45)] hover:shadow-[-6px_-6px_12px_rgba(255,255,255,1),6px_6px_14px_rgba(163,177,198,0.52)] focus-visible:outline-blue-600'
      }`}
    >
      {/* Recessed Neumorphic Inner Track */}
      <span
        className={`relative inline-flex items-center w-[84px] h-[36px] sm:w-[92px] sm:h-[40px] rounded-full overflow-hidden transition-all duration-500 ${
          isDark
            ? 'bg-[#1a202c] shadow-[inset_3px_4px_8px_rgba(0,0,0,0.82),inset_-2px_-2px_5px_rgba(255,255,255,0.08)]'
            : 'bg-[#3ca4f4] shadow-[inset_3px_4px_7px_rgba(15,64,116,0.36),inset_-2px_-3px_6px_rgba(255,255,255,0.4)]'
        }`}
      >
        {/* Day Sky Backdrop: concentric halos + layered clouds */}
        <span
          aria-hidden="true"
          className={`absolute inset-0 transition-opacity duration-500 ${
            isDark ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <span className="absolute -left-5 -top-6 w-20 h-20 rounded-full bg-white/15" />
          <span className="absolute -left-2 -top-7 w-28 h-28 rounded-full bg-white/10" />
          <span className="absolute left-2 -top-8 w-36 h-36 rounded-full bg-white/10" />

          <svg
            viewBox="0 0 96 44"
            className={`absolute inset-0 w-full h-full transition-transform duration-500 ${
              isDark ? 'translate-y-4' : 'translate-y-0'
            }`}
            fill="none"
          >
            <path
              d="M28 44 C30 37, 38 35, 43 38 C46 31, 56 30, 61 35 C65 25, 78 24, 83 31 C88 26, 97 29, 98 37 L98 44 Z"
              fill="#d9eefc"
            />
            <path
              d="M35 44 C38 39, 45 38, 49 41 C53 34, 63 34, 67 39 C72 31, 83 31, 88 37 C92 33, 98 36, 98 44 Z"
              fill="#ffffff"
            />
          </svg>
        </span>

        {/* Night Sky Backdrop: concentric moon arcs + twinkling stars */}
        <span
          aria-hidden="true"
          className={`absolute inset-0 transition-opacity duration-500 ${
            isDark ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <span className="absolute -right-4 -top-6 w-20 h-20 rounded-full bg-white/[0.08]" />
          <span className="absolute -right-2 -top-7 w-28 h-28 rounded-full bg-white/[0.06]" />
          <span className="absolute right-0 -top-8 w-36 h-36 rounded-full bg-white/[0.04]" />

          <svg
            viewBox="0 0 96 44"
            className={`absolute inset-0 w-full h-full transition-transform duration-500 ${
              isDark ? 'translate-y-0' : '-translate-y-4'
            }`}
            fill="none"
          >
            {/* Four-point sparkle stars */}
            <path
              d="M21 9 L22.2 12.2 L25.4 13.4 L22.2 14.6 L21 17.8 L19.8 14.6 L16.6 13.4 L19.8 12.2 Z"
              fill="#ffffff"
            />
            <path
              d="M42 29 L42.9 31.3 L45.2 32.2 L42.9 33.1 L42 35.4 L41.1 33.1 L38.8 32.2 L41.1 31.3 Z"
              fill="#ffffff"
            />
            <path
              d="M47 10 L47.7 11.7 L49.4 12.4 L47.7 13.1 L47 14.8 L46.3 13.1 L44.6 12.4 L46.3 11.7 Z"
              fill="#e2e8f0"
            />
            {/* Small star dots */}
            <circle cx="12" cy="22" r="1.2" fill="#ffffff" />
            <circle cx="19" cy="31" r="1.7" fill="#ffffff" />
            <circle cx="29" cy="21" r="1.1" fill="#e2e8f0" />
            <circle cx="34" cy="12" r="1.1" fill="#cbd5e1" />
            <circle cx="39" cy="22" r="1.6" fill="#ffffff" />
          </svg>
        </span>

        {/* Sliding Neumorphic Sun / Cratered Moon Orb */}
        <span
          aria-hidden="true"
          className={`relative z-10 ml-[4px] w-[28px] h-[28px] sm:w-[32px] sm:h-[32px] rounded-full transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
            isDark ? 'translate-x-[48px] sm:translate-x-[52px]' : 'translate-x-0'
          }`}
        >
          {/* Golden Neumorphic Sun */}
          <span
            className={`absolute inset-0 rounded-full bg-gradient-to-br from-[#ffe259] via-[#ffd026] to-[#f4a809] shadow-[3px_3px_7px_rgba(12,48,96,0.34),-2px_-2px_5px_rgba(255,255,255,0.45),inset_2px_2px_4px_rgba(255,255,255,0.68),inset_-2px_-2px_4px_rgba(194,109,0,0.3)] transition-opacity duration-300 ${
              isDark ? 'opacity-0' : 'opacity-100'
            }`}
          />

          {/* Cratered Silver Neumorphic Moon */}
          <span
            className={`absolute inset-0 rounded-full bg-gradient-to-br from-[#f1f5f9] via-[#dce3ec] to-[#bcc6d4] shadow-[3px_3px_8px_rgba(0,0,0,0.6),-2px_-2px_5px_rgba(255,255,255,0.16),inset_2px_2px_4px_rgba(255,255,255,0.85),inset_-2px_-2px_4px_rgba(71,85,105,0.3)] transition-opacity duration-300 ${
              isDark ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <span className="absolute left-[5px] top-[9px] sm:left-[6px] sm:top-[11px] w-[8px] h-[8px] sm:w-[9px] sm:h-[9px] rounded-full bg-[#9aa5b5]/70 shadow-[inset_1px_1px_2px_rgba(15,23,42,0.4),inset_-1px_-1px_1px_rgba(255,255,255,0.35)]" />
            <span className="absolute right-[7px] top-[4px] sm:right-[8px] sm:top-[5px] w-[5px] h-[5px] rounded-full bg-[#9aa5b5]/65 shadow-[inset_1px_1px_1px_rgba(15,23,42,0.35)]" />
            <span className="absolute right-[5px] bottom-[5px] sm:right-[6px] sm:bottom-[6px] w-[6px] h-[6px] sm:w-[7px] sm:h-[7px] rounded-full bg-[#9aa5b5]/70 shadow-[inset_1px_1px_2px_rgba(15,23,42,0.4),inset_-1px_-1px_1px_rgba(255,255,255,0.35)]" />
          </span>
        </span>
      </span>
    </button>
  );
}

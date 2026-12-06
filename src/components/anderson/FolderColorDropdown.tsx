import { useState, useRef, useEffect } from 'react';
import { useTheme, FOLDER_THEMES, FolderColorKey } from '@/context/ThemeContext';

export function FolderColorDropdown() {
  const { folderColor, setFolderColor } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentTheme = FOLDER_THEMES[folderColor] || FOLDER_THEMES.blue;

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      {/* Dropdown trigger button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label="Change folder uniform color"
        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-black/10 dark:border-white/15 bg-white/80 dark:bg-[#18181b]/90 backdrop-blur-md text-[#0c0407] dark:text-[#f3f3f3] text-[12.5px] font-medium shadow-xs hover:border-black/25 dark:hover:border-white/30 transition-all select-none cursor-pointer h-[34px]"
      >
        <span
          className="w-3.5 h-3.5 rounded-full shrink-0 shadow-2xs border border-black/10 dark:border-white/20"
          style={{ background: currentTheme.dotColor }}
        />
        <span className="hidden sm:inline-block max-w-[130px] truncate">
          {currentTheme.name}
        </span>
        <svg
          className={`w-3 h-3 text-black/50 dark:text-white/50 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
          viewBox="0 0 10 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M1 1L5 5L9 1" />
        </svg>
      </button>

      {/* Dropdown menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-white dark:bg-[#18181b] border border-black/10 dark:border-white/10 shadow-xl py-2 z-50 text-[13px] animate-in fade-in zoom-in-95 duration-150">
          <div className="px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-black/40 dark:text-white/40 border-b border-black/5 dark:border-white/5 mb-1">
            Uniform Folder Palette (Light & Dark)
          </div>
          {(Object.keys(FOLDER_THEMES) as FolderColorKey[]).map((key) => {
            const item = FOLDER_THEMES[key];
            const isSelected = folderColor === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setFolderColor(key);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2 text-left hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer ${
                  isSelected
                    ? 'font-semibold text-black dark:text-white bg-black/5 dark:bg-white/5'
                    : 'font-normal text-black/80 dark:text-white/80'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="w-3.5 h-3.5 rounded-full shrink-0 shadow-2xs border border-black/10 dark:border-white/20"
                    style={{ background: item.dotColor }}
                  />
                  <div className="flex flex-col min-w-0">
                    <span className="truncate">{item.name}</span>
                    <span className="text-[10px] text-black/40 dark:text-white/40 truncate">
                      {item.tagline}
                    </span>
                  </div>
                </div>
                {item.badge && (
                  <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 shrink-0 ml-2">
                    {item.badge}
                  </span>
                )}
                {isSelected && !item.badge && (
                  <svg
                    className="w-3.5 h-3.5 text-black dark:text-white shrink-0 ml-2"
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M2 6L5 9L10 3" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

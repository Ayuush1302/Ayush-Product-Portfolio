import { andersonData } from '@/data/anderson';

export function SidebarProfile() {
  const { name, heading, portrait, rating, socials } = andersonData;

  return (
    <aside
      aria-label="Author Profile"
      className="w-full md:w-[220px] lg:w-[250px] shrink-0 bg-[#f2f2f2] dark:bg-[#18181b] rounded-[16px] p-5 sm:p-6 lg:p-[24px_18px_20px] flex flex-col items-center text-center select-none justify-between self-stretch min-h-[520px] lg:h-[calc(100vh-40px)] lg:sticky lg:top-5 transition-colors duration-300 border border-transparent dark:border-white/5"
    >
      {/* Top Section: Portrait & Headline */}
      <div className="flex flex-col items-center w-full">
        {/* 1. Portrait Headshot (capsule pill) */}
        <div className="w-[110px] sm:w-[130px] lg:w-[145px] h-[150px] sm:h-[175px] lg:h-[195px] rounded-[999px] overflow-hidden bg-stone-200 dark:bg-stone-800 shrink-0 shadow-2xs">
          <img
            src={portrait}
            alt={name}
            className="w-full h-full object-cover object-top"
            loading="eager"
          />
        </div>

        {/* 2. Headline */}
        <div className="mt-4 lg:mt-4.5 px-1">
          <h1 className="font-semibold text-[15px] sm:text-[17px] lg:text-[18px] leading-[1.26] text-[#0c0407] dark:text-[#f3f3f3] tracking-[-0.025em] whitespace-pre-line">
            {heading}
          </h1>
        </div>
      </div>

      {/* Bottom Section: Tagline & Social Links */}
      <div className="flex flex-col items-center w-full mt-4">
        {/* 3. Tagline */}
        <div className="flex flex-col items-center px-1">
          <p className="text-[12px] sm:text-[12.5px] text-black/65 dark:text-white/65 font-medium max-w-[215px] leading-[1.45] text-center">
            {rating.trustText}
          </p>
        </div>

        {/* 4. Social Links (LinkedIn, GitHub, Instagram, Resume) */}
        <div className="flex items-center justify-center gap-4 sm:gap-5 mt-5 w-full">
          {/* LinkedIn */}
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            title="LinkedIn"
            className="w-5 h-5 flex items-center justify-center text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white hover:scale-110 transition-all"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
          </a>

          {/* GitHub */}
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            title="GitHub"
            className="w-5 h-5 flex items-center justify-center text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white hover:scale-110 transition-all"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
          </a>

          {/* Instagram */}
          <a
            href={socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram Profile"
            title="Instagram"
            className="w-5 h-5 flex items-center justify-center text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white hover:scale-110 transition-all"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </a>

          {/* Resume */}
          <a
            href={socials.resume}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View Resume (Google Drive)"
            title="Resume / CV"
            className="w-5 h-5 flex items-center justify-center text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white hover:scale-110 transition-all"
          >
            <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
          </a>
        </div>
      </div>
    </aside>
  );
}

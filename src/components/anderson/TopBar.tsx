import { Link } from 'react-router-dom';
import { andersonData } from '@/data/anderson';
import { ThemeToggle } from './ThemeToggle';

export function TopBar() {
  const { stats } = andersonData;

  return (
    <header className="w-full flex items-center justify-between gap-4 flex-wrap">
      {/* 3 Metric Stats */}
      <div className="flex items-center gap-6 sm:gap-10 lg:gap-12 flex-wrap">
        <div className="flex items-baseline gap-2">
          <span className="font-semibold text-[18px] leading-[21.6px] text-[#0c0407] dark:text-[#f3f3f3]">
            {stats.experience.value}
          </span>
          <span className="text-[12px] leading-[12px] text-[#0c0407] dark:text-[#a1a1aa] font-normal">
            {stats.experience.label}
          </span>
        </div>

        <div className="flex items-baseline gap-2">
          <span className="font-semibold text-[18px] leading-[21.6px] text-[#0c0407] dark:text-[#f3f3f3]">
            {stats.projects.value}
          </span>
          <span className="text-[12px] leading-[12px] text-[#0c0407] dark:text-[#a1a1aa] font-normal">
            {stats.projects.label}
          </span>
        </div>

        <div className="flex items-baseline gap-2">
          <span className="font-semibold text-[18px] leading-[21.6px] text-[#0c0407] dark:text-[#f3f3f3]">
            {stats.features.value}
          </span>
          <span className="text-[12px] leading-[12px] text-[#0c0407] dark:text-[#a1a1aa] font-normal">
            {stats.features.label}
          </span>
        </div>
      </div>

      {/* Right Controls: Dark Mode Toggle + Connect */}
      <div className="flex items-center gap-3 sm:gap-4 shrink-0">
        <ThemeToggle />

        {/* Connect Button */}
        <Link
          to="/topics/connect"
          className="group inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#0c0407] dark:bg-white text-white dark:text-[#0c0407] hover:bg-black/85 dark:hover:bg-white/90 text-[13px] font-medium transition-all shadow-xs active:scale-[0.98] shrink-0 w-[121px] h-[37px]"
        >
          <span>Connect</span>
          <svg
            viewBox="0 0 9 9"
            className="w-2.5 h-2.5 fill-white dark:fill-[#0c0407] group-hover:translate-x-0.5 transition-transform"
            aria-hidden="true"
          >
            <path d="M 6.39 3.558 L 3.574 0.742 L 4.317 0 L 8.4 4.083 L 4.317 8.167 L 3.574 7.425 L 6.39 4.608 L 0 4.608 L 0 3.558 Z" />
          </svg>
        </Link>
      </div>
    </header>
  );
}

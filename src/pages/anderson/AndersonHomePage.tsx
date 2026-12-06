import { useEffect } from 'react';
import { SidebarProfile } from '@/components/anderson/SidebarProfile';
import { TopBar } from '@/components/anderson/TopBar';
import { HeroStatement } from '@/components/anderson/HeroStatement';
import { FolderGrid } from '@/components/anderson/FolderGrid';

export function AndersonHomePage() {
  useEffect(() => {
    document.title = 'Ayush Chaurasia — AI-first Product Manager';
  }, []);

  return (
    <div className="w-full min-h-screen bg-white dark:bg-[#0c0c0e] text-[#0c0407] dark:text-[#f3f3f3] selection:bg-black/10 dark:selection:bg-white/10 flex justify-center transition-colors duration-300">
      <div className="w-full max-w-[1440px] p-4 lg:p-5 flex flex-col lg:flex-row items-start gap-6 lg:gap-10">
        {/* Left Column: Profile Card Sidebar (sticky with equal 20px top & bottom margin) */}
        <SidebarProfile />

        {/* Right Column: Main Content Column */}
        <main className="w-full lg:max-w-[1040px] flex-1 flex flex-col min-w-0">
          {/* Top Bar with Stats & Controls (Theme Switch + Book a Call) */}
          <TopBar />

          {/* Balanced top spacer (+50px gap) */}
          <div className="h-14 sm:h-16 lg:h-[70px]" />

          {/* Hero Statement Story */}
          <HeroStatement />

          {/* Spacer between statement and folder grid (+30px gap) */}
          <div className="h-10 sm:h-12 lg:h-[54px]" />

          {/* The 8 Interactive Slate Blue Folder Cards */}
          <FolderGrid />
        </main>
      </div>
    </div>
  );
}

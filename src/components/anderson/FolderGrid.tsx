import { andersonData } from '@/data/anderson';
import { FolderCard } from './FolderCard';

export function FolderGrid() {
  const { folders } = andersonData;

  return (
    <section aria-label="Portfolio Folders" className="w-full max-w-[960px] overflow-visible">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 sm:gap-x-6 lg:gap-x-8 gap-y-8 sm:gap-y-10 lg:gap-y-[44px] justify-between">
        {folders.map((folder, index) => (
          <div key={folder.slug} className="w-full max-w-[185px] flex flex-col items-start justify-center">
            <FolderCard folder={folder} index={index} />
          </div>
        ))}
      </div>
    </section>
  );
}

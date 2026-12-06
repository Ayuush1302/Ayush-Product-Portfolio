import { andersonData } from '@/data/anderson';

export function HeroStatement() {
  const { statement } = andersonData;

  return (
    <div className="w-full max-w-[900px] flex flex-col gap-2 sm:gap-2.5 text-[#0c0407] dark:text-[#f3f3f3]">
      <p className="font-semibold text-[14px] sm:text-[15px] lg:text-[15.5px] leading-[21px] sm:leading-[23px] tracking-[-0.015em] text-black dark:text-white">
        {statement.paragraphs[0]}
      </p>

      {statement.paragraphs.slice(1, 3).map((para, idx) => (
        <p
          key={idx}
          className="font-normal text-[13px] sm:text-[13.5px] lg:text-[14px] leading-[19px] sm:leading-[21px] text-black/75 dark:text-white/75"
        >
          {para}
        </p>
      ))}

      {statement.paragraphs[3] && (
        <p className="font-medium text-[13.5px] sm:text-[14px] leading-[20px] text-black/90 dark:text-white/90">
          {statement.paragraphs[3]}
        </p>
      )}
    </div>
  );
}

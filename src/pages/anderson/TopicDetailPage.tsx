import { useEffect, useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { andersonData, ProjectItem, CaseStudyItem } from '@/data/anderson';
import { SidebarProfile } from '@/components/anderson/SidebarProfile';
import { TopBar } from '@/components/anderson/TopBar';

export function TopicDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const folder =
    andersonData.folders.find((f) => f.slug === slug) ||
    andersonData.folders[0];

  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudyItem | null>(null);
  const [connectForm, setConnectForm] = useState({ name: '', email: '', message: '' });
  const [connectSubmitted, setConnectSubmitted] = useState(false);

  const handleConnectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${connectForm.name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${connectForm.name}\nEmail: ${connectForm.email}\n\nMessage:\n${connectForm.message}`
    );
    window.location.href = `mailto:${andersonData.socials.email}?subject=${subject}&body=${body}`;
    setConnectSubmitted(true);
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (folder) {
      document.title = `${folder.title} — ${andersonData.name}`;
    }
  }, [slug, folder]);

  // Lock body scroll when modal is open and handle Escape key
  useEffect(() => {
    if (selectedCaseStudy) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setSelectedCaseStudy(null);
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [selectedCaseStudy]);

  // Split projects into 4 columns matching the template's layout
  const columns = useMemo(() => {
    if (!folder) return [];
    const cols: ProjectItem[][] = [[], [], [], []];
    folder.projects.forEach((proj, idx) => {
      // 2 items per column (total 8 projects)
      const colIdx = Math.floor(idx / 2) % 4;
      cols[colIdx].push(proj);
    });
    return cols;
  }, [folder]);

  if (!folder) {
    return (
      <div className="min-h-screen bg-white text-[#0c0407] flex items-center justify-center p-6">
        <div className="text-center flex flex-col items-center gap-4">
          <h1 className="text-2xl font-bold">Topic Not Found</h1>
          <Link
            to="/"
            className="px-5 py-2.5 rounded-full bg-[#0c0407] text-white text-sm font-medium hover:bg-black transition-colors"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-[#0c0c0e] text-[#0c0407] dark:text-[#f3f3f3] selection:bg-black/10 dark:selection:bg-white/10 flex justify-center transition-colors duration-300">
      <div className="w-full max-w-[1440px] p-5 flex flex-col lg:flex-row items-start gap-[52px]">
        {/* Left Column: Fixed/Sticky Sidebar Profile */}
        <SidebarProfile />

        {/* Right Column: Main Content */}
        <main className="w-full lg:w-[1081px] flex-1 flex flex-col min-w-0">
          {/* Top Bar with Stats & CTA */}
          <TopBar />

          {/* Navigation Back Pill */}
          <div className="pt-8 pb-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#f2f2f2] dark:bg-[#18181b] hover:bg-[#e8e8ea] dark:hover:bg-[#27272a] text-[#0c0407] dark:text-[#f3f3f3] text-[13px] font-medium transition-colors border border-transparent dark:border-white/5"
            >
              <svg
                viewBox="0 0 10.29 10.29"
                className="w-2.5 h-2.5 fill-[#0c0407] dark:fill-[#f3f3f3] rotate-180"
                aria-hidden="true"
              >
                <path d="M 7.303 4.067 L 4.085 0.848 L 4.933 0 L 9.6 4.667 L 4.933 9.334 L 4.085 8.485 L 7.303 5.267 L 0 5.267 L 0 4.067 Z" />
              </svg>
              <span>Back</span>
            </Link>
          </div>

          {/* Category Header */}
          <div className="flex flex-col gap-2 pb-6">
            <h1 className="font-bold text-[32px] sm:text-[36px] md:text-[38px] leading-[1.12] tracking-[-0.03em] text-[#0c0407] dark:text-[#f3f3f3]">
              {folder.title}
            </h1>
            <p className="text-[15px] sm:text-[16px] leading-[1.5] text-black/65 dark:text-white/65 max-w-[720px]">
              {folder.description}
            </p>
          </div>

          {/* Conditional: Case Studies, Education Timeline, Experience Timeline, or Standard Projects Grid */}
          {folder.slug === 'case-studies' ? (
            <>
              {/* Case Studies Cards Grid */}
              <section aria-label="Case Studies" className="w-full max-w-[960px] pb-16">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {andersonData.caseStudies.map((cs, idx) => (
                    <div
                      key={idx}
                      onClick={() => setSelectedCaseStudy(cs)}
                      className="group cursor-pointer bg-[#fafafa] dark:bg-[#141416] hover:bg-white dark:hover:bg-[#19191d] border border-black/8 dark:border-white/10 hover:border-black/20 dark:hover:border-white/25 rounded-[20px] overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex flex-col"
                    >
                      {/* Small preview image (Card level image) or Embed Cover */}
                      <div className={`relative w-full aspect-[16/10] overflow-hidden flex items-center justify-center border-b border-black/5 dark:border-white/10 ${cs.cardImage || cs.image ? 'bg-[#FBC538]/15 dark:bg-[#FBC538]/10' : 'bg-[#0f0f12] text-white'}`}>
                        {cs.cardImage || cs.image ? (
                          <img
                            src={cs.cardImage || cs.image}
                            alt={cs.title}
                            className="w-full h-full object-contain p-5 sm:p-6 group-hover:scale-105 transition-transform duration-500 ease-out"
                            loading="lazy"
                          />
                        ) : (
                          <div className="flex flex-col items-center justify-center gap-2 p-6 text-center group-hover:scale-105 transition-transform duration-500 ease-out">
                            <span className="text-[28px] sm:text-[32px] font-black tracking-tight text-white">
                              {cs.title.split('|')[0].trim()}
                            </span>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium bg-white/10 text-white/85 border border-white/15">
                              Interactive Figma Deck
                            </span>
                          </div>
                        )}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 dark:group-hover:bg-white/5 transition-colors" />
                      </div>

                      {/* Card Content */}
                      <div className="p-5 flex flex-col flex-1 gap-3">
                        {/* Tags */}
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/40">
                            {cs.industry}
                          </span>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 border border-blue-200/60 dark:border-blue-800/40">
                            {cs.type}
                          </span>
                        </div>

                        {/* Title */}
                        <h2 className="font-bold text-[18px] sm:text-[19px] leading-[1.3] text-[#0c0407] dark:text-[#f3f3f3] tracking-[-0.015em] group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {cs.title}
                        </h2>

                        {/* Prompt Footer */}
                        <div className="mt-auto pt-2 flex items-center justify-between text-[12.5px] font-medium text-black/50 dark:text-white/50 group-hover:text-black dark:group-hover:text-white transition-colors">
                          <span>View Case Study Breakdown</span>
                          <span className="group-hover:translate-x-1 transition-transform">→</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Modal Popup */}
              {selectedCaseStudy && (
                <div
                  className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200"
                  onClick={() => setSelectedCaseStudy(null)}
                >
                  <div
                    className="relative w-full max-w-[860px] max-h-[92vh] bg-white dark:bg-[#141416] border border-black/10 dark:border-white/10 rounded-[24px] shadow-2xl flex flex-col overflow-hidden my-auto"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {/* Modal Sticky Header with Close Button */}
                    <div className="flex items-center justify-between px-6 py-4 border-b border-black/8 dark:border-white/10 bg-white/80 dark:bg-[#141416]/80 backdrop-blur-md sticky top-0 z-20">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11.5px] font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/40">
                          {selectedCaseStudy.industry}
                        </span>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11.5px] font-semibold bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 border border-blue-200/60 dark:border-blue-800/40">
                          {selectedCaseStudy.type}
                        </span>
                      </div>

                      <button
                        onClick={() => setSelectedCaseStudy(null)}
                        className="p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white transition-colors"
                        aria-label="Close modal"
                      >
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="18" y1="6" x2="6" y2="18"></line>
                          <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                      </button>
                    </div>

                    {/* Scrollable Modal Body */}
                    <div className="overflow-y-auto p-6 sm:p-8 flex flex-col gap-6">
                      {/* Title */}
                      <h2 className="font-bold text-[24px] sm:text-[28px] leading-[1.25] text-[#0c0407] dark:text-[#f3f3f3] tracking-[-0.02em]">
                        {selectedCaseStudy.title}
                      </h2>

                      {/* Embedded Deck or Opened Card Level Image (Placed above View Case Study button) */}
                      {selectedCaseStudy.embedUrl ? (
                        <div className="w-full aspect-video rounded-[16px] overflow-hidden border border-black/10 dark:border-white/10 shadow-sm bg-black/5 dark:bg-white/5">
                          <iframe
                            src={selectedCaseStudy.embedUrl}
                            title={selectedCaseStudy.title}
                            className="w-full h-full"
                            style={{ border: '1px solid rgba(0, 0, 0, 0.1)' }}
                            allowFullScreen
                          />
                        </div>
                      ) : (selectedCaseStudy.openedImage || selectedCaseStudy.image) ? (
                        <div className="w-full rounded-[16px] overflow-hidden border border-black/10 dark:border-white/10 shadow-sm bg-black/5 dark:bg-white/5">
                          <img
                            src={selectedCaseStudy.openedImage || selectedCaseStudy.image}
                            alt={selectedCaseStudy.title}
                            className="w-full h-auto object-cover"
                          />
                        </div>
                      ) : null}

                      {/* View Case Study Button */}
                      {selectedCaseStudy.link && (
                        <div className="flex items-center pt-1">
                          <a
                            href={selectedCaseStudy.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0c0407] dark:bg-white text-white dark:text-[#0c0407] text-[14px] font-semibold hover:bg-black/85 dark:hover:bg-white/90 shadow-md hover:shadow-lg transition-all"
                          >
                            <span>View Case Study</span>
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                          </a>
                        </div>
                      )}

                      {/* 3 Structured Pillars */}
                      {(selectedCaseStudy.challenge || selectedCaseStudy.process || selectedCaseStudy.outcome) && (
                        <div className="flex flex-col gap-5 pt-2">
                          {/* 1. Challenge */}
                          {selectedCaseStudy.challenge && (
                            <div className="flex flex-col gap-2 p-5 rounded-[16px] bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200/50 dark:border-rose-900/30">
                              <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400 font-bold text-[13px] uppercase tracking-wider">
                                <span className="w-2 h-2 rounded-full bg-rose-500" />
                                <span>Challenge</span>
                              </div>
                              <p className="text-[14px] sm:text-[14.5px] leading-[23px] text-black/80 dark:text-white/80">
                                {selectedCaseStudy.challenge}
                              </p>
                            </div>
                          )}

                          {/* 2. Process */}
                          {selectedCaseStudy.process && selectedCaseStudy.process.length > 0 && (
                            <div className="flex flex-col gap-3 p-5 rounded-[16px] bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/50 dark:border-amber-900/30">
                              <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-[13px] uppercase tracking-wider">
                                <span className="w-2 h-2 rounded-full bg-amber-500" />
                                <span>Process</span>
                              </div>
                              <div className="flex flex-col gap-3.5">
                                {selectedCaseStudy.process.map((step, sIdx) => (
                                  <div key={sIdx} className="flex flex-col gap-0.5">
                                    <span className="font-semibold text-[14px] text-black/90 dark:text-white/90">
                                      {step.title}
                                    </span>
                                    <span className="text-[13.5px] sm:text-[14px] leading-[22px] text-black/75 dark:text-white/75">
                                      {step.description}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* 3. Outcome */}
                          {selectedCaseStudy.outcome && selectedCaseStudy.outcome.length > 0 && (
                            <div className="flex flex-col gap-3 p-5 rounded-[16px] bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200/50 dark:border-emerald-900/30">
                              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-[13px] uppercase tracking-wider">
                                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                                <span>Outcome</span>
                              </div>
                              <div className="flex flex-col gap-3.5">
                                {selectedCaseStudy.outcome.map((out, oIdx) => (
                                  <div key={oIdx} className="flex flex-col gap-0.5">
                                    <span className="font-semibold text-[14px] text-black/90 dark:text-white/90">
                                      {out.title}
                                    </span>
                                    <span className="text-[13.5px] sm:text-[14px] leading-[22px] text-black/75 dark:text-white/75">
                                      {out.description}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Bottom View Case Study Button (only when structured breakdown is shown) */}
                      {selectedCaseStudy.link && (selectedCaseStudy.challenge || selectedCaseStudy.process || selectedCaseStudy.outcome) && (
                        <div className="pt-2 pb-2">
                          <a
                            href={selectedCaseStudy.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0c0407] dark:bg-white text-white dark:text-[#0c0407] text-[14px] font-semibold hover:bg-black/85 dark:hover:bg-white/90 shadow-md hover:shadow-lg transition-all"
                          >
                            <span>Open Full Presentation</span>
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </>
          ) : folder.slug === 'education' ? (
            <section aria-label="Education" className="w-full max-w-[880px] pb-16">
              <div className="flex flex-col divide-y divide-black/8 dark:divide-white/10 border-t border-black/8 dark:border-white/10">
                {andersonData.education.map((edu, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 md:grid-cols-[140px_1fr] lg:grid-cols-[160px_1fr] gap-2 md:gap-8 lg:gap-10 py-7 md:py-8"
                  >
                    {/* Period (Left Column) */}
                    <div className="text-[13.5px] sm:text-[14px] font-normal text-black/50 dark:text-white/50 pt-0.5 select-none">
                      {edu.period}
                    </div>

                    {/* Content (Right Column) */}
                    <div className="flex flex-col">
                      {/* Institution Title */}
                      <h2 className="font-bold text-[16.5px] sm:text-[18px] text-[#0c0407] dark:text-[#f3f3f3] leading-snug tracking-[-0.015em]">
                        {edu.institution}
                      </h2>

                      {/* Degree & Stream */}
                      <p className="text-[13.5px] sm:text-[14px] text-black/75 dark:text-white/75 mt-1 font-normal">
                        {edu.degree}
                      </p>

                      {/* Grade */}
                      {edu.grade && (
                        <p className="text-[13px] sm:text-[13.5px] text-black/60 dark:text-white/60 mt-1 font-normal">
                          {edu.grade}
                        </p>
                      )}

                      {/* Activities & details */}
                      {edu.details && edu.details.length > 0 && (
                        <ul className="mt-2.5 space-y-1.5">
                          {edu.details.map((item, dIdx) => (
                            <li
                              key={dIdx}
                              className="text-[13px] sm:text-[13.5px] leading-[20px] text-black/65 dark:text-white/65"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ) : folder.slug === 'experience' ? (
            <section aria-label="Professional Experience" className="w-full max-w-[880px] pb-16">
              <div className="flex flex-col divide-y divide-black/8 dark:divide-white/10 border-t border-black/8 dark:border-white/10">
                {andersonData.experiences.map((exp, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 md:grid-cols-[140px_1fr] lg:grid-cols-[160px_1fr] gap-2 md:gap-8 lg:gap-10 py-7 md:py-8"
                  >
                    {/* Period (Left Column) */}
                    <div className="text-[13.5px] sm:text-[14px] font-normal text-black/50 dark:text-white/50 pt-0.5 select-none">
                      {exp.period}
                    </div>

                    {/* Content (Right Column) */}
                    <div className="flex flex-col">
                      {/* Role Title */}
                      <h2 className="font-bold text-[16.5px] sm:text-[18px] text-[#0c0407] dark:text-[#f3f3f3] leading-snug tracking-[-0.015em]">
                        {exp.role}
                      </h2>

                      {/* Company & Location */}
                      <p className="text-[13.5px] sm:text-[14px] text-black/60 dark:text-white/60 mt-1 font-normal">
                        {exp.company} – {exp.location}
                      </p>

                      {/* Optional Description */}
                      {exp.description && (
                        <p className="text-[13.5px] sm:text-[14px] text-black/75 dark:text-white/75 mt-2.5 leading-[22px]">
                          {exp.description}
                        </p>
                      )}

                      {/* Bullets */}
                      {exp.bullets && exp.bullets.length > 0 && (
                        <ul className="mt-3.5 space-y-2.5">
                          {exp.bullets.map((bullet, bIdx) => (
                            <li
                              key={bIdx}
                              className="flex items-start gap-2.5 text-[13.5px] sm:text-[14px] leading-[22px] text-black/80 dark:text-white/80"
                            >
                              <span className="text-black/40 dark:text-white/40 shrink-0 select-none">–</span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Skills Learned Tags */}
                      {exp.skills && exp.skills.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mt-4 pt-1">
                          {exp.skills.map((skill, sIdx) => (
                            <span
                              key={sIdx}
                              className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] sm:text-[11.5px] font-medium bg-[#f0f0f2] dark:bg-[#1f1f23] text-black/75 dark:text-white/75 border border-black/5 dark:border-white/5"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ) : folder.slug === 'ai-projects' ? (
            <section aria-label="AI Projects" className="w-full max-w-[880px] pb-16 pt-2 flex flex-col gap-8">
              {/* Shipped / Built AI Projects */}
              <div className="flex flex-col gap-6">
                {andersonData.aiProjects.map((proj, idx) => (
                  <article
                    key={idx}
                    className="rounded-[24px] bg-[#fafafa] dark:bg-[#141416] border border-black/8 dark:border-white/10 p-6 sm:p-8 flex flex-col gap-4 shadow-xs"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h2 className="font-bold text-[20px] sm:text-[22px] leading-[1.25] tracking-[-0.02em] text-[#0c0407] dark:text-[#f3f3f3]">
                          {proj.title}
                        </h2>
                        <div className="flex flex-wrap items-center gap-1.5">
                          {proj.tools.map((tool, tIdx) => (
                            <span
                              key={tIdx}
                              className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11.5px] font-semibold bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 border border-blue-200/60 dark:border-blue-800/40"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>

                      <a
                        href={proj.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 self-start sm:self-center px-4 py-2 rounded-full bg-[#0c0407] dark:bg-white text-white dark:text-[#0c0407] text-[12.5px] font-semibold hover:bg-black/85 dark:hover:bg-white/90 transition-colors shrink-0"
                      >
                        <span>Live Demo</span>
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    </div>

                    <ul className="space-y-2.5 pt-1">
                      {proj.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-[13.5px] sm:text-[14.5px] leading-[22px] text-black/80 dark:text-white/80"
                        >
                          <span className="text-black/40 dark:text-white/40 shrink-0 select-none">–</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>

              {/* Currently in the Lab Message */}
              <div className="rounded-[24px] bg-[#fafafa] dark:bg-[#141416] border border-black/8 dark:border-white/10 p-8 sm:p-10 flex flex-col gap-5 shadow-xs">
                <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-400 border border-sky-200/60 dark:border-sky-800/40 text-[12px] font-semibold">
                  <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
                  <span>Currently in the Lab</span>
                </div>

                <h2 className="font-bold text-[24px] sm:text-[28px] leading-[1.2] tracking-[-0.02em] text-[#0c0407] dark:text-[#f3f3f3]">
                  Great things take time to build.
                </h2>

                <p className="text-[15px] sm:text-[16px] leading-[1.6] text-black/70 dark:text-white/70 max-w-[640px]">
                  I&apos;m actively building hands-on AI &amp; LLM projects right now — from agentic workflows to eval-backed prototypes. No half-baked demos here; they&apos;ll land in this folder as soon as they&apos;re ready to ship.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Link
                    to="/topics/case-studies"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0c0407] dark:bg-white text-white dark:text-[#0c0407] text-[13.5px] font-semibold hover:bg-black/85 dark:hover:bg-white/90 transition-colors"
                  >
                    <span>Explore Case Studies in the meantime</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </section>
          ) : folder.slug === 'skills' ? (
            <section aria-label="Skills" className="w-full max-w-[880px] pb-16 flex flex-col gap-12">
              {/* Core Skills - Linear Sequence */}
              <div className="flex flex-col divide-y divide-black/8 dark:divide-white/10 border-t border-black/8 dark:border-white/10">
                {andersonData.skills.map((group, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 md:grid-cols-[160px_1fr] lg:grid-cols-[190px_1fr] gap-3 md:gap-8 lg:gap-10 py-6 md:py-7"
                  >
                    {/* Category (Left Column) */}
                    <h2 className="font-semibold text-[14.5px] sm:text-[15px] text-[#0c0407] dark:text-[#f3f3f3] pt-0.5">
                      {group.category}
                    </h2>

                    {/* Skills (Right Column) */}
                    <div className="flex flex-wrap items-center gap-2">
                      {group.items.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="inline-flex items-center px-3 py-1 rounded-lg text-[12.5px] sm:text-[13px] font-medium bg-[#f2f2f4] dark:bg-[#1b1b1f] text-black/80 dark:text-white/80 border border-black/6 dark:border-white/8"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Future Goal: AI Product Manager - Linear Sequence */}
              <div className="flex flex-col gap-5 pt-2">
                <div className="flex flex-col gap-2">
                  <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/40 text-[12px] font-semibold">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>Next Chapter</span>
                  </div>
                  <h2 className="font-bold text-[22px] sm:text-[26px] leading-[1.2] tracking-[-0.02em] text-[#0c0407] dark:text-[#f3f3f3] mt-1">
                    {andersonData.aiGoal.title}
                  </h2>
                  <p className="text-[14px] sm:text-[15px] leading-[1.55] text-black/65 dark:text-white/65 max-w-[720px]">
                    {andersonData.aiGoal.subtitle}
                  </p>
                </div>

                <div className="flex flex-col divide-y divide-black/8 dark:divide-white/10 border-t border-black/8 dark:border-white/10">
                  {andersonData.aiGoal.categories.map((group, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-1 md:grid-cols-[160px_1fr] lg:grid-cols-[190px_1fr] gap-3 md:gap-8 lg:gap-10 py-6 md:py-7"
                    >
                      {/* AI Skill Category (Left Column) */}
                      <h3 className="font-semibold text-[14.5px] sm:text-[15px] text-[#0c0407] dark:text-[#f3f3f3] pt-0.5">
                        {group.category}
                      </h3>

                      {/* AI Skills (Right Column) */}
                      <div className="flex flex-wrap items-center gap-2">
                        {group.items.map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className="inline-flex items-center px-3 py-1 rounded-lg text-[12.5px] sm:text-[13px] font-medium bg-emerald-50/70 dark:bg-emerald-950/25 text-emerald-900 dark:text-emerald-200 border border-emerald-200/70 dark:border-emerald-800/40"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          ) : folder.slug === 'certifications' ? (
            <section aria-label="Certifications" className="w-full max-w-[880px] pb-16">
              <div className="flex flex-col divide-y divide-black/8 dark:divide-white/10 border-t border-black/8 dark:border-white/10">
                {andersonData.certifications.map((cert, idx) => (
                  <a
                    key={idx}
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6 md:py-7 hover:bg-black/[0.02] dark:hover:bg-white/[0.02] px-3 -mx-3 rounded-xl transition-colors"
                  >
                    <div className="flex items-center gap-4 sm:gap-5">
                      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-[14px] bg-white border border-black/10 dark:border-white/15 p-2 flex items-center justify-center shrink-0 shadow-2xs">
                        <img
                          src={cert.image}
                          alt={cert.issuer}
                          className="w-full h-full object-contain"
                          loading="lazy"
                        />
                      </div>
                      <div className="flex flex-col">
                        <h2 className="font-bold text-[16px] sm:text-[18px] text-[#0c0407] dark:text-[#f3f3f3] leading-snug tracking-[-0.015em] group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {cert.title}
                        </h2>
                        <p className="text-[13.5px] sm:text-[14px] text-black/60 dark:text-white/60 mt-0.5">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1.5 self-start sm:self-center px-4 py-2 rounded-full bg-[#f2f2f2] dark:bg-[#18181b] group-hover:bg-[#0c0407] dark:group-hover:bg-white text-[#0c0407] dark:text-[#f3f3f3] group-hover:text-white dark:group-hover:text-[#0c0407] text-[12.5px] font-semibold transition-colors shrink-0 border border-black/5 dark:border-white/10">
                      <span>View Certificate</span>
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </div>
                  </a>
                ))}
              </div>
            </section>
          ) : folder.slug === 'tech-stacks' ? (
            <section aria-label="Tech Stacks" className="w-full max-w-[920px] pb-16 pt-2">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-5">
                {andersonData.techStacks.map((tool, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3.5 p-4 rounded-[18px] bg-[#fafafa] dark:bg-[#141416] border border-black/8 dark:border-white/10 shadow-2xs hover:border-black/20 dark:hover:border-white/25 transition-colors"
                  >
                    <div className="w-11 h-11 rounded-[12px] bg-white border border-black/8 p-2 flex items-center justify-center shrink-0 shadow-2xs">
                      <img
                        src={tool.logo}
                        alt={tool.name}
                        className="w-full h-full object-contain"
                        loading="lazy"
                      />
                    </div>
                    <span className="font-semibold text-[14.5px] sm:text-[15px] text-[#0c0407] dark:text-[#f3f3f3] tracking-[-0.01em]">
                      {tool.name}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          ) : folder.slug === 'connect' ? (
            <section aria-label="Connect" className="w-full max-w-[920px] pb-16 pt-2">
              <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-6 sm:gap-8 items-start">
                {/* Left: Connect Form */}
                <form
                  onSubmit={handleConnectSubmit}
                  className="rounded-[24px] bg-[#fafafa] dark:bg-[#141416] border border-black/8 dark:border-white/10 p-6 sm:p-8 flex flex-col gap-5 shadow-xs"
                >
                  <div className="flex flex-col gap-1">
                    <h2 className="font-bold text-[20px] sm:text-[22px] text-[#0c0407] dark:text-[#f3f3f3] tracking-[-0.02em]">
                      Send a message
                    </h2>
                    <p className="text-[13.5px] text-black/60 dark:text-white/60">
                      Have a product role, collaboration, or idea in mind? Drop a note below.
                    </p>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="connect-name" className="text-[13px] font-medium text-[#0c0407] dark:text-[#f3f3f3]">
                      Name
                    </label>
                    <input
                      id="connect-name"
                      type="text"
                      required
                      value={connectForm.name}
                      onChange={(e) => {
                        setConnectSubmitted(false);
                        setConnectForm((prev) => ({ ...prev, name: e.target.value }));
                      }}
                      placeholder="Your name"
                      className="w-full px-4 py-2.5 rounded-[12px] bg-white dark:bg-[#1c1c20] border border-black/10 dark:border-white/10 text-[14px] text-[#0c0407] dark:text-[#f3f3f3] placeholder:text-black/35 dark:placeholder:text-white/35 focus:outline-hidden focus:ring-2 focus:ring-sky-500/40"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="connect-email" className="text-[13px] font-medium text-[#0c0407] dark:text-[#f3f3f3]">
                      Email
                    </label>
                    <input
                      id="connect-email"
                      type="email"
                      required
                      value={connectForm.email}
                      onChange={(e) => {
                        setConnectSubmitted(false);
                        setConnectForm((prev) => ({ ...prev, email: e.target.value }));
                      }}
                      placeholder="you@example.com"
                      className="w-full px-4 py-2.5 rounded-[12px] bg-white dark:bg-[#1c1c20] border border-black/10 dark:border-white/10 text-[14px] text-[#0c0407] dark:text-[#f3f3f3] placeholder:text-black/35 dark:placeholder:text-white/35 focus:outline-hidden focus:ring-2 focus:ring-sky-500/40"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="connect-message" className="text-[13px] font-medium text-[#0c0407] dark:text-[#f3f3f3]">
                      Message
                    </label>
                    <textarea
                      id="connect-message"
                      rows={4}
                      required
                      value={connectForm.message}
                      onChange={(e) => {
                        setConnectSubmitted(false);
                        setConnectForm((prev) => ({ ...prev, message: e.target.value }));
                      }}
                      placeholder="Tell me a bit about what you'd like to discuss..."
                      className="w-full px-4 py-2.5 rounded-[12px] bg-white dark:bg-[#1c1c20] border border-black/10 dark:border-white/10 text-[14px] text-[#0c0407] dark:text-[#f3f3f3] placeholder:text-black/35 dark:placeholder:text-white/35 focus:outline-hidden focus:ring-2 focus:ring-sky-500/40 resize-none"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#0c0407] dark:bg-white text-white dark:text-[#0c0407] text-[13.5px] font-semibold hover:bg-black/85 dark:hover:bg-white/90 transition-colors cursor-pointer"
                    >
                      <span>Send Message</span>
                      <span>→</span>
                    </button>

                    {connectSubmitted && (
                      <span className="text-[13px] font-medium text-emerald-600 dark:text-emerald-400">
                        Opening your email client...
                      </span>
                    )}
                  </div>
                </form>

                {/* Right: Contact Details & Social Links */}
                <div className="rounded-[24px] bg-[#fafafa] dark:bg-[#141416] border border-black/8 dark:border-white/10 p-6 sm:p-8 flex flex-col gap-6 shadow-xs">
                  <div className="flex flex-col gap-1">
                    <h2 className="font-bold text-[20px] sm:text-[22px] text-[#0c0407] dark:text-[#f3f3f3] tracking-[-0.02em]">
                      Contact Details
                    </h2>
                    <p className="text-[13.5px] text-black/60 dark:text-white/60">
                      Reach out directly or connect across platforms.
                    </p>
                  </div>

                  <div className="flex flex-col gap-3.5 text-[14px]">
                    <a
                      href={`tel:+91${andersonData.socials.phone}`}
                      className="flex items-center justify-between p-3.5 rounded-[14px] bg-white dark:bg-[#1c1c20] border border-black/8 dark:border-white/10 hover:border-black/20 dark:hover:border-white/25 transition-colors"
                    >
                      <span className="text-black/55 dark:text-white/55 font-medium">Phone</span>
                      <span className="font-semibold text-[#0c0407] dark:text-[#f3f3f3]">{andersonData.socials.phone}</span>
                    </a>

                    <a
                      href={`mailto:${andersonData.socials.email}`}
                      className="flex items-center justify-between gap-3 p-3.5 rounded-[14px] bg-white dark:bg-[#1c1c20] border border-black/8 dark:border-white/10 hover:border-black/20 dark:hover:border-white/25 transition-colors"
                    >
                      <span className="text-black/55 dark:text-white/55 font-medium shrink-0">Email</span>
                      <span className="font-semibold text-[#0c0407] dark:text-[#f3f3f3] truncate">{andersonData.socials.email}</span>
                    </a>
                  </div>

                  <div className="flex flex-col gap-2.5 pt-1">
                    <span className="text-[12px] font-semibold uppercase tracking-wider text-black/45 dark:text-white/45">
                      Profiles &amp; Resume
                    </span>
                    <div className="grid grid-cols-2 gap-2.5">
                      <a
                        href={andersonData.socials.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 p-3 rounded-[14px] bg-white dark:bg-[#1c1c20] border border-black/8 dark:border-white/10 hover:border-black/20 dark:hover:border-white/25 transition-colors"
                      >
                        <img src="/assets/connect/linkedin-logo.svg" alt="" className="w-5 h-5 object-contain" />
                        <span className="text-[13.5px] font-semibold text-[#0c0407] dark:text-[#f3f3f3]">LinkedIn</span>
                      </a>

                      <a
                        href={andersonData.socials.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 p-3 rounded-[14px] bg-white dark:bg-[#1c1c20] border border-black/8 dark:border-white/10 hover:border-black/20 dark:hover:border-white/25 transition-colors"
                      >
                        <img src="/assets/connect/github-logo.svg" alt="" className="w-5 h-5 object-contain dark:invert" />
                        <span className="text-[13.5px] font-semibold text-[#0c0407] dark:text-[#f3f3f3]">GitHub</span>
                      </a>

                      <a
                        href={andersonData.socials.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 p-3 rounded-[14px] bg-white dark:bg-[#1c1c20] border border-black/8 dark:border-white/10 hover:border-black/20 dark:hover:border-white/25 transition-colors"
                      >
                        <img src="/assets/connect/instagram-logo.svg" alt="" className="w-5 h-5 object-contain" />
                        <span className="text-[13.5px] font-semibold text-[#0c0407] dark:text-[#f3f3f3]">Instagram</span>
                      </a>

                      <a
                        href={andersonData.socials.resume}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 p-3 rounded-[14px] bg-[#0c0407] dark:bg-white text-white dark:text-[#0c0407] hover:bg-black/85 dark:hover:bg-white/90 transition-colors"
                      >
                        <span className="text-[13.5px] font-semibold">Resume</span>
                        <span className="text-[13px]">↗</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          ) : (
            /* 4-Column Staggered Projects Grid for other folders */
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 pt-2 pb-16">
            {columns.map((columnProjects, colIdx) => (
              <div key={colIdx} className="flex flex-col gap-6 sm:gap-7">
                {columnProjects.map((proj, idx) => (
                  <a
                    key={idx}
                    href={proj.url || 'https://www.framer.com/@quix-studio/'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block cursor-pointer"
                  >
                    {/* Image with preserved aspect ratio */}
                    <div
                      className="w-full rounded-[16px] overflow-hidden bg-[#f0f0f2] dark:bg-[#18181b] relative shadow-2xs border border-transparent dark:border-white/5"
                      style={{ aspectRatio: proj.aspectRatio }}
                    >
                      <img
                        src={proj.image}
                        alt={proj.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        loading="lazy"
                      />
                    </div>

                    {/* Title */}
                    <h3 className="font-semibold text-[14px] sm:text-[15px] text-[#0c0407] dark:text-[#f3f3f3] mt-2.5 tracking-[-0.01em]">
                      {proj.title}
                    </h3>

                    {/* Full Preview Pill Button */}
                    <div className="mt-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f2f2f2] dark:bg-[#18181b] group-hover:bg-[#e8e8ea] dark:group-hover:bg-[#27272a] text-[12px] font-medium text-[#666666] dark:text-[#a1a1aa] group-hover:text-[#0c0407] dark:group-hover:text-white transition-colors border border-transparent dark:border-white/5">
                      <span>Full Preview</span>
                      <svg
                        viewBox="0 0 7.72 7.72"
                        className="w-2 h-2 fill-current"
                        aria-hidden="true"
                      >
                        <path d="M 5.477 3.05 L 3.064 0.636 L 3.7 0 L 7.2 3.5 L 3.7 7 L 3.064 6.364 L 5.477 3.95 L 0 3.95 L 0 3.05 Z" />
                      </svg>
                    </div>
                  </a>
                ))}
              </div>
            ))}
          </section>
        )}
        </main>
      </div>
    </div>
  );
}

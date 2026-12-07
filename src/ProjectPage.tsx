import React from 'react';
import type { ProjectItem } from './App';
import projectPagesData from './data/projectPages.json';

export interface ProjectMetaBlock {
  label: string;
  items: string[];
}

export interface ProjectLogo {
  alt: string;
  src: string;
}

export interface ProjectPageContent {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  tagline: string;
  challenge: string;
  challengeLines: string[];
  brief: string[];
  metaLeft: ProjectMetaBlock[];
  metaRight: ProjectMetaBlock[];
  logos: ProjectLogo[];
  heroImg?: string;
}

export const projectPages: ProjectPageContent[] = projectPagesData as ProjectPageContent[];

const pageById = new Map<string, ProjectPageContent>(
  projectPages.map((page) => [page.id, page]),
);

const pageBySlug = new Map<string, ProjectPageContent>(
  projectPages.map((page) => [page.slug.toLowerCase(), page]),
);

/** Returns the clean URL slug for a project id (e.g. "quo", "youtube-tv"). */
export const getProjectSlug = (projectId: string): string =>
  pageById.get(projectId)?.slug ?? projectId;

/**
 * Resolves a /project/<segment> route against both clean slugs and full
 * projects.json IDs. Returns canonical slug alongside resolved content.
 */
export const resolveProjectRoute = (
  segment: string,
  allProjects: ProjectItem[],
): { project: ProjectItem; page: ProjectPageContent; canonicalSlug: string } | null => {
  const normalized = decodeURIComponent(segment).trim().toLowerCase();
  if (!normalized) return null;

  const matchedPage = pageBySlug.get(normalized) ?? pageById.get(normalized);
  if (matchedPage) {
    const project = allProjects.find((p) => p.id === matchedPage.id);
    if (project) {
      return { project, page: matchedPage, canonicalSlug: matchedPage.slug };
    }
  }

  // Fallback for future projects added via #edit that are not yet in projectPages.json
  const fallbackProject = allProjects.find((p) => p.id.toLowerCase() === normalized);
  if (fallbackProject) {
    const fallbackPage: ProjectPageContent = {
      id: fallbackProject.id,
      slug: fallbackProject.id,
      title: fallbackProject.featured.title,
      subtitle: fallbackProject.explore.lines.join(' · ') || fallbackProject.explore.subtitle,
      tagline: fallbackProject.featured.desc || fallbackProject.explore.title,
      challenge: fallbackProject.featured.desc || fallbackProject.explore.title,
      challengeLines: [fallbackProject.featured.desc || fallbackProject.explore.title].filter(Boolean),
      brief: [
        'Full case study details and interactive prototypes are shared upon request.',
      ],
      metaLeft: [],
      metaRight: [],
      logos: [],
    };
    return {
      project: fallbackProject,
      page: fallbackPage,
      canonicalSlug: fallbackProject.id,
    };
  }

  return null;
};

const SPECIAL_THANKS_TEXT =
  'Thanks for opening my eyes to new stages of opportunity and strength. I am grateful for your guidance, support and kindness. Albert Wu • Anuprita Ranade • Ashley Kao • Austin Lin • Blake Terry • Bryna Tsai • Erik Lack • Federico Villa • Gina Hsu • Hugh Dubberly • Infinity*8 • JC Yeh • Joe Hines • Jonathan Grossman • Kev Chang • Kristine Yuen • Larika Mallier • Lulu Yang • Mahesh Kantheti • Manta Wu • MDes C5 • Megan Chang • Mumin Yu • Nathan Chiu • Patty Tseng • Pei Chen • Po-han Lin • Purva Takkar • Quen Ho • Sanuree Gomes • Sarah Ludwig • Seana Chang • Shannon Fong • Shivankit Sethi • Team Nü • Ting-yi Huang • Will Bates • Will Wu • Ying Ying Liu • Young-wei Huang';

interface ProjectPageProps {
  project: ProjectItem;
  page: ProjectPageContent;
  onBack: () => void;
  onLearnMore: () => void;
  onSecretClick: () => void;
}

export const ProjectPage: React.FC<ProjectPageProps> = ({
  project,
  page,
  onBack,
  onLearnMore,
  onSecretClick,
}) => {
  const heroSrc = page.heroImg || project.img;
  const externalUrl = project.url && /^https?:\/\//i.test(project.url) ? project.url : '';

  // Match Figma responsive display sizing: 60px for short/medium titles, 50–56px for longer titles
  const titleSizeClass =
    page.title.length > 28
      ? 'text-[clamp(2.125rem,4vw,3.125rem)]'
      : page.title.length > 20
        ? 'text-[clamp(2.25rem,4.4vw,3.5rem)]'
        : 'text-[clamp(2.5rem,4.8vw,3.75rem)]';

  return (
    <>
      <main className="min-h-screen bg-white pt-[100px] pb-24 px-6 sm:px-8">
        <article className="max-w-[1080px] mx-auto w-full flex flex-col gap-8">
          {/* Back Link */}
          <div>
            <a
              href="/"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                  e.preventDefault();
                  onBack();
                }
              }}
              className="inline-flex items-center gap-1 text-[16px] leading-[1.6] text-[#111111] hover:opacity-60 transition-opacity"
            >
              ← Back
            </a>
          </div>

          {/* Hero Head */}
          <header className="flex flex-col gap-2">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 md:gap-6">
              <h1
                className={`${titleSizeClass} font-normal tracking-[-0.016em] leading-[1.15] text-[#111111] min-w-0`}
              >
                {page.title}
              </h1>
              {page.tagline && (
                <p className="text-[16px] leading-[1.45] text-[#111111] md:w-[310px] md:shrink-0 md:text-right">
                  {page.tagline}
                </p>
              )}
            </div>
            {page.subtitle && (
              <p className="text-[16px] leading-[1.6] text-[#333333]">{page.subtitle}</p>
            )}
          </header>

          {/* Overview Body */}
          <div className="flex flex-col gap-12 md:gap-16">
            {/* Hero Banner */}
            {heroSrc && (
              <div className="w-full aspect-[16/10] sm:aspect-[1080/572] rounded-[16px] overflow-hidden bg-[#f5f5f5]">
                <img
                  src={heroSrc}
                  alt={page.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Overview Columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-[72px] items-start">
              {/* Left Column: Challenge + Brief + Learn more */}
              <div className="flex flex-col gap-9 min-w-0">
                {/* Challenge */}
                <section className="flex flex-col gap-4">
                  <h2 className="text-[20px] font-medium leading-[1.2] tracking-normal text-[#111111]">
                    Challenge
                  </h2>
                  <p className="text-[22px] sm:text-[24px] leading-[1.52] tracking-[-0.0048em] font-normal text-[#111111]">
                    <span
                      className="px-[2px] py-[2px]"
                      style={{
                        backgroundImage:
                          'linear-gradient(to bottom, transparent 62%, #FFDF20 62.5%, #FFDF20 92%, transparent 92.5%)',
                        boxDecorationBreak: 'clone',
                        WebkitBoxDecorationBreak: 'clone',
                      }}
                    >
                      {page.challenge}
                    </span>
                  </p>
                </section>

                {/* Brief */}
                {page.brief.length > 0 && (
                  <section className="flex flex-col gap-4">
                    <h2 className="text-[20px] font-medium leading-[1.2] tracking-normal text-[#111111]">
                      Brief
                    </h2>
                    <div className="flex flex-col gap-4 text-[16px] leading-[1.6] text-[#333333]">
                      {page.brief.map((para, idx) => (
                        <p key={idx}>{para}</p>
                      ))}
                    </div>
                  </section>
                )}

                {/* CTA Button */}
                <div>
                  {externalUrl ? (
                    <a
                      href={externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-full border-2 border-[#111111] px-[22px] py-[6px] text-[16px] font-medium leading-[1.75] text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
                    >
                      Learn more
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={onLearnMore}
                      className="inline-flex items-center justify-center rounded-full border-2 border-[#111111] px-[22px] py-[6px] text-[16px] font-medium leading-[1.75] text-[#111111] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
                    >
                      Learn more
                    </button>
                  )}
                </div>
              </div>

              {/* Right Column: Meta Grid + Keywords + Partner Logos */}
              <div className="flex flex-col gap-9 min-w-0">
                {(page.metaLeft.length > 0 || page.metaRight.length > 0) && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8 items-start">
                    {/* Left Meta Column (Team, Special Credited, Time, etc.) */}
                    <div className="flex flex-col gap-8">
                      {page.metaLeft.map((block, idx) => (
                        <section key={idx} className="flex flex-col gap-4">
                          <h3 className="text-[20px] font-medium leading-[1.2] tracking-normal text-[#111111]">
                            {block.label}
                          </h3>
                          <ul className="space-y-0.5 text-[16px] leading-[1.6] text-[#333333]">
                            {block.items.map((item, i) => (
                              <li key={i}>{item}</li>
                            ))}
                          </ul>
                        </section>
                      ))}
                    </div>

                    {/* Right Meta Column (Role / Contribution) */}
                    <div className="flex flex-col gap-8">
                      {page.metaRight.map((block, idx) => (
                        <section key={idx} className="flex flex-col gap-4">
                          <h3 className="text-[20px] font-medium leading-[1.2] tracking-normal text-[#111111]">
                            {block.label}
                          </h3>
                          <ul className="space-y-0.5 text-[16px] leading-[1.6] text-[#333333]">
                            {block.items.map((item, i) => (
                              <li key={i}>{item}</li>
                            ))}
                          </ul>
                        </section>
                      ))}
                    </div>
                  </div>
                )}

                {/* Keyword Chips (dynamically synced with projects.json) */}
                {project.chips && project.chips.length > 0 && (
                  <section className="flex flex-col gap-4">
                    <h3 className="text-[20px] font-medium leading-[1.2] tracking-normal text-[#111111]">
                      Keyword
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {project.chips.map((chip, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center rounded-full border border-[#111111] px-2.5 py-[3px] text-[10px] font-medium uppercase tracking-[0.04em] leading-[1.5] text-[#111111]"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </section>
                )}

                {/* Uniform 28px Partner Logos */}
                {page.logos.length > 0 && (
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-4">
                    {page.logos.map((logo, idx) => (
                      <img
                        key={idx}
                        src={logo.src}
                        alt={logo.alt}
                        className="h-[28px] w-auto object-contain select-none"
                        loading="lazy"
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </article>
      </main>

      {/* Compact Dark Contact Footer matching Figma 1:1 */}
      <footer className="bg-[#111111] text-white pt-24 pb-8">
        <div className="max-w-[2560px] mx-auto px-6 sm:px-8 2xl:px-12">
          <div id="contact" className="mb-16 scroll-mt-24">
            <h2 className="text-[clamp(2.5rem,6vw,5.25rem)] font-normal tracking-[-0.04em] text-white leading-[1.1em] text-left max-w-[1120px]">
              If you are interested in learning more, let's connect and talk.
            </h2>
          </div>

          <div className="border-t border-[#333333] pt-6 text-[#aaaaaa] text-sm sm:text-base flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <a
              href="mailto:shunweiwilson@gmail.com"
              className="link-underline hover:text-white transition-colors"
            >
              shunweiwilson@gmail.com
            </a>
            <span aria-hidden="true">|</span>
            <a
              href="https://www.linkedin.com/in/shunweiwilson/"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <span aria-hidden="true">|</span>
            <span>
              Appreciate your{' '}
              <span onClick={onSecretClick} className="cursor-default">
                patience
              </span>
              , as most of my projects are confidential
            </span>
            <span aria-hidden="true">|</span>
            <span>Now we roll special thanks below</span>
          </div>
        </div>

        {/* Special Thanks Marquee */}
        <div className="w-full overflow-hidden border-t border-[#333333] py-4 mt-4 flex">
          <div className="flex whitespace-nowrap animate-marquee text-[#aaaaaa] text-sm sm:text-base w-max">
            <span className="pr-12">{SPECIAL_THANKS_TEXT}</span>
            <span className="pr-12">{SPECIAL_THANKS_TEXT}</span>
          </div>
        </div>
      </footer>
    </>
  );
};

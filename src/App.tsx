import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowLeft, ArrowRight } from 'lucide-react';
import AddProject from './AddProject';
import { ProjectPage, getProjectSlug, resolveProjectRoute } from './ProjectPage';
import { ThanksPage } from './ThanksPage';
import projectsData from './data/projects.json';

// --- Shared Reusable Components ---

// Scroll Reveal Component using IntersectionObserver
interface FadeUpProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

const FadeUp: React.FC<FadeUpProps> = ({ children, delay = 0, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );

    if (domRef.current) observer.observe(domRef.current);
    return () => {
      if (domRef.current) observer.unobserve(domRef.current);
    };
  }, []);

  return (
    <div
      ref={domRef}
      className={`transform transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// --- Page Sections ---

function Header({
  isSubpage = false,
  onNavigateHome,
}: {
  isSubpage?: boolean;
  onNavigateHome?: (sectionHash?: string) => void;
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  const handleNavClick = (sectionHash?: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    setIsMenuOpen(false);
    if (!onNavigateHome) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (isSubpage || !sectionHash) {
      e.preventDefault();
      onNavigateHome(sectionHash);
    }
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-sm px-6 py-5 transition-all duration-300">
        <div className="max-w-[2560px] mx-auto w-full flex items-center justify-between 2xl:px-12">
          <a
            href="/"
            onClick={handleNavClick()}
            className="text-xl tracking-tight z-50 relative font-normal flex items-center gap-2"
          >
            <span className="w-5 h-5 bg-yellow-400 rounded-full inline-block"></span>
            Wilson Wu
          </a>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 items-center text-xl tracking-tight font-normal">
            <a href={isSubpage ? '/#portfolio' : '#portfolio'} onClick={handleNavClick('#portfolio')} className="link-underline transition-opacity">Featured</a>
            <a href={isSubpage ? '/#more' : '#more'} onClick={handleNavClick('#more')} className="link-underline transition-opacity">Beyond</a>
            <a href={isSubpage ? '/#about' : '#about'} onClick={handleNavClick('#about')} className="link-underline transition-opacity">About</a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden z-50 relative focus:outline-none hover:opacity-60 transition-opacity"
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? <X size={28} strokeWidth={1.5} /> : <Menu size={28} strokeWidth={1.5} />}
          </button>
        </div>
      </nav>

      {/* Fullscreen Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-white z-40 px-6 pt-32 pb-12 flex flex-col gap-8 transition-opacity duration-300 md:hidden ${
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <a href={isSubpage ? '/#portfolio' : '#portfolio'} onClick={handleNavClick('#portfolio')} className="text-[clamp(2.5rem,5vw,4.5rem)] tracking-[-0.03em] link-underline transition-opacity w-fit">Featured</a>
        <a href={isSubpage ? '/#more' : '#more'} onClick={handleNavClick('#more')} className="text-[clamp(2.5rem,5vw,4.5rem)] tracking-[-0.03em] link-underline transition-opacity w-fit">Beyond</a>
        <a href={isSubpage ? '/#about' : '#about'} onClick={handleNavClick('#about')} className="text-[clamp(2.5rem,5vw,4.5rem)] tracking-[-0.03em] link-underline transition-opacity w-fit">About</a>
      </div>
    </>
  );
}

function LoadingDots() {
  const [dots, setDots] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? "" : prev + ".");
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return <span className="inline-block w-[1.5em] text-left">{dots}</span>;
}

function Hero() {
  return (
    <section id="home" className="pt-[68px] pb-24 px-6">
      <div className="max-w-[2560px] mx-auto 2xl:px-12">
        {/* Constrained Video/Image Block */}
        <FadeUp>
          <div className="w-full h-[60vh] md:h-[70vh] lg:aspect-video lg:h-auto lg:max-h-[85vh]">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline
              poster="https://github.com/shunweiwilson/image-storage/blob/main/Wilson_Discuss_Hero.png?raw=true"
              className="w-full h-full object-cover rounded-[16px] border border-[#111111]"
            >
              <source src="https://pub-245e4a1de6a644bc8111a30ee79a941e.r2.dev/Test%20_show_26_fine_tune_compress.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </FadeUp>
        
        {/* Text Block */}
        <div className="mt-8 md:mt-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
            <div className="md:col-span-12">
              <h3 className="text-[clamp(1.8rem,4vw,3rem)] font-normal tracking-[-0.03em] leading-[1.2em] max-w-4xl">
                Instead of being a skyscraper, I always consider myself a bridge, which connects, communicates, and conduces.
              </h3>
            </div>
            <div className="md:col-span-12">
              <p className="text-lg md:text-xl text-[#333333] leading-[1.3em]">
                Wilson Wu, Multi-discipline Design Lead.<br/>
                Crafting meaningful hardware and software experiences, currently @YouTube, Google<LoadingDots />
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export const FEATURED_COUNT = 4;

export interface ProjectItem {
  id: string;
  /** Hidden cards stay in the data file but are not rendered anywhere on the site. */
  hidden?: boolean;
  /**
   * Optional external link, set in the #edit tool. When present the card links
   * straight out to it instead of opening the "password protected" modal.
   */
  url?: string;
  chips: string[];
  img: string;
  /** Wording used when the card sits in the "Featured projects" grid. */
  featured: { title: string; desc: string };
  /** Wording used when the card sits in the "Explore beyond" masonry. */
  explore: { title: string; subtitle: string; weight: string; lines: string[] };
}

// Single source of truth for both sections; the hidden #edit tool reads and writes it.
// Position decides the section: the first FEATURED_COUNT *visible* cards are featured,
// the rest are explore cards. Each card carries both wordings, so moving one across
// that boundary never rewrites its text.
const allProjects: ProjectItem[] = projectsData as ProjectItem[];

// Hidden cards are skipped before the split so the featured grid always has a full set.
const visibleProjects = allProjects.filter((project) => !project.hidden);

const featuredProjects = visibleProjects.slice(0, FEATURED_COUNT).map((project) => ({
  id: project.id,
  title: project.featured.title,
  desc: project.featured.desc,
  chips: project.chips,
  img: project.img,
  url: project.url,
}));

/**
 * Props for a project card's clickable areas. Every card links to its
 * dedicated /project/<slug> subpage using a real <a href> (so Cmd-click,
 * middle-click, and "copy link address" all work natively), while plain
 * left-clicks transition smoothly in the same tab.
 */
const cardLinkProps = (
  slug: string,
  onOpenProject: (slug: string) => void,
): React.ComponentProps<'a'> => ({
  href: `/project/${slug}`,
  onClick: (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onOpenProject(slug);
  },
});

export interface PasswordPromptData {
  title: string;
  desc: React.ReactNode;
  img?: string;
  rankIndex: number;
  useTitleForModal?: boolean;
}

function Projects({ onOpenProject }: { onOpenProject: (slug: string) => void }) {
  return (
    <section id="portfolio" className="pt-12 pb-24 px-6 border-t border-[#111111] scroll-mt-[68px]" data-debug-pt="Portfolio Wrapper TopPad" data-debug-pb="Portfolio Wrapper BtmPad">
      <div className="max-w-[2560px] mx-auto 2xl:px-12">
        <FadeUp>
          <div className="flex flex-row items-center mb-12" data-debug-mb="Header Bottom Margin">
            <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] font-normal tracking-[-0.03em] leading-[1.2em]">
              Featured projects
            </h2>
          </div>
        </FadeUp>
        
        <FadeUp delay={100} className="relative">
          {/* 2x2 Grid Track */}
          <div 
            className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-12 lg:gap-y-16 items-start"
            data-debug-gap="Grid Inner Gap" 
          >
            {featuredProjects.map((project, idx) => {
              const linkProps = cardLinkProps(getProjectSlug(project.id), onOpenProject);
              return (
              <div 
                key={project.id} 
                className="group flex flex-col"
              >
                <a 
                  {...linkProps}
                  className="block overflow-hidden w-full aspect-[4/3] sm:aspect-[16/10] md:aspect-[4/3] xl:aspect-[16/10] mb-6 rounded-[16px] border border-[#111111]" 
                  data-debug-mb="Image to Title Margin"
                >
                  <img 
                    src={project.img} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-[1.03] transition-transform duration-700 ease-out" 
                  />
                </a>
                <div className="w-full">
                  <h3 className="text-[clamp(1.8rem,4vw,3rem)] font-normal tracking-[-0.03em] leading-[1.2em]">
                    <a 
                      {...linkProps}
                      className="inline bg-gradient-to-r from-yellow-300 to-yellow-300 bg-no-repeat bg-[position:0_95%] bg-[length:0%_30%] group-hover:bg-[length:100%_30%] transition-[background-size] duration-500 ease-out"
                    >
                      {project.title}
                    </a>
                  </h3>
                  {project.desc && (
                    <p className="text-lg md:text-xl text-[#111111] leading-[1.3em] mt-4 mb-2" data-debug-mt="Title to Description Margin">
                      {project.desc}
                    </p>
                  )}
                  {project.chips && project.chips.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1 mt-4" data-debug-mt="Description to Chips Margin" data-debug-gap="Chips Internal Layout Gap">
                      <span className="shrink-0 w-6 h-6 flex items-center justify-center text-[10px] sm:text-[11px] font-medium bg-[#111111] text-white rounded-full">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      {project.chips.map((chip, i) => (
                        <span key={i} className="px-2.5 py-[0.1rem] text-[9px] sm:text-[10px] uppercase font-medium border border-[#111111] text-[#111111] rounded-full shrink-0 tracking-wide">
                          {chip}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              );
            })}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

export interface ExploreItem {
  id: string;
  title: string;
  /** Bold lead-in of the description (usually the project or client name). */
  subtitle: string;
  weight: string;
  /** Remaining description lines, rendered one per line after the subtitle. */
  lines: string[];
  chips: string[];
  img: string;
  /** Optional external link; used by Learn more on the project subpage. */
  url?: string;
}

// Source of truth for this section. The hidden #edit tool reads and writes this file.
const explores: ExploreItem[] = visibleProjects.slice(FEATURED_COUNT).map((project) => ({
  id: project.id,
  ...project.explore,
  chips: project.chips,
  img: project.img,
  url: project.url,
}));

/**
 * How many of the explore layouts to rotate through.
 *   3 = the original set: image last (v0), image first (v1), image middle (v2)
 *   2 = drop the image-middle layout, alternate last / first only
 *
 * Override per visit with ?variants=3 or ?variants=2 so both can be compared
 * without a rebuild. Whatever is set here is what the live site uses.
 */
const VARIANT_COUNT = 2;

/**
 * Offsets the rotation by column index. Without it, a card's layout is decided
 * purely by its position, so whenever the column count is a multiple of
 * VARIANT_COUNT every card in a column gets the same layout and the masonry
 * collapses into uniform stripes. Override with ?stagger=0 to see that effect.
 */
const STAGGER_BY_COLUMN = true;

const readPreviewFlags = () => {
  if (typeof window === 'undefined') return { variants: VARIANT_COUNT, stagger: STAGGER_BY_COLUMN };
  const params = new URLSearchParams(window.location.search);
  const requested = Number(params.get('variants'));
  const stagger = params.get('stagger');
  return {
    variants: requested === 2 || requested === 3 ? requested : VARIANT_COUNT,
    stagger: stagger === null ? STAGGER_BY_COLUMN : stagger !== '0',
  };
};

/** Rebuilds the multi-line description node from the structured data. */
const renderExploreDesc = (item: ExploreItem) => (
  <>
    <span className={item.weight}>{item.subtitle}</span>
    {item.lines.map((line, i) => (
      <React.Fragment key={i}>
        <br />
        {line}
      </React.Fragment>
    ))}
  </>
);

const extractPlaintext = (node: React.ReactNode): string => {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(extractPlaintext).join('');
  if (React.isValidElement(node)) {
    if (node.type === 'br') return ' ';
    return extractPlaintext((node.props as any).children);
  }
  return '';
};

function Explore({ onOpenProject }: { onOpenProject: (slug: string) => void }) {
  const { variants: variantCount, stagger } = readPreviewFlags();
  const [hoveredTitle, setHoveredTitle] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(4);
  const colsForWidth = (width: number) => {
    if (width >= 1280) return 4;
    if (width >= 1024) return 3;
    if (width >= 640) return 2;
    return 1;
  };
  const [cols, setCols] = useState(() =>
    typeof window !== 'undefined' ? colsForWidth(window.innerWidth) : 1,
  );

  useEffect(() => {
    const updateCols = () => setCols(colsForWidth(window.innerWidth));
    
    let timeoutId: ReturnType<typeof setTimeout>;
    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(updateCols, 100);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Create strictly separated buckets so items can NEVER reflow to the wrong column
  const isDesktop = cols >= 3;
  const displayedExplores = isDesktop ? explores : explores.slice(0, visibleCount);

  const columnBuckets = Array.from({ length: cols }, () => [] as (typeof explores[0] & { rankIndex: number })[]);
  displayedExplores.forEach((item, index) => {
    columnBuckets[index % cols].push({ ...item, rankIndex: index });
  });

  return (
    <section id="more" className="pt-12 pb-12 px-6 bg-white border-t border-[#111111] scroll-mt-[68px]" data-debug-pt="More Wrapper TopPad" data-debug-pb="More Wrapper BtmPad">
      <div className="max-w-[2560px] mx-auto 2xl:px-12">
        <FadeUp>
          <div className="flex flex-row items-center mb-[48px]">
            <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] font-normal tracking-[-0.03em] leading-[1.2em]">
              Explore beyond
            </h2>
          </div>
        </FadeUp>
        
        <FadeUp delay={100} className="relative">
          {/* Virtual Masonry Flex Columns Container */}
          <div className="flex w-full gap-6 items-start">
            {columnBuckets.map((bucket, colIdx) => (
              <div key={colIdx} className="flex-1 flex flex-col w-full min-w-0">
                {bucket.map((item) => {
                  // On 1–2 columns always use v0; on 3–4 columns step once per row and once per column.
                  const rowInColumn = Math.floor(item.rankIndex / cols);
                  const variant =
                    cols <= 2
                      ? 0
                      : stagger
                        ? (rowInColumn + colIdx) % variantCount
                        : item.rankIndex % variantCount;
                  const desc = renderExploreDesc(item);
                  const linkProps = cardLinkProps(getProjectSlug(item.id), onOpenProject);
              
              const TagsBlock = (
                <div className="flex flex-wrap items-center gap-1 mb-4">
                  <span className="shrink-0 w-6 h-6 flex items-center justify-center text-[10px] sm:text-[11px] font-medium bg-[#111111] text-white rounded-full">
                    {String(item.rankIndex + 1).padStart(2, '0')}
                  </span>
                  {item.chips && item.chips.map((chip, i) => (
                    <span key={i} className="px-2.5 py-[0.1rem] text-[9px] sm:text-[10px] uppercase font-medium border border-[#111111] text-[#111111] rounded-full shrink-0 tracking-wide">
                      {chip}
                    </span>
                  ))}
                </div>
              );

              const TitleBlock = (
                <h3 className="text-[clamp(1.3rem,2vw,1.6rem)] font-normal tracking-[-0.03em] leading-[1.2em] mb-3">
                  <a {...linkProps} className="inline bg-gradient-to-r from-yellow-300 to-yellow-300 bg-no-repeat bg-[position:0_95%] bg-[length:0%_30%] group-hover:bg-[length:100%_30%] transition-[background-size] duration-500 ease-out">
                    {item.title}
                  </a>
                </h3>
              );

              const DescBlock = (
                <p className="text-sm md:text-base text-[#333333] leading-[1.3em] mb-4">
                  {desc}
                </p>
              );

              const ImageBlock = item.img ? (
                <a {...linkProps} className="block w-full overflow-hidden mb-4 rounded-[16px] border border-[#111111] bg-[#f2f2f2]">
                  <img src={item.img} className="w-full h-auto object-cover transform group-hover:scale-[1.03] transition-transform duration-700 ease-out" alt={item.title} />
                </a>
              ) : null;

              return (
                <div 
                  key={item.title} 
                  className="explore-item break-inside-avoid block mb-[36px]"
                  data-idx={item.rankIndex}
                  onMouseEnter={() => setHoveredTitle(item.title)}
                  onMouseLeave={() => setHoveredTitle(null)}
                >
                  <div 
                    className={`group transition-opacity duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                      hoveredTitle === item.title 
                        ? 'opacity-100 z-10 relative' 
                        : hoveredTitle 
                          ? 'opacity-[45%] z-0' 
                          : 'opacity-100 z-0'
                    }`}
                  >
                    {variant === 0 && (
                      <>
                        {TagsBlock}
                        {TitleBlock}
                        {DescBlock}
                        {ImageBlock}
                      </>
                    )}
                    {variant === 1 && (
                      <>
                        {ImageBlock}
                        {TagsBlock}
                        {TitleBlock}
                        {DescBlock}
                      </>
                    )}
                    {variant === 2 && (
                      <>
                        {TagsBlock}
                        {TitleBlock}
                        {ImageBlock}
                        {DescBlock}
                      </>
                    )}
                  </div>
                </div>
              );
            })}
              </div>
            ))}
          </div>

          {!isDesktop && visibleCount < explores.length && (
            <div className="flex justify-center mt-4">
              <button 
                onClick={() => setVisibleCount(prev => prev + 4)}
                className="h-12 px-8 flex items-center justify-center border border-[#111111] rounded-full text-sm font-medium hover:bg-[#111111] hover:text-white transition-colors"
              >
                Show more
              </button>
            </div>
          )}
        </FadeUp>
      </div>
    </section>
  );
}

const clientData = [
  { items: [
    { name: "Google", url: "https://about.google/" },
    { name: "YouTube", url: "https://www.youtube.com/" },
    { name: "P&G", url: "https://us.pg.com/" },
    { name: "Eli Lilly", url: "https://www.lilly.com/" },
    { name: "Trend Micro", url: "https://www.trendmicro.com/" }
  ] },
  { items: [
    { name: "HTC-DeepQ", url: "https://www.htc.com/" },
    { name: "Verily Life Sciences", url: "https://verily.com/" },
    { name: "CviLux Group", url: "https://www.cvilux.com/" },
    { name: "California College of the Arts", url: "https://www.cca.edu/" },
    { name: "ADPList", url: "https://adplist.org/" }
  ] },
  { items: [
    { name: "Dubberly Design Office", url: "https://www.dubberly.com/" },
    { name: "Dong Hai Hospital", url: null },
    { name: "The Crucible", url: "https://www.thecrucible.org/" },
    { name: "New School of San Francisco", url: "https://www.newschoolsf.org/" },
    { name: "Bridge Consulting", url: null }
  ] }
];

function Footer({ onOpenThanks }: { onOpenThanks: () => void }) {
  const handleThanksClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onOpenThanks();
  };

  return (
    <footer id="about" className="bg-[#111111] text-white pt-24 pb-12 px-6 scroll-mt-[68px]">
      <div className="max-w-[2560px] mx-auto 2xl:px-12">
        <FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-y-16 gap-x-8 md:items-start">
            
            {/* Nested wrapper for Info and Text so they match each other's height */}
            <div className="md:col-span-9 grid grid-cols-1 md:grid-cols-9 gap-y-16 gap-x-8 items-stretch">
              {/* About Info */}
              <div className="md:col-span-4 lg:col-span-3 flex flex-col justify-between">
                <div>
                  <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] font-normal tracking-[-0.03em] leading-[1.2em]">About</h2>
                </div>
                <div className="mt-12 md:mt-0">
                  <p className="text-[#aaaaaa] text-lg leading-[1.3em] flex flex-col items-start gap-1">
                    <a href="mailto:shunweiwilson@gmail.com" className="link-underline hover:text-white transition-colors w-fit break-all sm:break-normal">shunweiwilson@gmail.com</a>
                    <a href="https://www.linkedin.com/in/shunweiwilson/" target="_blank" rel="noopener noreferrer" className="link-underline hover:text-white transition-colors w-fit">LinkedIn</a>
                    <a href="https://www.google.com/maps/place/San+Francisco+Bay+Area,+CA/" target="_blank" rel="noopener noreferrer" className="link-underline hover:text-white transition-colors w-fit">San Francisco, CA</a>
                  </p>
                </div>
              </div>

              {/* About Text */}
              <div className="md:col-span-5 md:col-start-5 lg:col-span-6 lg:col-start-4">
                <div className="text-[#aaaaaa] text-lg font-normal leading-[1.4em] tracking-normal space-y-8">
                  <p>
                    Wilson Wu is a design leader working at the intersection of hardware, software, and story. He creates positive impact for startups, in-house teams, agencies, and freelance projects across the world.
                  </p>
                  <p>
                    Currently at YouTube, he advances the televison experience—pushing the next wave of TV interactivity for impact at a global scale. He also serves as Industry Professional Advisor at California College of the Arts, bridging the gap between academic and industries.
                  </p>
                  <p>
                    In his former role at Verily (Google X’s life sciences arm), Wilson was a founding designer on multiple innovative hardware + software intergrated UX projects. His past roles also include Google Fi, Dubberly Design Office, HTC and Trend Micro.
                  </p>
                  <p>
                    His work has been recognized by Fast Company’s Innovation by Design (Best Design North America, 2023; Health, 2023), IDSA’s International Design Excellence Awards (Bronze; People’s Choice, 2023), the IxDA Interaction Awards (Shortlist, 2024), the Google GUXIES (Service Design Winner, 2024), and the YODEX Venture Challenge (Bronze, 2018). He also served as judge in Google GUXIES 2025.
                  </p>
                  <p>
                    He holds an MDes in Interaction Design (HCI) from California College of the Arts, with prior studies at National Taiwan University of Science and Technology and a B.A. in Industrial Design from Shih Chien University.
                  </p>
                </div>
              </div>
            </div>

            {/* Secondary Image */}
            <div className="md:col-span-3 md:col-start-10 h-[50vh] md:h-[60vh] rounded-[16px] border border-[#111111] overflow-hidden">
              <img 
                src="https://github.com/shunweiwilson/image-storage/blob/main/Wilson_Hero_1.png?raw=true" 
                className="w-full h-full object-cover" 
                alt="Wilson Wu" 
              />
            </div>
          </div>
        </FadeUp>

        {/* Partnered Organizations */}
        <FadeUp delay={100}>
          <div className="mt-32 pt-16 border-t border-[#333333]">
            <h3 className="text-[clamp(1.5rem,3vw,2.5rem)] font-normal tracking-[-0.03em] leading-[1.2em] mb-12">
              Notable partnered organizations
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {clientData.map((col, idx) => (
                <div key={idx} className="flex flex-col gap-4">
                  <div className="text-lg md:text-xl font-normal leading-[1.4em] tracking-normal space-y-4 text-[#aaaaaa]">
                    {col.items.map((item, i) => (
                      <p key={i}>
                        {item.url ? (
                          <a href={item.url} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-white transition-colors group inline-flex items-center gap-1">
                            {item.name} <ArrowRight size={18} strokeWidth={2} className="inline-block transition-transform duration-300 group-hover:-rotate-45 group-hover:translate-x-1 group-hover:-translate-y-1" />
                          </a>
                        ) : (
                          `${item.name}`
                        )}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeUp>

        {/* Big Footer Logo */}
        <FadeUp delay={200}>
          <div id="contact" className="mt-12 pt-12 border-t border-[#333333] mb-24 flex justify-start scroll-mt-24">
            <h2 className="text-[clamp(3.5rem,8vw,7rem)] font-normal tracking-[-0.04em] text-white leading-[1.1em] text-left max-w-5xl">
              If you are interested in learning more, let's connect and talk.
            </h2>
          </div>
        </FadeUp>
        
        {/* Credits */}
        <div className="text-[#aaaaaa] text-base mb-0 flex flex-wrap items-center gap-x-2 gap-y-1">
          <a href="mailto:shunweiwilson@gmail.com" className="link-underline hover:text-white transition-colors">shunweiwilson@gmail.com</a>
          <span aria-hidden="true">|</span>
          <a href="https://www.linkedin.com/in/shunweiwilson/" target="_blank" rel="noopener noreferrer" className="link-underline hover:text-white transition-colors">LinkedIn</a>
          <span aria-hidden="true">|</span>
          <a href="/thanks" onClick={handleThanksClick} className="link-underline hover:text-white transition-colors">Special Thanks</a>
        </div>
      </div>
    </footer>
  );
}

// --- Debug Overlay Component ---
const DebugOverlay = () => {
  const [info, setInfo] = useState<{
    w: number, h: number, x: number, y: number, 
    tag: string, classes: string, name: string,
    spacing: { pt: string, pb: string, mt: string, mb: string, gap: string }
  } | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target || target.closest('.debug-ui-ignore')) return;
      
      const rect = target.getBoundingClientRect();
      const comp = window.getComputedStyle(target);
      
      let classStr = '';
      if (typeof target.className === 'string') {
        const cleaned = target.className.replace('debug-mode', '').trim();
        classStr = cleaned.split(' ').slice(0, 4).join(' ') + (cleaned.split(' ').length > 4 ? '...' : '');
      }

      // Generate context name
      const parentSection = target.closest('section, footer, nav');
      const sectionName = parentSection ? 
          (parentSection.id.charAt(0).toUpperCase() + parentSection.id.slice(1)) 
          : 'Page';
      const tagContext = target.tagName.toLowerCase();
      
      let contextName = `${sectionName} ${tagContext}`;
      if (target.tagName === 'SECTION' || target.tagName === 'FOOTER' || target.tagName === 'NAV') contextName = `${sectionName} Wrapper`;
      if (typeof target.className === 'string' && target.className.includes('grid')) contextName += ' Grid';
      if (typeof target.className === 'string' && target.className.includes('flex')) contextName += ' Flex';

      setInfo({
        w: Math.round(rect.width),
        h: Math.round(rect.height),
        x: e.clientX,
        y: e.clientY,
        tag: target.tagName.toLowerCase(),
        classes: classStr,
        name: contextName,
        spacing: {
          pt: comp.paddingTop !== '0px' ? comp.paddingTop : '',
          pb: comp.paddingBottom !== '0px' ? comp.paddingBottom : '',
          mt: comp.marginTop !== '0px' ? comp.marginTop : '',
          mb: comp.marginBottom !== '0px' ? comp.marginBottom : '',
          gap: comp.gap !== 'normal' && comp.gap !== '0px 0px' && comp.gap !== '0px' ? comp.gap : ''
        }
      });
      
      // Temporarily add a data attribute to highlight the specific element
      document.querySelectorAll('[data-debug-hover="true"]').forEach(el => el.removeAttribute('data-debug-hover'));
      target.setAttribute('data-debug-hover', 'true');
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.querySelectorAll('[data-debug-hover="true"]').forEach(el => el.removeAttribute('data-debug-hover'));
    };
  }, []);

  if (!info) return null;

  return (
    <div 
      className="debug-ui-ignore fixed z-[1000] pointer-events-none bg-[#111111]/95 backdrop-blur-sm border border-[#333333] text-white text-[11px] font-mono px-3 py-2.5 rounded-md shadow-2xl transition-none flex flex-col gap-1 w-[180px]"
      style={{ left: Math.min(info.x + 15, window.innerWidth - 190), top: Math.min(info.y + 15, window.innerHeight - 150) }}
    >
      <div className="text-[10px] bg-[#333] text-[#ddd] px-1.5 py-0.5 rounded-[3px] mb-1 truncate">
        {info.name}
      </div>
      <div className="flex justify-between items-center mb-1 border-b border-[#333333] pb-1">
        <span className="font-bold text-[#ff0080]">&lt;{info.tag}&gt;</span>
        <span className="text-[10px]">
          <span className="text-[#888888]">W</span><span className="text-white">{info.w}</span>
          <span className="text-[#00bfff] ml-1">H</span><span className="font-bold text-white">{info.h}</span>
        </span>
      </div>
      
      {(info.spacing.mt || info.spacing.mb || info.spacing.pt || info.spacing.pb || info.spacing.gap) ? (
        <div className="flex flex-col gap-[2px] text-[10px] mt-1 bg-[#000000]/50 p-1.5 rounded-sm">
          {info.spacing.mt && <div className="text-[#ffb86c] flex justify-between"><span>Margin Top:</span> <span>↑ {info.spacing.mt}</span></div>}
          {info.spacing.pt && <div className="text-[#8be9fd] flex justify-between"><span>Padding Top:</span> <span>⇡ {info.spacing.pt}</span></div>}
          
          {info.spacing.gap && <div className="text-[#50fa7b] flex justify-between font-bold"><span>Inner Gap:</span> <span>⟷ {info.spacing.gap}</span></div>}
          
          {info.spacing.pb && <div className="text-[#8be9fd] flex justify-between"><span>Padding Btm:</span> <span>⇣ {info.spacing.pb}</span></div>}
          {info.spacing.mb && <div className="text-[#ffb86c] flex justify-between"><span>Margin Btm:</span> <span>↓ {info.spacing.mb}</span></div>}
        </div>
      ) : (
        <div className="text-[#555555] text-[9px] italic mt-1">No major spacing detected</div>
      )}

      {info.classes && (
        <div className="text-[#888888] text-[9px] truncate mt-1 pt-1 border-t border-[#222222]">{info.classes}</div>
      )}
    </div>
  );
};

// Internal component so each marker can maintain its own copied state
const StaticMarker: React.FC<{ m: {type: string, val: string, x: number, y: number, name: string}, i: number }> = ({ m, i }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    // Format: "Name of the gap" - "number"px
    const textToCopy = `"${m.name}" - "${parseFloat(m.val)}"px`;
    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  const isPadding = m.type === 'pt' || m.type === 'pb';
  const isGap = m.type === 'gap';
  const bgClass = isGap ? 'bg-[#50fa7b] text-[#111111] border-[#3ecf62]' 
               : isPadding ? 'bg-[#8be9fd] text-[#111111] border-[#69c7db]' 
               : 'bg-[#ffb86c] text-[#111111] border-[#dc9d5a]';
  const icon = m.type === 'gap' ? '⟷ ' : m.type === 'pt' ? '⇡ ' : m.type === 'pb' ? '⇣ ' : m.type === 'mt' ? '↑ ' : '↓ ';
  
  return (
    <div 
      style={{ left: m.x, top: m.y, transform: 'translate(-50%, -50%)' }} 
      className={`absolute flex flex-row items-center opacity-90 hover:opacity-100 hover:z-[999] transition-opacity pointer-events-auto cursor-copy group`}
      onClick={handleCopy}
      title="Click to copy measurement"
    >
      <div className="bg-[#111111] text-white text-[8px] font-sans px-1.5 py-[1.5px] rounded-l-[3px] border border-r-0 border-[#333333] tracking-wide whitespace-nowrap shadow-md h-[18px] flex items-center group-hover:bg-[#222] transition-colors">
        {copied ? 'Copied ✓' : m.name}
      </div>
      <div className={`text-[10px] font-bold font-mono px-2 py-[1px] rounded-r-[3px] border whitespace-nowrap shadow-md h-[18px] flex items-center ${copied ? 'bg-white text-black' : bgClass}`}>
        {icon}{m.val}
      </div>
    </div>
  );
};

// --- Static Redlines Overlay ---
const StaticRedlines = () => {
  const [markers, setMarkers] = useState<{name: string, type: string, val: string, x: number, y: number}[]>([]);

  useEffect(() => {
    const updateMarkers = () => {
      const newMarkers: {name: string, type: string, val: string, x: number, y: number}[] = [];
      const elements = document.querySelectorAll('.debug-mode *');
      
      elements.forEach(el => {
        if (el.tagName === 'SVG' || el.tagName === 'PATH' || el.tagName === 'IMG' || el.closest('.debug-ui-ignore')) return;
        
        const rect = el.getBoundingClientRect();
        // Only process visible, reasonably sized elements
        if (rect.width === 0 || rect.height === 0) return;

        const comp = window.getComputedStyle(el);
        const scrollY = window.scrollY;
        const scrollX = window.scrollX;

        const gap = parseFloat(comp.gap) || 0;
        const pt = parseFloat(comp.paddingTop) || 0;
        const pb = parseFloat(comp.paddingBottom) || 0;
        const mt = parseFloat(comp.marginTop) || 0;
        const mb = parseFloat(comp.marginBottom) || 0;

        const elX = rect.left + scrollX;
        const elY = rect.top + scrollY;

        // Generate a friendly name based on context
        const parentSection = el.closest('section, footer, nav');
        const sectionName = parentSection ? 
            (parentSection.id.charAt(0).toUpperCase() + parentSection.id.slice(1)) 
            : 'Page';
        const tagContext = el.tagName.toLowerCase();
        
        // Determine custom names
        // e.g. <div data-debug-gap="Carousel Inner Gap"> -> maps to exact name and bypasses gap >= 24 check
        const gapName = el.getAttribute('data-debug-gap');
        const ptName = el.getAttribute('data-debug-pt');
        const pbName = el.getAttribute('data-debug-pb');
        const mtName = el.getAttribute('data-debug-mt');
        const mbName = el.getAttribute('data-debug-mb');

        const createName = (prop: string) => {
           let n = `${sectionName} ${tagContext}`;
           if (el.tagName === 'SECTION' || el.tagName === 'FOOTER' || el.tagName === 'NAV') n = `${sectionName} Wrapper`;
           if (el.className && typeof el.className === 'string' && el.className.includes('grid')) n += ' Grid';
           if (el.className && typeof el.className === 'string' && el.className.includes('flex')) n += ' Flex';
           return n;
        };

        // Thresholds to prevent absolute visual chaos from every single 4px margin
        // Bypassed if explicit name is attached
        if (gap >= 24 || gapName) {
          newMarkers.push({ name: gapName || `${createName('gap')}`, type: 'gap', val: comp.gap, x: elX + rect.width/2, y: elY + rect.height/2 });
        }
        if (pt >= 40 || ptName) {
           newMarkers.push({ name: ptName || `${createName('pt')} TopPad`, type: 'pt', val: comp.paddingTop, x: elX + 40, y: elY + Math.min(pt/2, 24) });
        }
        if (pb >= 40 || pbName) {
           newMarkers.push({ name: pbName || `${createName('pb')} BtmPad`, type: 'pb', val: comp.paddingBottom, x: elX + 40, y: elY + rect.height - Math.min(pb/2, 24) });
        }
        if ((mt >= 32 && el.tagName !== 'BODY') || mtName) {
           newMarkers.push({ name: mtName || `${createName('mt')} TopMargin`, type: 'mt', val: comp.marginTop, x: elX + Math.min(rect.width/2, 100), y: elY - Math.min(mt/2, 24) });
        }
        if ((mb >= 32 && el.tagName !== 'BODY') || mbName) {
           newMarkers.push({ name: mbName || `${createName('mb')} BtmMargin`, type: 'mb', val: comp.marginBottom, x: elX + Math.min(rect.width/2, 100), y: elY + rect.height + Math.min(mb/2, 24) });
        }
      });
      setMarkers(newMarkers);
    };

    // Update slightly separated from framerate to protect performance
    const interval = setInterval(updateMarkers, 600);
    updateMarkers(); 
    
    // Explicitly update on scroll so the absolute positioning tracks movement
    window.addEventListener('resize', updateMarkers);
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', updateMarkers);
    };
  }, []);

  return (
    <div className="absolute inset-0 z-[998] pointer-events-none overflow-hidden debug-ui-ignore">
      {markers.map((m, i) => (
        <StaticMarker key={i} m={m} i={i} />
      ))}
    </div>
  );
};

// --- Ruler Overlay Component ---
const RulerOverlay = () => {
  const [start, setStart] = useState<{x: number, y: number} | null>(null);
  const [end, setEnd] = useState<{x: number, y: number} | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleMouseDown = (e: React.MouseEvent) => {
    // Only engage if they clicked the general overlay background, not on a specific debug tool
    if ((e.target as HTMLElement).closest('.debug-ui-ignore-click')) return;
    setStart({ x: e.clientX, y: e.clientY });
    setEnd({ x: e.clientX, y: e.clientY });
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setEnd({ x: e.clientX, y: e.clientY });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Double click clears the ruler
  const handleDoubleClick = () => {
    setStart(null);
    setEnd(null);
    setIsDragging(false);
  };

  const dx = end && start ? Math.abs(end.x - start.x) : 0;
  const dy = end && start ? Math.abs(end.y - start.y) : 0;
  const dist = Math.round(Math.sqrt(dx * dx + dy * dy));

  return (
    <div 
      className="fixed inset-0 z-[1002] cursor-crosshair debug-ui-ignore"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onDoubleClick={handleDoubleClick}
      onContextMenu={(e) => { e.preventDefault(); handleDoubleClick(); }}
      style={{ backgroundColor: isDragging ? 'rgba(0,0,0,0.05)' : 'transparent' }}
    >
      {/* Instructions appear when hovering but not actively measuring */}
      {!start && !isDragging && (
        <div className="absolute top-6 left-[50%] -translate-x-[50%] bg-[#111] text-white px-4 py-2 rounded-full text-xs font-mono shadow-xl pointer-events-none opacity-80 backdrop-blur-md">
          📐 Ruler Tool: Click & drag to measure. Double-Click or Right-Click to clear.
        </div>
      )}

      {start && end && (
        <>
          <svg className="w-full h-full pointer-events-none absolute inset-0">
            {/* Visual Diagonal Line */}
            <line x1={start.x} y1={start.y} x2={end.x} y2={end.y} stroke="#ff0080" strokeWidth="2" strokeDasharray="4 4" />
            
            {/* Triangle bounding guides */}
            <line x1={start.x} y1={start.y} x2={end.x} y2={start.y} stroke="#00bfff" strokeWidth="1" strokeDasharray="2 2" opacity="0.6" />
            <line x1={end.x} y1={start.y} x2={end.x} y2={end.y} stroke="#50fa7b" strokeWidth="1" strokeDasharray="2 2" opacity="0.6" />
            
            {/* Start point dot */}
            <circle cx={start.x} cy={start.y} r="4" fill="#ff0080" />
            {/* End point dot */}
            <circle cx={end.x} cy={end.y} r="4" fill="#ff0080" />
          </svg>
          
          <div 
            className="absolute bg-[#111111]/95 backdrop-blur-sm border border-[#333333] text-white text-[11px] font-mono px-3 py-2 rounded-md shadow-2xl flex flex-col gap-1 pointer-events-none"
            style={{
              left: Math.min(end.x + 15, window.innerWidth - 120),
              top: Math.min(end.y + 15, window.innerHeight - 80)
            }}
          >
            <div className="font-bold text-[#ff0080]">Dist: {dist}px</div>
            <div className="flex gap-3 pt-1 border-t border-[#333333]">
              <span className="text-[#00bfff]">W: {dx}px</span>
              <span className="text-[#50fa7b]">H: {dy}px</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

// --- Main App Entry ---

export default function App() {
  const [isDebug, setIsDebug] = useState(false);
  const [isMeasuring, setIsMeasuring] = useState(false);
  const [passwordPromptData, setPasswordPromptData] = useState<PasswordPromptData | null>(null);
  const [hash, setHash] = useState(() => (typeof window !== 'undefined' ? window.location.hash : ''));
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/',
  );
  const internalNavDepthRef = useRef(0);
  const homeScrollYRef = useRef<number | null>(null);
  const debugKeyTimesRef = useRef<number[]>([]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMeasuring(false);
        setPasswordPromptData(null);
        debugKeyTimesRef.current = [];
        return;
      }

      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;

      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        target?.isContentEditable
      ) {
        return;
      }

      if (e.key.toLowerCase() === 'd') {
        const now = Date.now();
        const recent = debugKeyTimesRef.current.filter((t) => now - t < 700);
        recent.push(now);
        if (recent.length >= 3) {
          debugKeyTimesRef.current = [];
          setIsDebug((prev) => {
            if (prev) setIsMeasuring(false);
            return !prev;
          });
        } else {
          debugKeyTimesRef.current = recent;
        }
      } else if (e.key.length === 1) {
        debugKeyTimesRef.current = [];
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Hidden authoring route: append #edit to the URL to open the project tool.
  // #add is the old name, kept working so existing bookmarks still open it.
  useEffect(() => {
    const handleHashChange = () => setHash(window.location.hash);
    const handlePopState = () => {
      internalNavDepthRef.current = Math.max(0, internalNavDepthRef.current - 1);
      setPathname(window.location.pathname);
      setHash(window.location.hash);
      setPasswordPromptData(null);
      if (window.location.pathname === '/' && homeScrollYRef.current !== null) {
        const y = homeScrollYRef.current;
        homeScrollYRef.current = null;
        requestAnimationFrame(() => window.scrollTo({ top: y, behavior: 'auto' }));
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const isThanksRoute = /^\/thanks\/?$/i.test(pathname);
  const projectRouteMatch = pathname.match(/^\/project\/([^/]+)\/?$/i);
  const resolvedProject = projectRouteMatch
    ? resolveProjectRoute(projectRouteMatch[1], allProjects)
    : null;
  const isProjectRoute = Boolean(projectRouteMatch);

  // Canonicalize legacy full-ID URLs (e.g. /project/quo-anonymous-std-ai-consultant -> /project/quo) and /thanks/
  useEffect(() => {
    if (resolvedProject && projectRouteMatch) {
      const canonicalPath = `/project/${resolvedProject.canonicalSlug}`;
      if (window.location.pathname !== canonicalPath) {
        window.history.replaceState(null, '', canonicalPath + window.location.hash);
        setPathname(canonicalPath);
      }
    } else if (isThanksRoute && window.location.pathname !== '/thanks') {
      window.history.replaceState(null, '', '/thanks' + window.location.hash);
      setPathname('/thanks');
    }
  }, [resolvedProject, projectRouteMatch, isThanksRoute]);

  // Keep browser tab title aligned with active view
  useEffect(() => {
    if (isThanksRoute) {
      document.title = 'Special Thanks | Wilson Wu';
    } else if (resolvedProject) {
      document.title = `${resolvedProject.page.title} | Wilson Wu`;
    } else {
      document.title = 'Wilson Wu | Design';
    }
  }, [isThanksRoute, resolvedProject]);

  const openProject = (slug: string) => {
    if (pathname === '/') {
      homeScrollYRef.current = window.scrollY;
    }
    internalNavDepthRef.current += 1;
    const nextPath = `/project/${slug}`;
    window.history.pushState({ fromHome: pathname === '/' }, '', nextPath);
    setPathname(nextPath);
    setHash('');
    setPasswordPromptData(null);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openThanks = () => {
    if (isThanksRoute) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (pathname === '/') {
      homeScrollYRef.current = window.scrollY;
    }
    internalNavDepthRef.current += 1;
    window.history.pushState({ fromHome: pathname === '/' }, '', '/thanks');
    setPathname('/thanks');
    setHash('');
    setPasswordPromptData(null);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const navigateHome = (sectionHash?: string) => {
    internalNavDepthRef.current += 1;
    const targetUrl = sectionHash ? `/${sectionHash}` : '/';
    window.history.pushState(null, '', targetUrl);
    setPathname('/');
    setHash(sectionHash || '');
    setPasswordPromptData(null);
    if (sectionHash) {
      const targetId = sectionHash.replace(/^#/, '');
      requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleBackFromSubpage = () => {
    if (internalNavDepthRef.current > 0 && window.history.length > 1) {
      window.history.back();
      return;
    }
    navigateHome();
  };

  if (hash === '#edit' || hash === '#add') {
    return <AddProject />;
  }

  return (
    // Top-level wrapper applying system typography constraints
    <div className={`relative font-['Helvetica_Neue',-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,sans-serif] text-[#111111] bg-white antialiased overflow-x-hidden selection:bg-[#111111] selection:text-white ${isDebug ? 'debug-mode' : ''}`}>
      {isDebug && (
        <>
          <style dangerouslySetInnerHTML={{__html: `
            .debug-mode * {
              outline: 1px dashed rgba(255, 0, 128, 0.4) !important;
            }
            .debug-mode section, .debug-mode footer, .debug-mode nav {
              outline: 2px solid rgba(0, 191, 255, 0.8) !important;
              background: rgba(0, 191, 255, 0.05) !important;
            }
            .debug-mode [data-debug-hover="true"] {
              outline: 2px solid #ff0080 !important;
              background: rgba(255, 0, 128, 0.1) !important;
              cursor: crosshair !important;
            }
          `}} />
          <StaticRedlines />
          {!isMeasuring && <DebugOverlay />}
        </>
      )}

      {isMeasuring && <RulerOverlay />}

      <Header isSubpage={isProjectRoute || isThanksRoute} onNavigateHome={navigateHome} />

      {isThanksRoute ? (
        <ThanksPage onBack={handleBackFromSubpage} onOpenThanks={openThanks} />
      ) : resolvedProject ? (
        <ProjectPage
          project={resolvedProject.project}
          page={resolvedProject.page}
          onBack={handleBackFromSubpage}
          onLearnMore={() =>
            setPasswordPromptData({
              title: resolvedProject.page.title,
              desc: resolvedProject.page.subtitle,
              img: resolvedProject.page.heroImg || resolvedProject.project.img,
              rankIndex: 0,
              useTitleForModal: true,
            })
          }
          onOpenThanks={openThanks}
        />
      ) : isProjectRoute ? (
        <main className="min-h-[70vh] pt-[120px] pb-24 px-6 sm:px-8 flex items-center justify-center">
          <div className="max-w-md text-center flex flex-col items-center gap-6">
            <h1 className="text-4xl font-normal tracking-[-0.02em] text-[#111111]">
              Project not found
            </h1>
            <p className="text-base text-[#333333] leading-[1.6]">
              The project page you're looking for doesn't exist or has moved.
            </p>
            <a
              href="/"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                  e.preventDefault();
                  navigateHome();
                }
              }}
              className="inline-flex items-center justify-center rounded-full border-2 border-[#111111] px-6 py-2 text-base font-medium text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
            >
              ← Back to portfolio
            </a>
          </div>
        </main>
      ) : (
        <>
          <main className="min-h-screen">
            <Hero />
            <Projects onOpenProject={openProject} />
            <Explore onOpenProject={openProject} />
          </main>
          <Footer onOpenThanks={openThanks} />
        </>
      )}

      {/* Floating Debug Tools Container */}
      <div className="debug-ui-ignore debug-ui-ignore-click fixed bottom-6 right-6 z-[999] flex gap-3">
        {isDebug && (
          <button 
            onClick={() => setIsMeasuring(prev => !prev)}
            className={`bg-[#222] hover:bg-[#333] text-white px-5 py-3 rounded-full font-mono text-sm tracking-wide shadow-2xl transition-all border ${isMeasuring ? 'border-[#ff0080] text-[#ff0080]' : 'border-transparent'}`}
            style={{ backdropFilter: 'blur(10px)' }}
          >
            {isMeasuring ? 'Exit Ruler ✕' : '📐 Ruler Tool'}
          </button>
        )}
      </div>

      {/* Fake Password Modal */}
      <div 
        className={`fixed inset-0 z-[100] flex items-center justify-center p-4 transition-all duration-300 ${
          passwordPromptData ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Overlay backdrop */}
        <div 
          className="absolute inset-0 bg-[#111111]/40 backdrop-blur-sm" 
          onClick={() => setPasswordPromptData(null)}
        ></div>
        
        {/* Modal content */}
        <div className={`relative bg-white border border-[#111111] rounded-[16px] w-full max-w-[420px] shadow-2xl transform transition-transform duration-300 overflow-hidden flex flex-col ${passwordPromptData ? 'translate-y-0 scale-100' : 'translate-y-8 scale-95'}`}>
          
          {passwordPromptData?.img && (
            <div className="w-full aspect-[16/9] border-b border-[#111111] relative overflow-hidden bg-[#f2f2f2]">
              <img src={passwordPromptData.img} alt={passwordPromptData.title} className="w-full h-full object-cover" />
              <button 
                onClick={() => setPasswordPromptData(null)} 
                className="absolute top-4 right-4 bg-white/80 backdrop-blur-md rounded-full p-2 text-[#111111] hover:bg-white transition-colors focus:outline-none border border-[#111111]"
                aria-label="Close"
              >
                <X size={20} strokeWidth={2} />
              </button>
            </div>
          )}

          <div className="p-6 sm:p-8">
            {!passwordPromptData?.img && (
              <button 
                onClick={() => setPasswordPromptData(null)} 
                className="absolute top-5 right-5 text-[#aaaaaa] hover:text-[#111111] transition-colors focus:outline-none"
                aria-label="Close"
              >
                <X size={24} strokeWidth={1.5} />
              </button>
            )}

            <>
              <h3 className="text-[clamp(1.3rem,2.5vw,1.8rem)] font-normal tracking-[-0.03em] leading-[1.2em] mb-3">
                Private Project
              </h3>
              <p className="text-sm md:text-base text-[#333333] leading-[1.4em] mb-6">
                The in-depth process for <span className="font-semibold text-[#111111]">"{passwordPromptData ? (passwordPromptData.useTitleForModal ? passwordPromptData.title : extractPlaintext(passwordPromptData.desc)) : ''}"</span> is currently held privately. If you've been given a password, I invite you to enter it below to see the work.
              </p>
            </>
            
            <form onSubmit={(e) => { e.preventDefault(); setPasswordPromptData(null); }} className="relative flex items-center mb-4">
              <input 
                type="password" 
                placeholder="Enter the magic word..." 
                className="w-full border border-[#111111] rounded-full bg-white pl-5 pr-12 py-3 text-sm md:text-base text-[#111111] focus:outline-none focus:ring-2 focus:ring-yellow-300 transition-all placeholder:text-[#aaaaaa]"
              />
              <button 
                type="submit"
                aria-label="Submit password"
                className="absolute right-1.5 w-9 h-9 flex items-center justify-center bg-[#111111] text-white rounded-full hover:bg-[#333333] transition-transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-yellow-300"
              >
                <ArrowRight size={16} strokeWidth={2} />
              </button>
            </form>

            <a 
              href="#contact" 
              onClick={(e) => {
                e.preventDefault();
                setPasswordPromptData(null);
                requestAnimationFrame(() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                });
              }} 
              className="w-full flex items-center justify-center bg-white text-[#111111] border border-[#111111] rounded-full py-3 px-5 font-medium uppercase tracking-wide text-xs sm:text-sm hover:bg-[#111111] hover:text-white transition-colors"
            >
              Don't have the password? Let's chat
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
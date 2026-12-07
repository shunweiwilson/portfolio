import React from 'react';

interface CompactFooterProps {
  onOpenThanks: () => void;
}

export const CompactFooter: React.FC<CompactFooterProps> = ({ onOpenThanks }) => {
  const handleThanksClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onOpenThanks();
  };

  return (
    <footer className="bg-[#111111] text-white pt-24 pb-12">
      <div className="max-w-[2560px] mx-auto px-6 2xl:px-12">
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
          <a
            href="/thanks"
            onClick={handleThanksClick}
            className="link-underline hover:text-white transition-colors"
          >
            Special Thanks
          </a>
        </div>
      </div>
    </footer>
  );
};

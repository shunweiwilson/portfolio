import React, { useEffect, useState } from 'react';

interface SanFranciscoTime {
  hour: string;
  minute: string;
  dayPeriod: string;
  offset: string;
  key: string;
}

const getSanFranciscoTime = (date: Date): SanFranciscoTime => {
  const timeParts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).formatToParts(date);

  const hour = timeParts.find((p) => p.type === 'hour')?.value ?? '12';
  const minute = timeParts.find((p) => p.type === 'minute')?.value ?? '00';
  const dayPeriod = (timeParts.find((p) => p.type === 'dayPeriod')?.value ?? 'AM').toUpperCase();

  let offset = 'GMT-8';
  try {
    const tzParts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Los_Angeles',
      timeZoneName: 'shortOffset',
    }).formatToParts(date);
    const raw = tzParts.find((p) => p.type === 'timeZoneName')?.value;
    if (raw && /^GMT[+-]\d+/.test(raw)) {
      offset = raw;
    } else if (raw === 'PDT') {
      offset = 'GMT-7';
    } else if (raw === 'PST') {
      offset = 'GMT-8';
    }
  } catch {
    const shortParts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Los_Angeles',
      timeZoneName: 'short',
    }).formatToParts(date);
    const raw = shortParts.find((p) => p.type === 'timeZoneName')?.value;
    offset = raw === 'PDT' ? 'GMT-7' : 'GMT-8';
  }

  return {
    hour,
    minute,
    dayPeriod,
    offset,
    key: `${hour}:${minute} ${dayPeriod} ${offset}`,
  };
};

export const SanFranciscoClock: React.FC = () => {
  const [time, setTime] = useState<SanFranciscoTime>(() => getSanFranciscoTime(new Date()));

  useEffect(() => {
    const sync = () => {
      const next = getSanFranciscoTime(new Date());
      setTime((prev) => (prev.key === next.key ? prev : next));
    };

    sync();
    const interval = window.setInterval(sync, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <a
      href="https://www.google.com/maps/search/?api=1&query=San+Francisco%2C+CA"
      target="_blank"
      rel="noopener noreferrer"
      className="link-underline hover:text-white transition-colors inline-flex items-baseline gap-1.5 whitespace-nowrap"
    >
      <span>San Francisco, CA,</span>
      <span className="tabular-nums">
        {time.hour}
        <span aria-hidden="true" className="motion-safe:animate-clock-colon">
          :
        </span>
        {time.minute} {time.dayPeriod}
      </span>
      <span>({time.offset})</span>
    </a>
  );
};

interface FooterCreditsProps {
  onOpenThanks: () => void;
  className?: string;
}

export const FooterCredits: React.FC<FooterCreditsProps> = ({
  onOpenThanks,
  className = '',
}) => {
  const handleThanksClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onOpenThanks();
  };

  return (
    <div className={className}>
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
      <SanFranciscoClock />
      <span aria-hidden="true">|</span>
      <a
        href="/thanks"
        onClick={handleThanksClick}
        className="link-underline hover:text-white transition-colors"
      >
        Special Thanks
      </a>
    </div>
  );
};

interface CompactFooterProps {
  onOpenThanks: () => void;
}

export const CompactFooter: React.FC<CompactFooterProps> = ({ onOpenThanks }) => {
  return (
    <footer className="bg-[#111111] text-white pt-24 pb-12">
      <div className="max-w-[2560px] mx-auto px-6 2xl:px-12">
        <div id="contact" className="mb-16 scroll-mt-24">
          <h2 className="text-[clamp(2.5rem,6vw,5.25rem)] font-normal tracking-[-0.04em] text-white leading-[1.1em] text-left max-w-[1120px]">
            If you are interested in learning more, let's connect and talk.
          </h2>
        </div>

        <FooterCredits
          onOpenThanks={onOpenThanks}
          className="border-t border-[#333333] pt-6 text-[#aaaaaa] text-sm sm:text-base flex flex-wrap items-center gap-x-2.5 gap-y-1"
        />
      </div>
    </footer>
  );
};

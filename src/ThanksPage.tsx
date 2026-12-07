import React, { useEffect, useState } from 'react';
import thanksNamesData from './data/thanks.json';
import { CompactFooter } from './CompactFooter';

const LINE_1 = 'Thanks for opening my eyes to new stages of opportunity and strength.';
const LINE_2 = 'I am grateful for your guidance, support and kindness.';

const thanksNames: string[] = thanksNamesData as string[];

const INTRO_CHAR_MS = 45;
const PAUSE_MS = 650;
const LINE_1_END = LINE_1.length * INTRO_CHAR_MS;
const LINE_2_START = LINE_1_END + PAUSE_MS;
const LINE_2_END = LINE_2_START + LINE_2.length * INTRO_CHAR_MS;
const GRID_START = LINE_2_END + 300;

// Deterministic organic stagger (0–240ms) and deliberate pacing (~2.2s total for all 40 names)
const NAME_SCHEDULES = thanksNames.map((name, idx) => {
  const staggerMs = (idx * 53 + 29) % 241;
  const durationMs = Math.max(1050, Math.min(2000, name.length * 115));
  return { name, staggerMs, durationMs };
});

const TOTAL_ANIM_MS =
  GRID_START + Math.max(...NAME_SCHEDULES.map((s) => s.staggerMs + s.durationMs)) + 60;

interface ThanksPageProps {
  onBack: () => void;
  onOpenThanks: () => void;
}

const getInitialReducedMotion = () => {
  if (typeof window === 'undefined') return true;
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
};

export const ThanksPage: React.FC<ThanksPageProps> = ({ onBack, onOpenThanks }) => {
  const [elapsed, setElapsed] = useState<number>(() =>
    getInitialReducedMotion() ? TOTAL_ANIM_MS : 0,
  );

  useEffect(() => {
    if (getInitialReducedMotion()) {
      setElapsed(TOTAL_ANIM_MS);
      return;
    }

    setElapsed(0);
    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const dt = now - start;
      if (dt >= TOTAL_ANIM_MS) {
        setElapsed(TOTAL_ANIM_MS);
        return;
      }
      setElapsed(dt);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const line1Chars =
    elapsed >= LINE_1_END ? LINE_1.length : Math.floor(elapsed / INTRO_CHAR_MS);
  const line2Chars =
    elapsed <= LINE_2_START
      ? 0
      : elapsed >= LINE_2_END
        ? LINE_2.length
        : Math.floor((elapsed - LINE_2_START) / INTRO_CHAR_MS);

  const introFinished = elapsed >= LINE_2_END;
  const showLine1Cursor = !introFinished && elapsed < LINE_2_START;
  const showLine2Cursor = !introFinished && elapsed >= LINE_2_START;
  const gridElapsed = elapsed - GRID_START;

  return (
    <>
      <main className="min-h-screen bg-white text-[#111111] pt-[100px] pb-24">
        <div className="max-w-[2560px] mx-auto px-6 2xl:px-12">
          {/* Subtle Back Link */}
          <div className="mb-10">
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

          {/* Phase 1 — Giant Typed Intro (zero layout shift via invisible sizing layer) */}
          <section aria-label={`${LINE_1} ${LINE_2}`} className="relative">
            {/* Invisible height reservation so divider & name grid never jump while typing */}
            <div
              aria-hidden="true"
              className="invisible select-none pointer-events-none text-[clamp(3.5rem,8vw,7rem)] font-normal tracking-[-0.04em] leading-[1.1em]"
            >
              <p>{LINE_1}</p>
              <p className="mt-4 md:mt-6">{LINE_2}</p>
            </div>

            {/* Live Typed Intro Overlay */}
            <h1 className="absolute inset-0 text-[clamp(3.5rem,8vw,7rem)] font-normal tracking-[-0.04em] leading-[1.1em] text-[#111111]">
              <span className="block">
                {LINE_1.slice(0, line1Chars)}
                {showLine1Cursor && (
                  <span
                    aria-hidden="true"
                    className="inline-block w-[0.06em] min-w-[3px] h-[0.86em] bg-[#FACC15] align-[-0.08em] ml-[0.06em] animate-cursor-blink"
                  />
                )}
              </span>
              {(line2Chars > 0 || showLine2Cursor) && (
                <span className="block mt-4 md:mt-6">
                  {LINE_2.slice(0, line2Chars)}
                  {showLine2Cursor && (
                    <span
                      aria-hidden="true"
                      className="inline-block w-[0.06em] min-w-[3px] h-[0.86em] bg-[#FACC15] align-[-0.08em] ml-[0.06em] animate-cursor-blink"
                    />
                  )}
                </span>
              )}
            </h1>
          </section>

          {/* Phase 2 — Simultaneous 6-Column Name Grid */}
          <section
            aria-label="People thanked"
            className="mt-16 md:mt-24 pt-12 md:pt-16 border-t border-[#111111]"
          >
            <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-5 sm:gap-y-6">
              {NAME_SCHEDULES.map(({ name, staggerMs, durationMs }) => {
                const nameElapsed = gridElapsed - staggerMs;
                let shownCount = 0;
                if (nameElapsed >= durationMs) {
                  shownCount = name.length;
                } else if (nameElapsed > 0) {
                  shownCount = Math.min(
                    name.length,
                    Math.max(1, Math.floor((nameElapsed / durationMs) * name.length)),
                  );
                }
                const isTyping = gridElapsed >= staggerMs && shownCount < name.length;

                return (
                  <li
                    key={name}
                    className="text-[18px] md:text-[20px] font-normal leading-[1.4] tracking-[-0.01em] text-[#111111] min-h-[1.4em]"
                  >
                    <span>{name.slice(0, shownCount)}</span>
                    {isTyping && (
                      <span
                        aria-hidden="true"
                        className="inline-block w-[2px] h-[0.95em] bg-[#FACC15] align-[-0.12em] ml-[2px]"
                      />
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </main>

      <CompactFooter onOpenThanks={onOpenThanks} />
    </>
  );
};

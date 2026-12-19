import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';
import type { Product } from '../types';
import { useInquiry } from '../contexts/InquiryContext';
import { WhatsAppIcon } from './WhatsAppIcon';
import { productMessage, whatsappUrl } from '../utils/whatsapp';

interface ProductShowcaseSliderProps {
  items: Product[];
}

type Direction = 'next' | 'prev';

interface TransitionState {
  id: number;
  fromIdx: number;
  toIdx: number;
  dir: Direction;
}

const CLIP_DESKTOP = {
  initial: 'circle(66% at 68% 50%)',
  final: 'circle(18% at 68% 50%)',
  hover: 'circle(24% at 24% 50%)',
};

const CLIP_MOBILE = {
  initial: 'circle(75% at 50% 50%)',
  final: 'circle(26% at 50% 50%)',
  hover: 'circle(75% at 50% 50%)',
};

/**
 * SomTexFab-style full-bleed curved product showcase slider:
 * - Circle clip-path shrink -> vertical parallax slide -> circle clip-path expand transition
 * - Hovering the Inquiry / WhatsApp CTA morphs the circle toward the left actions (desktop)
 */
export function ProductShowcaseSlider({ items }: ProductShowcaseSliderProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<Direction>('next');
  const [transition, setTransition] = useState<TransitionState | null>(null);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true,
  );

  const reduce = useReducedMotion();
  const { openInquiry } = useInquiry();

  const isAnimatingRef = useRef(false);
  const isHoveredRef = useRef(false);
  const transitionCounterRef = useRef(0);
  const timersRef = useRef<number[]>([]);
  const activeControlsRef = useRef<Array<{ stop: () => void }>>([]);

  const activeWrapRef = useRef<HTMLDivElement>(null);
  const activeImgRef = useRef<HTMLImageElement>(null);
  const outgoingWrapRef = useRef<HTMLDivElement>(null);
  const outgoingImgRef = useRef<HTMLImageElement>(null);

  const total = items.length;
  const safeIndex = total > 0 ? index % total : 0;
  const current = items[safeIndex];
  const outgoingItem = transition ? items[transition.fromIdx % total] : null;
  const clip = isDesktop ? CLIP_DESKTOP : CLIP_MOBILE;

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const clearScheduled = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    activeControlsRef.current.forEach((ctrl) => ctrl.stop());
    activeControlsRef.current = [];
  }, []);

  useEffect(() => () => clearScheduled(), [clearScheduled]);

  const navigate = useCallback(
    (dir: Direction) => {
      if (total <= 1 || isAnimatingRef.current) return;
      const targetIdx = dir === 'next' ? (safeIndex + 1) % total : (safeIndex - 1 + total) % total;
      setDirection(dir);

      if (reduce) {
        setIndex(targetIdx);
        return;
      }

      isAnimatingRef.current = true;
      transitionCounterRef.current += 1;
      setTransition({
        id: transitionCounterRef.current,
        fromIdx: safeIndex,
        toIdx: targetIdx,
        dir,
      });
      setIndex(targetIdx);
    },
    [reduce, safeIndex, total],
  );

  const nextProduct = useCallback(() => navigate('next'), [navigate]);
  const prevProduct = useCallback(() => navigate('prev'), [navigate]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextProduct();
      if (e.key === 'ArrowLeft') prevProduct();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [nextProduct, prevProduct]);

  // Run the SomTexFab circle-shrink -> vertical-parallax-slide -> circle-expand sequence
  useLayoutEffect(() => {
    if (!transition) return;
    const outWrap = outgoingWrapRef.current;
    const outImg = outgoingImgRef.current;
    const inWrap = activeWrapRef.current;
    const inImg = activeImgRef.current;

    if (!outWrap || !outImg || !inWrap || !inImg) {
      isAnimatingRef.current = false;
      setTransition(null);
      return;
    }

    clearScheduled();
    const { dir } = transition;
    const startClip = isHoveredRef.current && isDesktop ? clip.hover : clip.initial;

    // Initial states before timeline ticks
    outWrap.style.clipPath = startClip;
    outWrap.style.transform = 'translateY(0%)';
    outImg.style.transform = 'translateY(0%) scale(1)';

    inWrap.style.clipPath = clip.final;
    inWrap.style.transform = `translateY(${dir === 'next' ? '100%' : '-100%'})`;
    inImg.style.transform = `translateY(${dir === 'next' ? '-12%' : '12%'}) scale(1.26)`;

    // Step 1 (t = 0s): Shrink outgoing slide into small floating circle
    activeControlsRef.current.push(
      animate(
        outWrap,
        { clipPath: clip.final },
        { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
      ),
      animate(
        outImg,
        { scale: 1.26 },
        { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
      ),
    );

    // Step 2 (t = 0.48s): Slide outgoing circle out & incoming circle in with vertical image parallax
    const slideTimer = window.setTimeout(() => {
      const slideEase: [number, number, number, number] = [0.45, 0, 0.55, 1];
      activeControlsRef.current.push(
        animate(
          outWrap,
          { y: dir === 'next' ? '-100%' : '100%' },
          { duration: 0.85, ease: slideEase },
        ),
        animate(
          outImg,
          { y: dir === 'next' ? '12%' : '-12%' },
          { duration: 0.85, ease: slideEase },
        ),
        animate(inWrap, { y: '0%' }, { duration: 0.85, ease: slideEase }),
        animate(inImg, { y: '0%' }, { duration: 0.85, ease: slideEase }),
      );
    }, 480);

    // Step 3 (t = 0.98s): Expand incoming circle to full sweeping view & restore 1:1 crisp scale
    const expandTimer = window.setTimeout(() => {
      const targetClip = isHoveredRef.current && isDesktop ? clip.hover : clip.initial;
      activeControlsRef.current.push(
        animate(
          inWrap,
          { clipPath: targetClip },
          { duration: 1.15, ease: [0.87, 0, 0.13, 1] },
        ),
        animate(
          inImg,
          { scale: 1 },
          { duration: 1.15, ease: [0.87, 0, 0.13, 1] },
        ),
      );
    }, 980);

    // Cleanup once timeline completes
    const doneTimer = window.setTimeout(() => {
      isAnimatingRef.current = false;
      setTransition(null);
    }, 2150);

    timersRef.current = [slideTimer, expandTimer, doneTimer];

    return () => clearScheduled();
  }, [transition, clip, isDesktop, clearScheduled]);

  // Keep static clip-path aligned with breakpoint when idle
  useEffect(() => {
    if (transition || !activeWrapRef.current) return;
    activeWrapRef.current.style.clipPath = isHoveredRef.current && isDesktop ? clip.hover : clip.initial;
    activeWrapRef.current.style.transform = 'translateY(0%)';
    if (activeImgRef.current) activeImgRef.current.style.transform = 'translateY(0%) scale(1)';
  }, [clip, isDesktop, transition]);

  const handleCtaEnter = () => {
    isHoveredRef.current = true;
    if (reduce || !isDesktop || isAnimatingRef.current || !activeWrapRef.current) return;
    activeControlsRef.current.push(
      animate(
        activeWrapRef.current,
        { clipPath: clip.hover },
        { duration: 0.95, ease: [0.16, 1, 0.3, 1] },
      ),
    );
  };

  const handleCtaLeave = () => {
    isHoveredRef.current = false;
    if (reduce || !isDesktop || isAnimatingRef.current || !activeWrapRef.current) return;
    activeControlsRef.current.push(
      animate(
        activeWrapRef.current,
        { clipPath: clip.initial },
        { duration: 0.95, ease: [0.16, 1, 0.3, 1] },
      ),
    );
  };

  if (!current) return null;

  const pad2 = (n: number) => String(n).padStart(2, '0');
  const pad3 = (n: number) => String(n).padStart(3, '0');

  return (
    <section
      aria-label="Interactive product showcase"
      className="relative mt-[78px] overflow-hidden border-b border-white/10 bg-[#181818] text-white lg:min-h-[calc(100vh-78px)]"
    >
      {/* Full-Stage Curved Visual Showcase (Click to open next product) */}
      <div
        onClick={nextProduct}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            nextProduct();
          }
        }}
        aria-label={`Viewing ${current.name}. Click to open next product`}
        className="group relative aspect-[4/3] max-h-[38vh] w-full cursor-pointer overflow-hidden sm:aspect-[16/10] sm:max-h-[44vh] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:h-full lg:max-h-none lg:w-[72%]"
      >
        {/* Outgoing Slide Layer (during transition) */}
        {transition && outgoingItem && (
          <div
            ref={outgoingWrapRef}
            className="absolute inset-0 z-10 overflow-hidden will-change-transform"
          >
            <img
              ref={outgoingImgRef}
              src={outgoingItem.image}
              alt={outgoingItem.name}
              className="h-full w-full object-cover object-center will-change-transform"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181818]/65 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#181818]/30 lg:via-transparent lg:to-transparent"
              aria-hidden="true"
            />
          </div>
        )}

        {/* Active / Incoming Slide Layer */}
        <div
          ref={activeWrapRef}
          style={{ clipPath: clip.initial }}
          className="absolute inset-0 z-20 overflow-hidden will-change-transform"
        >
          <img
            ref={activeImgRef}
            src={current.image}
            alt={current.name}
            className="h-full w-full object-cover object-center will-change-transform"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181818]/65 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#181818]/30 lg:via-transparent lg:to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Subtle click-for-next hint badge on hover */}
        <span className="pointer-events-none absolute right-6 top-6 z-30 hidden rounded-full border border-white/25 bg-[#111]/75 px-3.5 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-white/85 opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 lg:inline-flex">
          Click for next product →
        </span>
      </div>

      {/* Left Actions + Bottom Oval Counter + Bottom-Right Arrows */}
      <div className="relative z-30 mx-auto flex max-w-shell flex-col justify-between px-5 py-6 sm:px-8 sm:py-8 lg:pointer-events-none lg:min-h-[calc(100vh-78px)] lg:py-12">
        <div className="hidden lg:block" aria-hidden="true" />

        {/* Left Actions Block: Inquiry & WhatsApp only */}
        <div className="pointer-events-auto max-w-md">
          <div
            onMouseEnter={handleCtaEnter}
            onMouseLeave={handleCtaLeave}
            className="inline-flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={() =>
                openInquiry({
                  product: current.name,
                  category: current.category,
                  gsm: current.gsm,
                  width: current.width,
                })
              }
              className="inline-flex items-center justify-center rounded border border-white/45 bg-transparent px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:border-gold hover:bg-gold hover:text-[#111]"
            >
              Inquiry Now
            </button>

            <a
              href={whatsappUrl(productMessage(current))}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp inquiry for ${current.name}`}
              className="inline-flex items-center gap-1.5 rounded bg-[#1FA855] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#188a45]"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              WhatsApp
            </a>
          </div>
        </div>

        {/* Bottom Controls Bar: Oval Counter (Left) + Arrows (Right) */}
        <div className="pointer-events-auto mt-6 flex items-center justify-between gap-4 lg:mt-0">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/35 bg-[#181818]/80 px-5 py-2 text-xs font-semibold tracking-[0.22em] text-white/90 backdrop-blur">
            <span className="relative inline-flex h-4 w-6 items-center justify-center overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={safeIndex}
                  initial={reduce ? false : { y: direction === 'next' ? '100%' : '-100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={reduce ? undefined : { y: direction === 'next' ? '-100%' : '100%', opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  {pad2(safeIndex + 1)}
                </motion.span>
              </AnimatePresence>
            </span>
            <span>—</span>
            <span>{pad3(total)}</span>
          </div>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={prevProduct}
              aria-label="Previous product"
              className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#111]/60 text-white backdrop-blur transition-all duration-300 hover:border-gold hover:bg-gold hover:text-[#111]"
            >
              <ArrowLeftIcon className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
            </button>
            <button
              type="button"
              onClick={nextProduct}
              aria-label="Next product"
              className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#111]/60 text-white backdrop-blur transition-all duration-300 hover:border-gold hover:bg-gold hover:text-[#111]"
            >
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRightIcon, FileTextIcon, LayersIcon } from 'lucide-react';
import { Button, ButtonAnchor, ButtonLink } from '../Button';
import { WhatsAppIcon } from '../WhatsAppIcon';
import { FabricCanvas3D } from '../FabricCanvas3D';
import { trustBadges } from '../../data/content';
import { useInquiry } from '../../contexts/InquiryContext';
import { generalMessage, whatsappUrl } from '../../utils/whatsapp';
import { EASE } from '../../utils/motion';

const SHOWROOM_LAYERS = [
  {
    src: '/images/hero/hero-01.jpg',
    label: 'Mill Production & Swatches',
    alt: 'Pastel dyed woven fabrics draped on workshop table with thread cones and shade cards',
  },
  {
    src: '/images/hero/hero-02.jpg',
    label: 'Soft Pastel Drapes',
    alt: 'Flowing ivory, taupe, blush, and lavender fabrics beside rolled fabric bolts',
  },
  {
    src: '/images/hero/hero-03.jpg',
    label: 'Lustrous Satin Palette',
    alt: 'Layered pastel satin weaves showing smooth sheen and supple drape',
  },
  {
    src: '/images/hero/hero-04.jpg',
    label: 'Curated Colorways',
    alt: 'Flat-lay arrangement of pastel woven textile swatches in six shades',
  },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { openInquiry } = useInquiry();
  const [activeLayer, setActiveLayer] = useState(0);

  // Automatically cycle through the 4 hero fabric images one by one
  useEffect(() => {
    if (reduce) return;
    const timer = window.setInterval(() => {
      setActiveLayer((prev) => (prev + 1) % SHOWROOM_LAYERS.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [reduce]);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '8%']);

  const ptrX = useMotionValue(0.5);
  const ptrY = useMotionValue(0.5);
  const smoothX = useSpring(ptrX, { stiffness: 90, damping: 20 });
  const smoothY = useSpring(ptrY, { stiffness: 90, damping: 20 });
  const stageRotateX = useTransform(smoothY, [0, 1], reduce ? [0, 0] : [5, -5]);
  const stageRotateY = useTransform(smoothX, [0, 1], reduce ? [0, 0] : [-6, 6]);

  const handleStageMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    ptrX.set((e.clientX - rect.left) / rect.width);
    ptrY.set((e.clientY - rect.top) / rect.height);
  };

  const handleStageLeave = () => {
    ptrX.set(0.5);
    ptrY.set(0.5);
  };

  const frontLayer = SHOWROOM_LAYERS[activeLayer];

  return (
    <section
      ref={ref}
      onMouseMove={handleStageMove}
      onMouseLeave={handleStageLeave}
      className="relative overflow-hidden bg-[#1d1d1d] pb-12 pt-[100px] text-white sm:pb-16 sm:pt-[116px]"
      aria-label="Introduction"
    >
      <div className="pointer-events-none absolute inset-0 opacity-35" aria-hidden="true">
        <FabricCanvas3D />
      </div>
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1d1d1d]/70 via-[#1d1d1d]/60 to-[#1d1d1d]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-shell px-5 sm:px-8">
        {/* Top Headline Row + D.O Textile Group Brand Showcase */}
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: reduce ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="mb-4"
            >
              <span className="dot-titl">Raisha Elegance in Every Weave</span>
            </motion.div>

            <h1 className="font-display text-[1.75rem] font-extrabold uppercase leading-[1.06] tracking-[0.02em] text-white min-[400px]:text-[2.15rem] sm:text-[3.25rem] lg:text-[3.6rem] xl:text-[4.2rem]">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: reduce ? 0 : '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.8, ease: EASE, delay: 0.12 }}
                >
                  Premium Fabrics.
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: reduce ? 0 : '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.8, ease: EASE, delay: 0.22 }}
                >
                  <span className="text-stroke">Precision</span>{' '}
                  <span className="text-gold-light">Manufacturing.</span>
                </motion.span>
              </span>
            </h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 16, scale: reduce ? 1 : 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, ease: EASE, delay: 0.2 }}
            className="mx-auto w-full max-w-[460px] lg:col-span-5 lg:max-w-none"
          >
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#141414]/85 px-2 shadow-lift ring-1 ring-inset ring-gold/15 backdrop-blur-md sm:px-4">
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(183,154,104,0.12),transparent_70%)]"
                aria-hidden="true"
              />
              <img
                src="/images/do-textile-group-logo.png"
                alt="D.O Textile Group of Company — Raisha Tex, Varne Fabrics, and Raisha Fab"
                className="relative z-10 -mb-[20%] -mt-[17%] block h-auto w-full select-none object-contain"
              />
            </div>
          </motion.div>
        </div>

        {/* Compact 2-Column Content & Auto-Cycling 4-Image Showcase (Zero Empty Gap) */}
        <div className="perspective-stage mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Supporting Text, CTAs, Mill Capabilities, Inquiry Note */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div>
              <p className="text-[0.98rem] leading-relaxed text-[#dddddd]">
                Reliable B2B textile manufacturing with quality-focused production, flexible requirements, and direct
                inquiry support.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <ButtonLink to="/products" variant="primary" size="md">
                  Explore Our Fabrics
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </ButtonLink>

                <Button type="button" onClick={() => openInquiry()} variant="outlineLight" size="md">
                  <FileTextIcon className="h-4 w-4 text-gold-light" />
                  Request a Quotation
                </Button>

                <ButtonAnchor href={whatsappUrl(generalMessage())} variant="whatsapp" size="md">
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp
                </ButtonAnchor>
              </div>
            </div>

            <div>
              <p className="label-micro text-gold-light">Direct Mill Capabilities</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {trustBadges.map((badge) => (
                  <li
                    key={badge}
                    className="rounded-full border border-white/15 bg-[#161616] px-3.5 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-white/85"
                  >
                    {badge}
                  </li>
                ))}
              </ul>
              <div className="mt-4 rounded-2xl border border-white/10 bg-[#161616]/90 p-4">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold-light">Inquiry-led</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#cccccc]">
                  No online ordering. Every requirement is discussed directly with our sales team.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Auto-Blinking / Crossfading 4-Image Textile Showcase */}
          <motion.div
            style={{
              rotateX: stageRotateX,
              rotateY: stageRotateY,
              transformStyle: 'preserve-3d',
            }}
            className="relative lg:col-span-7"
          >
            <div className="som-pic relative aspect-[16/10] overflow-hidden border border-white/15 bg-[#141414] shadow-lift">
              <motion.div className="absolute inset-[-4%]" style={{ y: imageY }}>
                <AnimatePresence mode="wait">
                  <motion.img
                    key={frontLayer.src}
                    src={frontLayer.src}
                    alt={frontLayer.alt}
                    className="h-full w-full object-cover"
                    initial={{ opacity: 0.25, scale: reduce ? 1 : 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.55, ease: EASE }}
                  />
                </AnimatePresence>
              </motion.div>

              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/70 via-transparent to-transparent"
                aria-hidden="true"
              />

              <div className="absolute bottom-4 left-5 right-5 z-20 flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#111]/85 px-3.5 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-gold-light backdrop-blur">
                  <LayersIcon className="h-3.5 w-3.5" />
                  {frontLayer.label}
                </span>
                <div className="flex items-center gap-1.5 rounded-full border border-white/20 bg-[#111]/85 p-1.5 backdrop-blur">
                  {SHOWROOM_LAYERS.map((layer, idx) => (
                    <button
                      key={layer.src}
                      type="button"
                      onClick={() => setActiveLayer(idx)}
                      aria-label={`Preview ${layer.label}`}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        idx === activeLayer ? 'w-7 bg-gold' : 'w-2.5 bg-white/40 hover:bg-white/80'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

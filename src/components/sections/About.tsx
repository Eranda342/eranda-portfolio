import { useRef, lazy, Suspense } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Reveal } from '../ui/Reveal';
import { TiltCard } from '../ui/TiltCard';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { useInViewMount } from '../../hooks/useInViewMount';
import { aboutData } from '../../data/about';
import { siteConfig } from '../../config/site';
import { Container } from '../ui/Container';
import photo from '../../imports/Me-optimized.webp';

const WaveBackground = lazy(() => import('../webgl/WaveBackground').then(m => ({ default: m.WaveBackground })));

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const { ref: waveRef, active: waveActive } = useInViewMount<HTMLDivElement>();

  return (
    <section id="about" ref={ref} style={{ position: 'relative' }} className="relative py-20 overflow-hidden">
      <div ref={waveRef} className="absolute inset-0 pointer-events-none">
        {waveActive && (
          <Suspense fallback={null}>
            <WaveBackground className="absolute inset-0 h-full w-full" />
          </Suspense>
        )}
      </div>
      <motion.div style={{ y }} className="absolute -left-32 top-1/4 h-[360px] w-[360px] rounded-full bg-[#D97745]/[0.04] blur-[140px]" />
      <motion.div style={{ y }} className="absolute -right-32 bottom-1/4 h-[360px] w-[360px] rounded-full bg-[#E9E2D8]/[0.025] blur-[130px]" />

      <Container className="relative">
        <div className="grid lg:grid-cols-12 gap-x-12 gap-y-16 items-start">

          {/* ── LEFT COLUMN: label + heading + identity badge ── */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--ink-3)]">— About</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-serif leading-tight text-[var(--text-primary)] whitespace-pre-line" style={{ fontSize: 'var(--text-h2)' }}>
                {aboutData.heading}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="flex items-center gap-3 mt-2">
                <div className="h-2 w-2 rounded-full bg-[var(--accent)] glow-accent flex-shrink-0" />
                <div>
                  <div className="font-mono text-xs text-[var(--ink-3)] uppercase tracking-widest">{siteConfig.location}</div>
                  <div className="font-serif italic text-lg text-[var(--ink-0)]">{siteConfig.name}</div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* ── RIGHT COLUMN: paragraphs + metric cards ── */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <Reveal delay={0.05}>
              <p className="text-xl sm:text-2xl leading-[1.55] text-[var(--ink-1)] font-serif max-w-[600px]">
                Computer Science graduate from the <em className="text-[var(--accent)]">University of Plymouth</em> (NSBM Green University). Specializing in <em className="text-[var(--accent-2)]">full-stack development</em>, modern web applications, scalable systems, and clean architecture.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-base sm:text-lg leading-[1.8] text-[var(--ink-2)] max-w-[600px]">
                {aboutData.bioSecondary}
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="grid grid-cols-3 gap-4 pt-2">
                {aboutData.metrics.map((s) => (
                  <div
                    key={s.v}
                    className="glass rounded-2xl p-5 flex flex-col justify-center"
                    style={{ border: '1px solid var(--border-subtle)' }}
                  >
                    <div
                      className="font-serif text-xl sm:text-2xl leading-tight"
                      style={{ color: 'var(--text-primary)', fontWeight: 700 }}
                    >
                      {s.k}
                    </div>
                    <div className="mt-2 text-xs" style={{ color: 'var(--text-secondary)' }}>{s.v}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* ── PHOTO COLUMN: floats right, no text collision ── */}
          <div className="flex lg:col-span-3 justify-center items-start w-full mt-4 lg:mt-0">
            <Reveal delay={0.1}>
              <TiltCard intensity={6}>
                <div
                  className="relative w-[260px] xl:w-[300px]"
                  style={{ background: 'transparent' }}
                >
                  <div className="relative aspect-[3/4]">
                    <ImageWithFallback
                      src={photo}
                      alt={siteConfig.name}
                      width={600}
                      height={800}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover object-top"
                      style={{
                        display: 'block',
                        filter: 'grayscale(100%) contrast(1.06) brightness(1.02)',
                        maskImage: 'linear-gradient(to bottom, black 0%, black 58%, transparent 100%)',
                        WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 58%, transparent 100%)',
                      }}
                    />
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          </div>

        </div>
      </Container>
    </section>
  );
}


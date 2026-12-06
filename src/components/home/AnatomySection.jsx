import React, { useEffect, useRef, useState } from 'react';
import { gsap } from '../../utils/gsap';
import { getAssetUrl } from '../../utils/imageUtils';
import './AnatomySection.css';

const FRAME_COUNT = 24;
const STATIC_FRAME_INDEX = 17; // frame-018.webp: track, hooks, and drapes all clearly visible
const FRAME_WIDTH = 1280;
const FRAME_HEIGHT = 720;

const getFrameSrc = (index) =>
  getAssetUrl(`images/anatomy-frames/frame-${String(index + 1).padStart(3, '0')}.webp`);

/* Callout copy — forward flow: Track -> Carriers & Hooks -> Drapes */
const CALLOUTS = [
  {
    id: 'channel',
    set: 'a',
    tag: '01 · Rail',
    variant: 'callout--tl',
    title: 'Alloy Glide Channel',
    desc: 'Extruded aluminium rail with a low-friction inner track.',
  },
  {
    id: 'brackets',
    set: 'a',
    tag: '02 · Mounts',
    variant: 'callout--tr',
    title: 'Steel Wall Brackets',
    desc: 'Concealed reinforced mounts for zero sag across wide spans.',
  },
  {
    id: 'carriers',
    set: 'b',
    tag: '03 · Gliders',
    variant: 'callout--bl',
    title: 'Twin-Wheel Carriers',
    desc: 'Silent gliders that fan out evenly along the channel.',
  },
  {
    id: 'hooks',
    set: 'b',
    tag: '04 · Hardware',
    variant: 'callout--br',
    title: 'Stainless Ring Hooks',
    desc: 'Precision metal rings built to carry heavy tailored pleats.',
  },
  {
    id: 'pleats',
    set: 'c',
    tag: '05 · Header',
    variant: 'callout--l',
    title: 'Pinch-Pleat Header',
    desc: 'Hand-stitched pleats that lock cleanly onto every hook.',
  },
  {
    id: 'drape',
    set: 'c',
    tag: '06 · Drape',
    variant: 'callout--r',
    title: 'Weighted Fall',
    desc: 'Structured linen-weave fabric engineered for crisp vertical folds.',
  },
];

const CAPTIONS = [
  {
    n: '01',
    title: 'Alloy Track & Brackets',
    text: 'Extruded aluminium rail anchored on concealed steel wall brackets.',
  },
  {
    n: '02',
    title: 'Carriers & Ring Hooks',
    text: 'Silent twin-wheel gliders and stainless rings fan out along the channel.',
  },
  {
    n: '03',
    title: 'Tailored Pleat Lock-In',
    text: 'Weighted pinch-pleat drapes lock onto every hook for uniform, effortless folds.',
  },
];

const AnatomySection = () => {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const [firstFrameReady, setFirstFrameReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx2d = canvas.getContext('2d');
    const images = new Array(FRAME_COUNT);
    const state = { frame: 0 };
    let lastDrawn = -1;

    const drawFrame = (index) => {
      const clamped = Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(index)));
      const img = images[clamped];
      if (!img || !img.complete || img.naturalWidth === 0) return false;
      if (clamped === lastDrawn) return true;
      ctx2d.clearRect(0, 0, FRAME_WIDTH, FRAME_HEIGHT);
      ctx2d.drawImage(img, 0, 0, FRAME_WIDTH, FRAME_HEIGHT);
      lastDrawn = clamped;
      return true;
    };

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.decoding = 'async';
      img.src = getFrameSrc(i);
      if (i === 0 || i === STATIC_FRAME_INDEX) {
        img.onload = () => {
          if (i === 0) setFirstFrameReady(true);
          if (section.dataset.mode === 'static' && i === STATIC_FRAME_INDEX) {
            setFirstFrameReady(true);
            drawFrame(STATIC_FRAME_INDEX);
          } else if (section.dataset.mode !== 'static' && lastDrawn === -1 && i === 0) {
            drawFrame(0);
          }
        };
      }
      images[i] = img;
    }

    const gsapCtx = gsap.context(() => {
      const q = gsap.utils.selector(section);
      const mm = gsap.matchMedia();

      /* Desktop: fast, responsive Apple-style pinned scroll-scrubbed frame sequence */
      mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
        section.dataset.mode = 'pinned';
        lastDrawn = -1;
        state.frame = 0;
        drawFrame(0);

        /* Smooth entrance reveal on initial site load (starts with Stage 01 visible) */
        gsap.fromTo(
          q('.anatomy-header'),
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.75, ease: 'power3.out', delay: 0.08 }
        );
        gsap.fromTo(
          q('.anatomy-stage'),
          { autoAlpha: 0, scale: 0.97 },
          { autoAlpha: 1, scale: 1, duration: 0.85, ease: 'power3.out', delay: 0.15 }
        );
        gsap.fromTo(
          q('.anatomy-caption--1'),
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power3.out', delay: 0.28 }
        );
        gsap.fromTo(
          q('.callout[data-set="a"]'),
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out', delay: 0.32 }
        );
        gsap.fromTo(
          q('.anatomy-scrollcue'),
          { autoAlpha: 0, y: 8 },
          { autoAlpha: 1, y: 0, duration: 0.65, ease: 'power2.out', delay: 0.45 }
        );

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=1600',
            scrub: 0.25,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              gsap.set(q('.anatomy-progress span'), { scaleX: self.progress });
            },
          },
        });

        tl.set(q('.anatomy-caption:not(.anatomy-caption--1)'), { autoAlpha: 0, y: 14 })
          .set(q('.callout:not([data-set="a"])'), { autoAlpha: 0, y: 14 })

          /* Fade out scroll cue as soon as user starts scrolling */
          .to(q('.anatomy-scrollcue'), { autoAlpha: 0, y: -8, duration: 0.05, ease: 'power2.in' }, 0)

          /* Scrub frames forward 0 -> FRAME_COUNT - 1 */
          .to(
            state,
            {
              frame: FRAME_COUNT - 1,
              ease: 'none',
              duration: 1,
              onUpdate: () => drawFrame(state.frame),
            },
            0
          )

          /* Stage 01 already visible at 0 -> fades out around 0.28 */
          .to(q('.callout[data-set="a"]'), { autoAlpha: 0, y: -10, duration: 0.07, stagger: 0.02 }, 0.27)
          .to(q('.anatomy-caption--1'), { autoAlpha: 0, y: -12, duration: 0.07 }, 0.28)

          /* Stage 02: Carriers & Ring Hooks (0.36 -> 0.68) */
          .to(q('.anatomy-caption--2'), { autoAlpha: 1, y: 0, duration: 0.08, ease: 'power2.out' }, 0.36)
          .to(q('.callout[data-set="b"]'), { autoAlpha: 1, y: 0, duration: 0.08, stagger: 0.04, ease: 'power2.out' }, 0.40)
          .to(q('.callout[data-set="b"]'), { autoAlpha: 0, y: -10, duration: 0.06, stagger: 0.02 }, 0.64)
          .to(q('.anatomy-caption--2'), { autoAlpha: 0, y: -12, duration: 0.06 }, 0.65)

          /* Stage 03: Tailored Pleat Lock-In (0.70 -> 1.00) */
          .to(q('.anatomy-caption--3'), { autoAlpha: 1, y: 0, duration: 0.08, ease: 'power2.out' }, 0.70)
          .to(q('.callout[data-set="c"]'), { autoAlpha: 1, y: 0, duration: 0.08, stagger: 0.04, ease: 'power2.out' }, 0.74);

        return () => {
          delete section.dataset.mode;
        };
      });

      /* Mobile: fast, thumb-friendly pinned scroll-scrubbed frame sequence */
      mm.add('(max-width: 899px) and (prefers-reduced-motion: no-preference)', () => {
        section.dataset.mode = 'pinned-mobile';
        lastDrawn = -1;
        state.frame = 0;
        drawFrame(0);

        gsap.fromTo(
          q('.anatomy-header'),
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out', delay: 0.05 }
        );
        gsap.fromTo(
          q('.anatomy-stage'),
          { autoAlpha: 0, scale: 0.98 },
          { autoAlpha: 1, scale: 1, duration: 0.7, ease: 'power3.out', delay: 0.1 }
        );
        gsap.fromTo(
          q('.anatomy-caption--1'),
          { autoAlpha: 0, y: 10 },
          { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out', delay: 0.2 }
        );
        gsap.fromTo(
          q('.anatomy-scrollcue'),
          { autoAlpha: 0, y: 6 },
          { autoAlpha: 1, y: 0, duration: 0.55, ease: 'power2.out', delay: 0.3 }
        );

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=1000',
            scrub: 0.2,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              gsap.set(q('.anatomy-progress span'), { scaleX: self.progress });
            },
          },
        });

        tl.set(q('.anatomy-caption:not(.anatomy-caption--1)'), { autoAlpha: 0, y: 10 })
          .to(q('.anatomy-scrollcue'), { autoAlpha: 0, y: -6, duration: 0.06, ease: 'power2.in' }, 0)
          .to(
            state,
            {
              frame: FRAME_COUNT - 1,
              ease: 'none',
              duration: 1,
              onUpdate: () => drawFrame(state.frame),
            },
            0
          )
          .to(q('.anatomy-caption--1'), { autoAlpha: 0, y: -10, duration: 0.07 }, 0.28)
          .to(q('.anatomy-caption--2'), { autoAlpha: 1, y: 0, duration: 0.08, ease: 'power2.out' }, 0.36)
          .to(q('.anatomy-caption--2'), { autoAlpha: 0, y: -10, duration: 0.06 }, 0.65)
          .to(q('.anatomy-caption--3'), { autoAlpha: 1, y: 0, duration: 0.08, ease: 'power2.out' }, 0.70);

        return () => {
          delete section.dataset.mode;
        };
      });

      /* Reduced motion only: crisp static hardware frame */
      mm.add('(prefers-reduced-motion: reduce)', () => {
        section.dataset.mode = 'static';
        lastDrawn = -1;
        drawFrame(STATIC_FRAME_INDEX);
        return () => {
          delete section.dataset.mode;
        };
      });
    }, sectionRef);

    return () => {
      gsapCtx.revert();
    };
  }, []);

  return (
    <section className="anatomy" ref={sectionRef} aria-label="The anatomy of a VCW curtain track">
      <div className="anatomy-inner">
        <header className="anatomy-header">
          <span className="section-label">VCW Architectural Hardware</span>
          <h2 className="anatomy-title">Every Millimetre, Engineered</h2>
          <p className="anatomy-sub">Scroll — and watch a VCW track, hooks, and drapes come together.</p>
        </header>

        <div className="anatomy-scene-wrap">
          <div className={`anatomy-stage${firstFrameReady ? ' is-ready' : ''}`}>
            <canvas
              ref={canvasRef}
              className="anatomy-canvas"
              width={FRAME_WIDTH}
              height={FRAME_HEIGHT}
              role="img"
              aria-label="Realistic animation of a VCW curtain track rail, gliding carriers, ring hooks, and tailored pinch-pleat drapes locking into place"
            />
          </div>

          {/* Decorative annotation overlay (desktop, pinned mode) */}
          <div className="anatomy-callouts" aria-hidden="true">
            {CALLOUTS.map((c) => (
              <div key={c.id} className={`callout ${c.variant}`} data-set={c.set}>
                <div className="callout-box">
                  <span className="callout-tag">
                    <span className="callout-dot" />
                    {c.tag}
                  </span>
                  <h4>{c.title}</h4>
                  <p>{c.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Stage captions */}
          <div className="anatomy-captions" aria-hidden="true">
            {CAPTIONS.map((cap, i) => (
              <div key={cap.n} className={`anatomy-caption anatomy-caption--${i + 1}`}>
                <span className="caption-index">{cap.n}</span>
                <div>
                  <h3>{cap.title}</h3>
                  <p>{cap.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Entrance scroll cue (desktop, pinned mode) */}
        <div className="anatomy-scrollcue" aria-hidden="true">
          <span className="anatomy-scrollcue-text">Scroll to assemble</span>
          <span className="anatomy-scrollcue-line" />
        </div>

        {/* Accessible / static callout list — becomes the visible grid on mobile
            and for reduced-motion visitors */}
        <ul className="anatomy-callout-grid">
          {CALLOUTS.map((c) => (
            <li key={c.id} className="anatomy-callout-card">
              <h4>{c.title}</h4>
              <p>{c.desc}</p>
            </li>
          ))}
        </ul>

        <div className="anatomy-progress" aria-hidden="true">
          <span />
        </div>
      </div>
    </section>
  );
};

export default AnatomySection;
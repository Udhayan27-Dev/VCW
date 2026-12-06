import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from '../../utils/gsap';
import './FabricShowcase.css';

const FABRICS = [
  {
    id: 'sheer',
    name: 'Sheer Elegance',
    desc: 'Airy voile and linen sheers that filter sunlight into a soft glow while keeping the view alive.',
    texture: 'tex-sheer',
    tags: ['Soft Light', 'Day Privacy'],
    price: 'from ₹240 / sq ft',
    drape: 'ripple',
  },
  {
    id: 'blackout',
    name: 'Royal Blackout',
    desc: 'Total darkness with triple-weave blackout liners — built for bedrooms and home theatres.',
    texture: 'tex-blackout',
    tags: ['Total Dark', 'Thermal Insulation'],
    price: 'from ₹380 / sq ft',
    drape: 'pinch',
  },
  {
    id: 'velvet',
    name: 'Velvet Luxe',
    desc: 'Regal pile with deep colour and dramatic drape for living rooms that impress.',
    texture: 'tex-velvet',
    tags: ['Rich Drape', 'Premium Feel'],
    price: 'from ₹450 / sq ft',
    drape: 'pinch',
  },
  {
    id: 'linen',
    name: 'Natural Linen',
    desc: 'Breathable, relaxed luxury in natural tones — an effortless contemporary look.',
    texture: 'tex-linen',
    tags: ['Breathable', 'Matte Finish'],
    price: 'from ₹280 / sq ft',
    drape: 'eyelet',
  },
  {
    id: 'handloom',
    name: 'Handloom Weaves',
    desc: 'Textured jute and handloom blends that bring earthy character to any wall.',
    texture: 'tex-handloom',
    tags: ['Textured', 'Earthy Tones'],
    price: 'from ₹300 / sq ft',
    drape: 'goblet',
  },
  {
    id: 'motorized',
    name: 'Smart Motorized',
    desc: 'Somfy-powered tracks with remote and app control — silence at the touch of a button.',
    texture: 'tex-smart',
    tags: ['App Control', 'Whisper Motor'],
    price: 'from ₹8,500 / unit',
    drape: 'ripple',
  },
];

/* Minimal line drawings of each heading style, drawn on a rod */
const DrapeSilhouette = ({ type }) => {
  const stroke = 'rgba(255, 250, 240, 0.62)';
  const common = { fill: 'none', stroke, strokeWidth: 2, strokeLinecap: 'round' };

  const bodies = {
    ripple: (
      <>
        <path {...common} d="M14 22 q 8 -10 16 0 q 8 10 16 0 q 8 -10 16 0 q 8 10 16 0 q 8 -10 16 0" />
        <path {...common} d="M18 24 q 3 26 -2 52 M42 24 q 3 26 -2 52 M66 24 q 3 26 -2 52 M90 24 q 3 26 -2 52" opacity={0.55} />
      </>
    ),
    pinch: (
      <>
        <path {...common} d="M14 20 l 8 -8 l 8 8 M42 20 l 8 -8 l 8 8 M70 20 l 8 -8 l 8 8" />
        <path {...common} d="M18 22 q 3 27 -2 54 M46 22 q 3 27 -2 54 M74 22 q 3 27 -2 54" opacity={0.55} />
      </>
    ),
    eyelet: (
      <>
        <circle {...common} cx={22} cy={16} r={5} />
        <circle {...common} cx={46} cy={16} r={5} />
        <circle {...common} cx={70} cy={16} r={5} />
        <circle {...common} cx={94} cy={16} r={5} />
        <path {...common} d="M22 21 q 4 27 -1 55 M46 21 q 4 27 -1 55 M70 21 q 4 27 -1 55 M94 21 q 4 27 -1 55" opacity={0.55} />
      </>
    ),
    goblet: (
      <>
        <path {...common} d="M16 14 l 10 12 l 10 -12 M46 14 l 10 12 l 10 -12 M76 14 l 10 12 l 10 -12" />
        <path {...common} d="M26 26 q 3 26 -2 50 M56 26 q 3 26 -2 50 M86 26 q 3 26 -2 50" opacity={0.55} />
      </>
    ),
    box: (
      <>
        <path {...common} d="M20 14 h 14 v 10 h -14 z M52 14 h 14 v 10 h -14 z M84 14 h 14 v 10 h -14 z" />
        <path {...common} d="M24 26 q 3 26 -2 50 M56 26 q 3 26 -2 50 M88 26 q 3 26 -2 50" opacity={0.55} />
      </>
    ),
  };

  return (
    <svg className="fabric-drape" viewBox="0 0 120 84" aria-hidden="true">
      <line x1={8} y1={10} x2={112} y2={10} stroke="rgba(255,250,240,0.8)" strokeWidth={2.5} strokeLinecap="round" />
      {bodies[type]}
    </svg>
  );
};

const FabricShowcase = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 900px)', () => {
        const track = trackRef.current;
        const cards = gsap.utils.toArray('.fabric-card', track);
        const bar = sectionRef.current.querySelector('.showcase-progress span');

        const getShift = () => Math.max(0, track.scrollWidth - window.innerWidth);

        /* Cards tilt in 3D based on their distance from the viewport centre.
           Measured via the untransformed slot wrappers so the 3D transform
           can never feed back into its own input. */
        const slots = gsap.utils.toArray('.fabric-slot', track);
        const updateCards = () => {
          const vw = window.innerWidth;
          const centre = vw / 2;
          slots.forEach((slot, i) => {
            const r = slot.getBoundingClientRect();
            const delta = r.left + r.width / 2 - centre;
            const t = gsap.utils.clamp(-1, 1, delta / (vw * 0.55));
            const rotY = t * 26;
            const z = -Math.abs(t) * 130;
            const card = cards[i];
            card.style.transform = `translateZ(${z}px) rotateY(${rotY}deg)`;
            card.style.opacity = String(1 - Math.abs(t) * 0.55);
          });
        };

        gsap.to(track, {
          x: () => -getShift(),
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: () => `+=${getShift() + window.innerHeight * 0.5}`,
            scrub: 1,
            pin: true,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              updateCards();
              gsap.set(bar, { scaleX: self.progress });
            },
          },
        });

        updateCards();

        return () => {
          cards.forEach((c) => {
            c.style.transform = '';
            c.style.opacity = '';
          });
        };
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="showcase" ref={sectionRef} aria-label="Curtain fabric collection">
      <div className="showcase-viewport">
        <header className="showcase-header">
          <span className="section-label">The Fabric Atelier</span>
          <h2 className="section-title">Every Curtain, A Character of Its Own</h2>
          <p className="section-subtitle">Glide through our core fabrics — each one cut, pleated and finished to order.</p>
        </header>

        <div className="showcase-stage">
          <div className="showcase-track" ref={trackRef}>
            {FABRICS.map((f) => (
              <div className="fabric-slot" key={f.id}>
                <article className="fabric-card">
                  <div className="fabric-inner">
                    <div className={`fabric-swatch ${f.texture}`}>
                      <DrapeSilhouette type={f.drape} />
                      <span className="fabric-swatch-gloss" aria-hidden="true" />
                    </div>
                    <div className="fabric-body">
                      <h3 className="fabric-name">{f.name}</h3>
                      <p className="fabric-desc">{f.desc}</p>
                      <div className="fabric-tags">
                        {f.tags.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                      <div className="fabric-foot">
                        <span className="fabric-price">{f.price}</span>
                        <Link to="/catalogue" className="fabric-link">
                          Explore
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        <div className="showcase-footer">
          <span className="showcase-hint">Keep scrolling to glide</span>
          <div className="showcase-progress" aria-hidden="true">
            <span />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FabricShowcase;
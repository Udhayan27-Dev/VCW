import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from '../../utils/gsap';
import './Hero.css';

/* Deterministic pseudo-random dust motes drifting in the window light */
const DUST = Array.from({ length: 14 }, (_, i) => ({
  left: `${6 + ((i * 61) % 88)}%`,
  size: 2 + ((i * 37) % 3),
  delay: `${(i * 1.73) % 9}s`,
  duration: `${9 + ((i * 53) % 8)}s`,
}));

const Hero = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (reduced) {
        gsap.set('.hero-curtain--left', { xPercent: -38, scaleX: 0.72 });
        gsap.set('.hero-curtain--right', { xPercent: 38, scaleX: 0.72 });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.inOut' }, delay: 0.2 });

      /* The room lights up behind the drapes */
      tl.fromTo('.hero-glow', { autoAlpha: 0, scale: 0.82 }, { autoAlpha: 1, scale: 1, duration: 2.4, ease: 'power2.out' }, 0.1)
        .fromTo('.hero-rays', { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.9, ease: 'power1.out' }, 0.55)

        /* Heavy drapes: a small inward tug, then a slow cinematic part */
        .to('.hero-curtain--left', {
          keyframes: [
            { xPercent: 2.4, duration: 0.3, ease: 'power2.in' },
            { xPercent: -38, scaleX: 0.72, duration: 2.35, ease: 'power3.inOut' },
          ],
        }, 0.35)
        .to('.hero-curtain--right', {
          keyframes: [
            { xPercent: -2.4, duration: 0.3, ease: 'power2.in' },
            { xPercent: 38, scaleX: 0.72, duration: 2.35, ease: 'power3.inOut' },
          ],
        }, 0.35)

      /* Content rise is CSS-keyframed (see Hero.css) so it never depends on
         tween target resolution; GSAP owns the drapes, glow and rays. */

      /* Scroll parallax — content lifts away, window sinks, drapes drift */
      const parallax = { trigger: sectionRef.current, start: 'top top', end: 'bottom 25%', scrub: true };
      gsap.to('.hero-content', { y: -110, autoAlpha: 0.1, ease: 'none', scrollTrigger: parallax });
      gsap.to('.hero-window', { y: 70, scale: 1.05, ease: 'none', scrollTrigger: { ...parallax } });
      gsap.to('.hero-curtain--left', { y: 46, ease: 'none', scrollTrigger: { ...parallax } });
      gsap.to('.hero-curtain--right', { y: 46, ease: 'none', scrollTrigger: { ...parallax } });
      gsap.to('.hero-floor-glow', { autoAlpha: 0, ease: 'none', scrollTrigger: { ...parallax } });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" ref={sectionRef} aria-label="VCW — premium window solutions">
      {/* Ambient room */}
      <div className="hero-ambience" aria-hidden="true" />

      {/* The window that the drapes reveal */}
      <div className="hero-window" aria-hidden="true">
        <div className="hero-window-frame">
          <div className="hero-window-sky" />
          <div className="hero-window-mullion hero-window-mullion--v" />
          <div className="hero-window-mullion hero-window-mullion--h" />
        </div>
        <div className="hero-glow" />
        <div className="hero-rays">
          <span className="hero-ray hero-ray--1" />
          <span className="hero-ray hero-ray--2" />
          <span className="hero-ray hero-ray--3" />
        </div>
        <div className="hero-dust">
          {DUST.map((d, i) => (
            <span
              key={i}
              className="hero-dust-mote"
              style={{
                left: d.left,
                width: d.size,
                height: d.size,
                animationDelay: d.delay,
                animationDuration: d.duration,
              }}
            />
          ))}
        </div>
      </div>

      {/* Curtain rail */}
      <div className="hero-rod" aria-hidden="true">
        <span className="hero-rod-finial hero-rod-finial--left" />
        <span className="hero-rod-finial hero-rod-finial--right" />
      </div>

      {/* The drapes */}
      <div className="hero-curtain hero-curtain--left" aria-hidden="true">
        <div className="hero-curtain-inner">
          <div className="hero-curtain-folds" />
          <div className="hero-curtain-sheen" />
          <div className="hero-curtain-header" />
        </div>
      </div>
      <div className="hero-curtain hero-curtain--right" aria-hidden="true">
        <div className="hero-curtain-inner">
          <div className="hero-curtain-folds" />
          <div className="hero-curtain-sheen" />
          <div className="hero-curtain-header" />
        </div>
      </div>

      {/* Copy revealed through the parting */}
      <div className="hero-content">
        <div className="hero-content-inner">
          <span className="hero-eyebrow">Premium Window Solutions · Coimbatore</span>
          <h1 className="hero-headline">
            <span className="line"><span className="line-inner">Elegance Woven Into</span></span>
            <span className="line"><span className="line-inner">Every <em>Thread</em></span></span>
          </h1>
          <p className="hero-sub">
            Bespoke curtains, designer blinds and motorized window treatments —
            handcrafted since 2010 for over 5,000 Coimbatore homes.
          </p>
          <div className="hero-actions">
            <Link to="/gallery" className="btn btn-primary hero-cta">Explore Collection</Link>
            <Link to="/contact" className="btn btn-outline-light hero-cta">Free Consultation</Link>
          </div>
          <ul className="hero-chips" aria-label="Why VCW">
            <li>Since 2010</li>
            <li>500+ Fabrics</li>
            <li>Free Home Visit</li>
            <li>White-Glove Fitting</li>
          </ul>
        </div>
      </div>

      <div className="hero-floor-glow" aria-hidden="true" />

      <div className="hero-scrollcue" aria-hidden="true">
        <span className="hero-scrollcue-text">Scroll</span>
        <span className="hero-scrollcue-line" />
      </div>
    </section>
  );
};

export default Hero;
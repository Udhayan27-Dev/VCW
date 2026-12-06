import React from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../UI/ScrollReveal';
import { getAssetUrl } from '../../utils/imageUtils';
import './FabricShowcase.css';

const FABRICS = [
  {
    id: 'sheer',
    name: 'Sheer Elegance',
    desc: 'Airy voile and linen sheers that filter sunlight into a soft glow while keeping the view alive.',
    image: '/images/fabrics/sheer.jpg',
    tags: ['Soft Light', 'Day Privacy'],
    price: 'from ₹240 / sq ft',
  },
  {
    id: 'blackout',
    name: 'Royal Blackout',
    desc: 'Total darkness with triple-weave blackout liners — built for bedrooms and home theatres.',
    image: '/images/fabrics/blackout.jpg',
    tags: ['Total Dark', 'Thermal Insulation'],
    price: 'from ₹380 / sq ft',
  },
  {
    id: 'velvet',
    name: 'Velvet Luxe',
    desc: 'Regal pile with deep colour and dramatic drape for living rooms that impress.',
    image: '/images/fabrics/velvet.jpg',
    tags: ['Rich Drape', 'Premium Feel'],
    price: 'from ₹450 / sq ft',
  },
  {
    id: 'linen',
    name: 'Natural Linen',
    desc: 'Breathable, relaxed luxury in natural tones — an effortless contemporary look.',
    image: '/images/fabrics/linen.jpg',
    tags: ['Breathable', 'Matte Finish'],
    price: 'from ₹280 / sq ft',
  },
  {
    id: 'handloom',
    name: 'Handloom Weaves',
    desc: 'Textured jute and handloom blends that bring earthy character to any wall.',
    image: '/images/fabrics/handloom.jpg',
    tags: ['Textured', 'Earthy Tones'],
    price: 'from ₹300 / sq ft',
  },
];

const FabricShowcase = () => {
  return (
    <section className="showcase" aria-label="Curtain fabric collection">
      <div className="showcase-viewport">
        <ScrollReveal>
          <header className="showcase-header">
            <span className="section-label">The Fabric Atelier</span>
            <h2 className="section-title">Every Curtain, A Character of Its Own</h2>
            <p className="section-subtitle">Explore our core fabrics — each one cut, pleated and finished to order.</p>
          </header>
        </ScrollReveal>

        <div className="showcase-grid">
          {FABRICS.map((f, index) => (
            <ScrollReveal key={f.id} delay={index * 0.06}>
              <article className="fabric-card">
                <div className="fabric-inner">
                  <div className="fabric-swatch">
                    <img
                      src={getAssetUrl(f.image)}
                      alt={`${f.name} curtain fabric`}
                      className="fabric-photo"
                    />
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
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FabricShowcase;
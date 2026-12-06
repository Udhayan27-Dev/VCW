import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import FabricShowcase from '../components/home/FabricShowcase';
import AnatomySection from '../components/home/AnatomySection';
import Counter from '../components/UI/Counter';
import ScrollReveal from '../components/UI/ScrollReveal';
import TiltCard from '../components/UI/TiltCard';
import TestimonialCarousel from '../components/UI/TestimonialCarousel';
import { getAssetUrl } from '../utils/imageUtils';
import { usePageSEO } from '../utils/usePageSEO';
import './Home.css';

const MARQUEE_ITEMS = [
  'Since 2010',
  '5,000+ Homes Transformed',
  '500+ Premium Fabrics',
  'Free Home Consultation',
  'Motorized Systems',
  'RS Puram · Coimbatore',
];

const HEADING_STYLES = [
  {
    name: 'Ripple Fold',
    desc: 'Clean S-waves from head to hem.',
    image: '/images/headings/ripple-fold.jpg',
  },
  {
    name: 'Pinch Pleat',
    desc: 'Tailored triple-needle pinches.',
    image: '/images/headings/pinch-pleat.jpg',
  },
  {
    name: 'Eyelet',
    desc: 'Cascading waves through metal rings.',
    image: '/images/headings/eyelet.jpg',
  },
  {
    name: 'Goblet',
    desc: 'Sculpted V-folds, softly structured.',
    image: '/images/headings/goblet.jpg',
  },
  {
    name: 'Box Pleat',
    desc: 'Crisp square boxes, classic form.',
    image: '/images/headings/box-pleat.jpg',
  },
  {
    name: 'Loop Belt',
    desc: 'Soft fabric tabs for a relaxed, modern hang.',
    image: '/images/headings/loop-belt.jpg',
  },
];

const ROD_TRACKS = [
  {
    name: 'Eyelet Rod',
    tag: 'Rod System',
    desc: 'Architectural metal curtain rods with turned finials — built for smooth eyelet ring glide and bold visual presence.',
    image: '/images/tracks/eyelet-rod.jpg',
  },
  {
    name: 'Pleated Track',
    tag: 'Track System',
    desc: 'Extruded aluminium glide channel with silent twin-wheel carriers and precision hooks for pinch, ripple, and box pleats.',
    image: '/images/tracks/pleated-track.jpg',
  },
];

const OFFERINGS = [
  {
    title: 'Custom Curtains',
    tag: 'Bespoke Craftsmanship',
    image: '/images/gallery/curtains-bedroom.png',
    desc: 'Sheers to blackout velvet — ripple fold, pinch pleat, eyelet and beyond, stitched to your exact measurements.',
    link: '/services#curtains',
  },
  {
    title: 'Window Blinds',
    tag: 'Modern Light Control',
    image: '/images/gallery/blinds-modern.png',
    desc: 'Zebra, roller, venetian, roman and honeycomb — precision light control for every room and mood.',
    link: '/services#blinds',
  },
  {
    title: 'Designer Wallpapers',
    tag: 'Textured Elegance',
    image: '/images/gallery/wallpaper-room.png',
    desc: 'Textured, damask, floral and custom murals that turn plain walls into focal points.',
    link: '/services#wallpapers',
  },
  {
    title: 'Mosquito Nets',
    tag: 'Invisible Shield',
    image: '/images/services/mosquito-net.png',
    desc: 'Sliding, pleated and roller mesh screens — protection without blocking the breeze or the view.',
    link: '/services#mosquito-nets',
  },
  {
    title: 'Motorized & Smart',
    tag: 'Automated Luxury',
    image: '/images/gallery/roller-blinds-office.png',
    desc: 'Somfy motors with Alexa and Google Home support. Your windows, on a schedule or a whisper.',
    link: '/services#motorized',
  },
  {
    title: 'Free Home Consultation',
    tag: 'Design With Experts',
    image: '/images/hero/hero-main.png',
    desc: 'Our specialists visit with 500+ swatches, measure precisely, and style with you — at no cost.',
    link: '/contact',
  },
];

const STATS = [
  { end: 20, suffix: '+', label: 'Years of Excellence' },
  { end: 5000, suffix: '+', label: 'Happy Homes' },
  { end: 500, suffix: '+', label: 'Fabric Varieties' },
  { end: 15000, suffix: '+', label: 'Windows Transformed' },
];

const PROCESS_STEPS = [
  { num: '01', title: 'Consultation', desc: 'Free in-home visit, precise measurement and honest advice.' },
  { num: '02', title: 'Design', desc: 'Choose from 500+ fabrics with our styling experts.' },
  { num: '03', title: 'Fabrication', desc: 'Custom stitching and crafting to the millimetre.' },
  { num: '04', title: 'Installation', desc: 'White-glove fitting with flawless track operation.' },
];

const FAQS = [
  {
    q: 'Where can I buy custom curtains in Coimbatore with free home measurement?',
    a: 'Vigneshwara Curtains Works & Services (VCW), located at Shop No: 1134, Thadagam Road, RS Puram, Coimbatore, offers 500+ fabrics with free in-home swatch consultation, measurement, custom stitching, and installation across Coimbatore.',
  },
  {
    q: 'What curtain stitching and heading styles does Vigneshwara Curtains offer?',
    a: 'We custom-stitch Ripple Fold, Pinch Pleat, Eyelet, Goblet, and Box Pleat curtains paired with extruded aluminium glide tracks and twin-wheel carriers.',
  },
  {
    q: 'How long does custom curtain installation take in Coimbatore?',
    a: 'Once you select the fabric and heading style, custom fabrication and white-glove installation typically take 3 to 7 working days.',
  },
  {
    q: 'Do you provide motorized curtains and window blinds in Coimbatore?',
    a: 'Yes. We supply and install Somfy motorized curtain tracks (compatible with Alexa and Google Home), zebra blinds, roller blinds, roman blinds, designer wallpapers, and mosquito nets.',
  },
];

const Home = () => {
  usePageSEO({
    title: 'Vigneshwara Curtains Works | Best Custom Curtains & Blinds in Coimbatore',
    description: 'Vigneshwara Curtains Works & Services (VCW) in RS Puram, Coimbatore — bespoke curtains (ripple fold, pinch pleat, eyelet, goblet, box pleat), window blinds, Somfy motorized tracks, wallpapers & mosquito nets since 2010.',
  });

  return (
    <div className="home-page">
      {/* 1. Entrance — full-screen realistic curtain track, hooks & drapes */}
      <AnatomySection />

      {/* 2. Marquee ribbon */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-inner">
          {[0, 1].map((dup) => (
            <div className="marquee-group" key={dup}>
              {MARQUEE_ITEMS.map((item) => (
                <span className="marquee-item" key={`${dup}-${item}`}>
                  {item}
                  <svg className="marquee-star" width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
                  </svg>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 4. 3D fabric showcase */}
      <FabricShowcase />

      {/* 5. Heading styles */}
      <section className="heading-styles" aria-label="Curtain heading styles">
        <div className="container">
          <ScrollReveal>
            <div className="section-header text-center">
              <span className="section-label">The Finishing Touch</span>
              <h2 className="section-title">Choose Your Heading Style</h2>
              <p className="section-subtitle">
                The silhouette at the top of every drape — five signature headings, all tailored to order.
              </p>
            </div>
          </ScrollReveal>

          <div className="heading-grid">
            {HEADING_STYLES.map((style, index) => (
              <ScrollReveal key={style.name} delay={index * 0.08}>
                <div className="heading-card">
                  <div className="heading-thumb">
                    <img
                      src={getAssetUrl(style.image)}
                      alt={`${style.name} curtain heading style`}
                    />
                  </div>
                  <div className="heading-card-body">
                    <h3>{style.name}</h3>
                    <p>{style.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Rod & Track Systems */}
      <section className="tracks-section" aria-label="Curtain rods and tracks">
        <div className="container">
          <ScrollReveal>
            <div className="section-header text-center">
              <span className="section-label">Hardware &amp; Support</span>
              <h2 className="section-title">Rods &amp; Track Systems</h2>
              <p className="section-subtitle">
                Precision-engineered rods and glide tracks matched to your curtain heading style.
              </p>
            </div>
          </ScrollReveal>

          <div className="tracks-grid">
            {ROD_TRACKS.map((item, index) => (
              <ScrollReveal key={item.name} delay={index * 0.08}>
                <article className="track-card">
                  <div className="track-thumb">
                    <img
                      src={getAssetUrl(item.image)}
                      alt={`${item.name} curtain hardware`}
                    />
                    <span className="track-tag">{item.tag}</span>
                  </div>
                  <div className="track-card-body">
                    <h3>{item.name}</h3>
                    <p>{item.desc}</p>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Offerings */}
      <section className="offerings" aria-label="Our services">
        <div className="container">
          <ScrollReveal>
            <div className="section-header text-center">
              <span className="section-label">What We Do</span>
              <h2 className="section-title">Everything Between Wall and Window</h2>
              <p className="section-subtitle">
                Six specialised services, one accountable team — from first swatch to final fitting.
              </p>
            </div>
          </ScrollReveal>

          <div className="offerings-grid">
            {OFFERINGS.map((item, index) => (
              <ScrollReveal key={item.title} delay={(index % 3) * 0.1}>
                <TiltCard className="offering-tilt">
                  <Link to={item.link} className="offering-card">
                    <div className="offering-image">
                      <img src={getAssetUrl(item.image)} alt={item.title} loading="lazy" />
                      <span className="offering-tag">{item.tag}</span>
                    </div>
                    <div className="offering-body">
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                      <span className="offering-cta">
                        Explore
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                      </span>
                    </div>
                  </Link>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Stats band */}
      <section className="stats-band" aria-label="VCW by the numbers">
        <div className="container">
          <div className="home-stats-grid">
            {STATS.map((stat, index) => (
              <ScrollReveal key={stat.label} delay={index * 0.1}>
                <Counter end={stat.end} suffix={stat.suffix} className="stats-counter" label={stat.label} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Process */}
      <section className="process" aria-label="How it works">
        <div className="container">
          <ScrollReveal>
            <div className="section-header text-center">
              <span className="section-label">How It Works</span>
              <h2 className="section-title">From Vision to Reality</h2>
            </div>
          </ScrollReveal>

          <div className="journey-steps">
            <motion.div
              className="journey-line"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: '0px 0px -20% 0px' }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            />
            {PROCESS_STEPS.map((step, index) => (
              <ScrollReveal key={step.num} delay={index * 0.12}>
                <div className="journey-step">
                  <div className="journey-number">{step.num}</div>
                  <h4>{step.title}</h4>
                  <p>{step.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Testimonials */}
      <section className="testimonials" aria-label="Client testimonials">
        <div className="container">
          <ScrollReveal>
            <div className="section-header text-center">
              <span className="section-label">Client Love</span>
              <h2 className="section-title">What Our Clients Say</h2>
            </div>
          </ScrollReveal>
          <ScrollReveal>
            <TestimonialCarousel />
          </ScrollReveal>
        </div>
      </section>

      {/* 10. FAQ (matches FAQPage Schema for Search & AI) */}
      <section className="home-faq" aria-label="Frequently asked questions about curtains in Coimbatore">
        <div className="container">
          <ScrollReveal>
            <div className="section-header text-center">
              <span className="section-label">Coimbatore Curtain Guide</span>
              <h2 className="section-title">Frequently Asked Questions</h2>
            </div>
          </ScrollReveal>
          <div className="home-faq-grid">
            {FAQS.map((item, idx) => (
              <ScrollReveal key={item.q} delay={idx * 0.06}>
                <article className="home-faq-card">
                  <h3>{item.q}</h3>
                  <p>{item.a}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 11. CTA */}
      <section className="cta" aria-label="Book a consultation">
        <div className="cta-folds" aria-hidden="true" />
        <div className="container">
          <ScrollReveal>
            <div className="cta-content text-center">
              <span className="section-label">Your Space, Transformed</span>
              <h2 className="cta-heading">Ready to Draw the Curtain<br />on Ordinary?</h2>
              <p className="cta-sub">
                Book a free in-home consultation — we arrive with 500+ fabrics,
                leave with a plan, and fit it all flawlessly.
              </p>
              <div className="cta-actions">
                <Link to="/contact" className="btn btn-primary btn-lg">Book Free Consultation</Link>
                <a href="tel:+919750366770" className="btn btn-outline-light btn-lg">Call +91 97503 66770</a>
                <a
                  href="https://wa.me/919750366770"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-light btn-lg"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Home;
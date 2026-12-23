import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  BatteryCharging,
  Camera,
  Cpu,
  Layers3,
  Menu,
  MonitorSmartphone,
  X
} from 'lucide-react';
import PhoneStage from './components/PhoneStage.jsx';

const productAsset = file => `${import.meta.env.BASE_URL}products/${file}`;

const finishes = [
  { id: 'titanium-black', name: 'Titanium Black', hex: '#34383c', image: productAsset('titanium-black.svg'), front: productAsset('titanium-black-front.svg'), rear: productAsset('titanium-black-rear.svg'), side: productAsset('titanium-black-side.svg') },
  { id: 'natural-titanium', name: 'Natural Titanium', hex: '#aaa69e', image: productAsset('natural-titanium.svg'), front: productAsset('natural-titanium-front.svg'), rear: productAsset('natural-titanium-rear.svg'), side: productAsset('natural-titanium-side.svg') },
  { id: 'desert-gold', name: 'Desert Gold', hex: '#a98f70', image: productAsset('desert-gold.svg'), front: productAsset('desert-gold-front.svg'), rear: productAsset('desert-gold-rear.svg'), side: productAsset('desert-gold-side.svg') },
  { id: 'arctic-silver', name: 'Arctic Silver', hex: '#d2d3d0', image: productAsset('arctic-silver.svg'), front: productAsset('arctic-silver-front.svg'), rear: productAsset('arctic-silver-rear.svg'), side: productAsset('arctic-silver-side.svg') },
  { id: 'deep-blue', name: 'Deep Blue', hex: '#26384d', image: productAsset('deep-blue.svg'), front: productAsset('deep-blue-front.svg'), rear: productAsset('deep-blue-rear.svg'), side: productAsset('deep-blue-side.svg') }
];

const storageOptions = ['256GB', '512GB', '1TB'];

const specifications = [
  ['Display', '6.9-inch concept Super Retina display', 'Illustrative'],
  ['Camera', '48MP triple-camera system with spatial detail', 'Concept'],
  ['Performance', 'Next-generation A-series class performance', 'Illustrative'],
  ['Battery', 'All-day battery concept with refined efficiency', 'Not verified'],
  ['Design', 'Grade-5 titanium-inspired frame', 'Concept'],
  ['Storage', '256GB, 512GB or 1TB showcase options', 'Selected configuration']
];

const features = [
  { icon: MonitorSmartphone, number: '01', title: 'Immersive display', text: 'An edge-to-edge concept surface designed to make every image feel immediate and every line feel quiet.', note: 'Illustrative display concept' },
  { icon: Camera, number: '02', title: 'A considered camera', text: 'A sculpted lens system imagined around natural detail, expressive low light and effortless composition.', note: 'Concept camera system' },
  { icon: Cpu, number: '03', title: 'Calm performance', text: 'A visual study of a faster, more efficient experience that keeps complexity outside of the moment.', note: 'No verified performance data' },
  { icon: BatteryCharging, number: '04', title: 'Energy that lasts', text: 'Intelligent power, refined internals and a silhouette that balances capability with ease.', note: 'Illustrative battery concept' },
  { icon: Layers3, number: '05', title: 'Premium by touch', text: 'A titanium-inspired frame brings together precise surfaces, tactile controls and a weightless silhouette.', note: 'Concept materials' }
];

function Reveal({ children, className = '', delay = 0 }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: reduceMotion ? 0 : 0.72, delay: reduceMotion ? 0 : delay, ease: [0.2, 0.75, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

function scrollToSection(id) {
  const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  document.querySelector(id)?.scrollIntoView({ behavior });
}

export default function App() {
  const [activeFinish, setActiveFinish] = useState(finishes[1]);
  const [storage, setStorage] = useState(storageOptions[0]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [galleryView, setGalleryView] = useState('front');
  const [activeSection, setActiveSection] = useState('#home');
  const menuToggleRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    document.title = 'iPhone 18 — A Clearer Perspective';
    const hash = window.location.hash;
    if (hash && document.querySelector(hash)) {
      requestAnimationFrame(() => scrollToSection(hash));
    }
    function syncHash() {
      if (window.location.hash && document.querySelector(window.location.hash)) {
        scrollToSection(window.location.hash);
      }
    }
    window.addEventListener('popstate', syncHash);
    return () => window.removeEventListener('popstate', syncHash);
  }, []);

  useEffect(() => {
    function closeMenuOnEscape(event) {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    }
    window.addEventListener('keydown', closeMenuOnEscape);
    return () => window.removeEventListener('keydown', closeMenuOnEscape);
  }, [menuOpen]);

  useEffect(() => {
    const sections = navItems
      .map(([, id]) => document.querySelector(id))
      .filter(Boolean);
    const observer = new IntersectionObserver(entries => {
      const visible = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible?.target.id) setActiveSection(`#${visible.target.id}`);
    }, { rootMargin: '-20% 0px -65% 0px', threshold: [0.05, 0.15, 0.3] });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const navItems = [
    ['Home', '#home'],
    ['Design', '#design'],
    ['Features', '#features'],
    ['Gallery', '#gallery'],
    ['Specifications', '#specifications']
  ];

  function navigateTo(id) {
    setMenuOpen(false);
    if (window.matchMedia('(max-width: 980px)').matches) {
      menuToggleRef.current?.focus();
    }
    setActiveSection(id);
    window.history.pushState(null, '', id);
    scrollToSection(id);
  }

  function handleRadioKeyDown(event, values, currentValue, setValue, getValue) {
    const handledKeys = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'];
    if (!handledKeys.includes(event.key)) return;
    event.preventDefault();
    const currentIndex = values.findIndex(value =>
      (getValue ? getValue(value) : value) === currentValue
    );
    let nextIndex = currentIndex;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (currentIndex + 1) % values.length;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (currentIndex - 1 + values.length) % values.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = values.length - 1;
    const nextValue = values[nextIndex];
    setValue(nextValue);
    const buttons = event.currentTarget.parentElement.querySelectorAll('[role="radio"]');
    buttons[nextIndex]?.focus();
  }

  const galleryImage =
    galleryView === 'rear' ? activeFinish.rear :
    galleryView === 'side' ? activeFinish.side :
    activeFinish.front;
  const galleryImageDescription = galleryView === 'side' ? 'side profile detail view' : `${galleryView} view`;

  return (
    <div className="app-shell" id="top">
      <header className="site-header">
        <button type="button" className="brand" onClick={() => navigateTo('#home')} aria-label="Return to top">
          <span>iPhone</span><strong>18</strong>
        </button>
        <nav id="main-navigation" className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          {navItems.map(([label, id]) => (
            <a
              href={id}
              key={id}
              className={activeSection === id ? 'is-active' : ''}
              aria-current={activeSection === id ? 'location' : undefined}
              onClick={event => {
                event.preventDefault();
                navigateTo(id);
              }}
            >
              {label}
            </a>
          ))}
        </nav>
        <button ref={menuToggleRef} type="button" className="menu-toggle" aria-expanded={menuOpen} aria-controls="main-navigation" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(open => !open)}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <button type="button" className="header-explore" onClick={() => navigateTo('#design')}>Explore <ArrowRight size={14} /></button>
      </header>

      <main>
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}>
              IPHONE 18 / UNIVERSITY CONCEPT
            </motion.p>
            <motion.h1 id="hero-title" initial={reduceMotion ? false : { opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.85, ease: [0.2, 0.75, 0.2, 1] }}>
              A clearer<br /><em>perspective.</em>
            </motion.h1>
            <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reduceMotion ? 0 : 0.65 }}>
              Precision in every surface. Possibility in every detail.
            </motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : 0.8 }}>
              <button type="button" className="button button-dark" onClick={() => navigateTo('#design')}>Explore iPhone <ArrowDown size={15} /></button>
              <button type="button" className="text-link" onClick={() => navigateTo('#gallery')}>View the gallery <ArrowRight size={14} /></button>
            </motion.div>
          </div>
          <motion.div className="hero-visual" initial={reduceMotion ? false : { opacity: 0, scale: 0.92, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: reduceMotion ? 0 : 1.05, delay: 0.12 }}>
            <PhoneStage finish={activeFinish} compact />
          </motion.div>
          <span className="hero-index">CONCEPT STUDY / 2026</span>
        </section>

        <section className="design-section" id="design">
          <Reveal className="design-heading">
            <p className="eyebrow">01 — PRODUCT DESIGN</p>
            <h2>Sculpted to feel<br /><em>effortless.</em></h2>
          </Reveal>
          <div className="design-composition">
            <Reveal className="design-view design-view-front">
              <span className="view-label">01 / FRONT</span>
              <AnimatePresence mode="wait">
                <motion.img key={`front-${activeFinish.id}`} src={activeFinish.front} alt={`iPhone 18 concept in ${activeFinish.name}, front view`} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.45 }} />
              </AnimatePresence>
            </Reveal>
            <Reveal className="design-view design-view-rear" delay={0.08}>
              <span className="view-label">02 / REAR</span>
              <AnimatePresence mode="wait">
                <motion.img key={`rear-${activeFinish.id}`} src={activeFinish.rear} alt={`iPhone 18 concept in ${activeFinish.name}, rear view`} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.45 }} />
              </AnimatePresence>
            </Reveal>
          </div>
          <Reveal className="finish-panel">
            <div className="panel-heading">
              <div><span className="small-label">02 / FINISH</span><strong>{activeFinish.name}</strong></div>
              <span className="concept-tag">CONCEPT FINISH</span>
            </div>
            <div className="finish-options" role="radiogroup" aria-label="Choose a finish">
              {finishes.map(finish => (
                <button
                  type="button"
                  role="radio"
                  aria-checked={activeFinish.id === finish.id}
                  tabIndex={activeFinish.id === finish.id ? 0 : -1}
                  className={activeFinish.id === finish.id ? 'finish-option is-selected' : 'finish-option'}
                  key={finish.id}
                  onClick={() => setActiveFinish(finish)}
                  onKeyDown={event => handleRadioKeyDown(event, finishes, finish.id, setActiveFinish, item => item.id)}
                  aria-label={finish.name}
                >
                  <span className="finish-swatch" style={{ background: finish.hex }} />
                  <small>{finish.name}</small>
                </button>
              ))}
            </div>
            <div className="storage-row">
              <span className="small-label">03 / STORAGE</span>
              <div className="storage-options" role="radiogroup" aria-label="Choose storage capacity">
                {storageOptions.map(option => (
                  <button
                    type="button"
                    role="radio"
                    aria-checked={storage === option}
                    tabIndex={storage === option ? 0 : -1}
                    className={storage === option ? 'storage-option is-selected' : 'storage-option'}
                    key={option}
                    onClick={() => setStorage(option)}
                    onKeyDown={event => handleRadioKeyDown(event, storageOptions, storage, setStorage)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            <p className="selection-summary" aria-live="polite">{activeFinish.name} · {storage}</p>
          </Reveal>
        </section>

        <section className="features-section" id="features">
          <Reveal className="features-heading">
            <p className="eyebrow">02 — THE EXPERIENCE</p>
            <h2>Small details.<br /><em>Lasting impact.</em></h2>
          </Reveal>
          <div className="feature-list">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Reveal className="feature-row" delay={index * 0.035} key={feature.title}>
                  <span className="feature-number">{feature.number}</span>
                  <Icon className="feature-icon" size={25} strokeWidth={1.25} />
                  <div><h3>{feature.title}</h3><p>{feature.text}</p></div>
                  <span className="feature-note">{feature.note}</span>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section className="gallery-section" id="gallery">
          <Reveal className="gallery-heading">
            <p className="eyebrow">03 — GALLERY</p>
            <h2>Seen from<br /><em>every angle.</em></h2>
          </Reveal>
          <div className="gallery-layout">
            <div className="gallery-main" style={{ '--finish-accent': activeFinish.hex }}>
              <AnimatePresence mode="wait">
                <motion.img key={`${galleryView}-${activeFinish.id}`} src={galleryImage} alt={`iPhone 18 concept in ${activeFinish.name}, ${galleryImageDescription}`} initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.02 }} transition={{ duration: reduceMotion ? 0 : 0.45 }} />
              </AnimatePresence>
              <span>{activeFinish.name} / {galleryView === 'side' ? 'DETAIL' : galleryView.toUpperCase()}</span>
            </div>
            <div className="gallery-controls" role="group" aria-label="Gallery view">
              {[
                ['front', '01', 'Front'],
                ['rear', '02', 'Rear'],
                ['side', '03', 'Detail']
              ].map(([view, number, label]) => (
                <button type="button" className={galleryView === view ? 'gallery-control is-selected' : 'gallery-control'} key={view} onClick={() => setGalleryView(view)} aria-pressed={galleryView === view}>
                  <span>{number}</span><strong>{label}</strong><ArrowRight size={13} />
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="specifications-section" id="specifications">
          <Reveal className="specifications-heading">
            <p className="eyebrow">04 — SPECIFICATIONS</p>
            <h2>The measured<br /><em>details.</em></h2>
            <p>Concept specifications are illustrative and not verified Apple information.</p>
          </Reveal>
          <div className="specification-list">
            {specifications.map(([label, value, status], index) => (
              <motion.div className="specification-row" key={label} initial={reduceMotion ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: reduceMotion ? 0 : 0.42, delay: reduceMotion ? 0 : index * 0.04 }}>
                <span>0{index + 1}</span><strong>{label}</strong><p>{value}</p><small>{status}</small>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <Reveal className="about-heading">
            <p className="eyebrow">05 — ABOUT THE PROJECT</p>
            <h2>An exercise in<br /><em>possibility.</em></h2>
          </Reveal>
          <Reveal className="about-copy" delay={0.08}>
            <p>This iPhone 18 concept is an independent university semester project exploring premium product presentation, visual storytelling and front-end interaction.</p>
            <p>It is not an official Apple product, an announcement or a commercial storefront. The product imagery and specifications are original, illustrative study materials created for academic demonstration.</p>
          </Reveal>
        </section>

        <section className="contact-section" id="contact">
          <Reveal>
            <p className="eyebrow">PROJECT CONTACT</p>
            <h2>Created for<br /><em>one product.</em></h2>
          </Reveal>
          <Reveal className="contact-details" delay={0.08}>
            <p>University semester portfolio<br />Frontend design and development</p>
            <span>Independent concept · 2026</span>
            <button type="button" className="text-link" onClick={() => navigateTo('#top')}>Back to beginning <ArrowDown size={14} /></button>
          </Reveal>
        </section>
      </main>

      <footer className="site-footer">
        <button type="button" className="brand footer-brand" onClick={() => navigateTo('#home')}><span>iPhone</span><strong>18</strong></button>
        <nav aria-label="Footer navigation">
          {navItems.map(([label, id]) => (
            <a
              href={id}
              key={id}
              onClick={event => {
                event.preventDefault();
                navigateTo(id);
              }}
            >
              {label}
            </a>
          ))}
        </nav>
        <p>© 2026 · Independent university concept<br />Unofficial and not affiliated with Apple Inc.</p>
      </footer>
    </div>
  );
}

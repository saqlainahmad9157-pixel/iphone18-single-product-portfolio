import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Aperture,
  BatteryCharging,
  Camera,
  Cpu,
  ImagePlus,
  Menu,
  MonitorSmartphone,
  PenLine,
  ShieldCheck,
  Sparkles,
  WandSparkles,
  X,
  Zap
} from 'lucide-react';
import PhoneStage from './components/PhoneStage.jsx';

const productAsset = file => `${import.meta.env.BASE_URL}products/${file}`;

const finishes = [
  { id: 'black', name: 'Black', hex: '#34383c' },
  { id: 'silver', name: 'Silver', hex: '#d2d3d0' },
  { id: 'glacier', name: 'Glacier', hex: '#b7c8d0' },
  { id: 'burgundy', name: 'Burgundy', hex: '#6f2732' }
];

const storageOptions = ['256GB', '512GB', '1TB', '2TB'];

const navItems = [
  ['Home', '#home'],
  ['Design', '#design'],
  ['Camera', '#camera'],
  ['Performance', '#performance'],
  ['Display', '#display'],
  ['Dynamic Island', '#island'],
  ['Apple Intelligence', '#intelligence'],
  ['Battery', '#battery'],
  ['Specifications', '#specifications'],
  ['Comparison', '#compare'],
  ['Gallery', '#gallery']
];

const modelDetails = {
  pro: {
    name: 'iPhone 18 Pro',
    display: '6.3-inch',
    resolution: '2622 × 1206',
    dimensions: '150.0 × 71.9 × 8.75 mm',
    weight: '211 g',
    videoPlayback: 'Up to 36 hours',
    streamedPlayback: 'Up to 33 hours',
    typicalUse: 'Up to 24 hours'
  },
  'pro-max': {
    name: 'iPhone 18 Pro Max',
    display: '6.9-inch',
    resolution: '2868 × 1320',
    dimensions: '163.4 × 78.0 × 8.75 mm',
    weight: '249 g',
    videoPlayback: 'Up to 45 hours',
    streamedPlayback: 'Up to 40 hours',
    typicalUse: 'Up to 30 hours'
  }
};

const comparisonRows = [
  ['Display', '6.3-inch OLED', '6.9-inch OLED'],
  ['Resolution', '2622 × 1206 at 460 ppi', '2868 × 1320 at 460 ppi'],
  ['Dimensions (H × W × D)', '150.0 × 71.9 × 8.75 mm', '163.4 × 78.0 × 8.75 mm'],
  ['Weight', '211 g', '249 g'],
  ['Camera system', '48MP Pro Fusion system', '48MP Pro Fusion system'],
  ['Chip', 'A20 Pro', 'A20 Pro'],
  ['Video playback', 'Up to 36 hours', 'Up to 45 hours'],
  ['Streamed video playback', 'Up to 33 hours', 'Up to 40 hours'],
  ['Typical use', 'Up to 24 hours', 'Up to 30 hours'],
  ['Fast wired charge', 'Up to 50% in around 15 min*', 'Up to 50% in around 15 min*'],
  ['Wireless charging', 'MagSafe and Qi2 up to 25W', 'MagSafe and Qi2 up to 25W'],
  ['Storage', '256GB, 512GB, 1TB, 2TB', '256GB, 512GB, 1TB, 2TB'],
  ['Finishes', 'Black, Silver, Glacier, Burgundy', 'Black, Silver, Glacier, Burgundy'],
  ['Connectivity', '5G, Wi-Fi 7, Bluetooth 6', '5G, Wi-Fi 7, Bluetooth 6']
];

const intelligenceDemos = [
  { id: 'writing', title: 'Writing assistance', description: 'Compose, proofread and adjust the tone of a draft.', icon: PenLine },
  { id: 'images', title: 'Image creation & editing', description: 'Explore Image Playground, Spatial Reframing, Extend and Clean Up.', icon: ImagePlus },
  { id: 'notifications', title: 'Notification summaries', description: 'A visual example of summarized notifications at a glance.', icon: MonitorSmartphone },
  { id: 'siri', title: 'Siri interaction', description: 'A sample natural-language request and response.', icon: Sparkles },
  { id: 'assistance', title: 'Intelligent assistance', description: 'Contextual suggestions can help take actions across apps.', icon: WandSparkles }
];

function AIDemonstration({ demo, index }) {
  const Icon = demo.icon;
  return (
    <Reveal className={`ai-demo ai-demo-${demo.id}`} delay={index * 0.035}>
      <div className="ai-demo-copy">
        <span className="ai-demo-number">0{index + 1}</span>
        <Icon size={20} strokeWidth={1.5} />
        <h3>{demo.title}</h3>
        <p>{demo.description}</p>
      </div>
      <div className={`ai-mock ai-mock-${demo.id}`} aria-label={`${demo.title} simulated interface`}>
        {demo.id === 'writing' && <>
          <span className="mock-app-label">MAIL · DRAFT</span>
          <p className="mock-muted">Could we move our project review to Thursday? I’ll share the updated work beforehand.</p>
          <div className="mock-action"><Sparkles size={14} /> Friendly tone</div>
          <p className="mock-result">Hi everyone — would Thursday work for our project review? I’ll send the latest updates ahead of time.</p>
        </>}
        {demo.id === 'images' && <>
          <div className="mock-artwork"><span /><i /><b /></div>
          <span className="mock-app-label">IMAGE PLAYGROUND · EXAMPLE</span>
          <div className="mock-action"><ImagePlus size={14} /> Create or edit an image</div>
          <p className="mock-muted">Visual placeholder — no image generation runs on this website.</p>
        </>}
        {demo.id === 'notifications' && <>
          <span className="mock-app-label">NOTIFICATION SUMMARY · EXAMPLE</span>
          <div className="mock-notification"><strong>Messages · 3 notifications</strong><span>Alex shared the meeting notes and suggested a time for tomorrow.</span></div>
          <div className="mock-notification"><strong>Mail · 2 notifications</strong><span>Your delivery update and a reply from the project group.</span></div>
        </>}
        {demo.id === 'siri' && <>
          <span className="mock-app-label">SIRI AI · SAMPLE REQUEST</span>
          <div className="mock-bubble mock-user">Help me plan my afternoon.</div>
          <div className="mock-bubble mock-assistant">You have a reminder at 2:00 and an open hour before your 4:00 meeting.</div>
        </>}
        {demo.id === 'assistance' && <>
          <span className="mock-app-label">SUGGESTED ACTIONS · EXAMPLE</span>
          <p className="mock-muted">“Let’s meet after the presentation.”</p>
          <div className="mock-suggestions"><span>Add to Calendar</span><span>Set Reminder</span></div>
          <p className="mock-muted">Suggestions shown here are static demonstration content.</p>
        </>}
      </div>
    </Reveal>
  );
}

function Reveal({ children, className = '', delay = 0 }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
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

function GalleryImage({ src, fallbackSrc, alt, reduceMotion, view }) {
  const [displayedSrc, setDisplayedSrc] = useState(src);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const candidates = fallbackSrc && fallbackSrc !== src ? [src, fallbackSrc] : [src];

    function loadCandidate(index) {
      if (cancelled) return;
      if (index >= candidates.length) {
        setLoadFailed(true);
        console.error('[GalleryImage] Failed to load product SVG:', candidates);
        return;
      }

      const candidate = candidates[index];
      const image = new Image();
      image.onload = () => {
        if (cancelled) return;
        setDisplayedSrc(candidate);
        setLoadFailed(false);
      };
      image.onerror = () => {
        if (cancelled) return;
        console.error('[GalleryImage] Failed to load product SVG:', candidate);
        loadCandidate(index + 1);
      };
      image.src = candidate;
    }

    loadCandidate(0);
    return () => {
      cancelled = true;
    };
  }, [src, fallbackSrc]);

  if (loadFailed) {
    return (
      <div className="gallery-render-fallback" role="img" aria-label={alt}>
        <strong>Phone render unavailable</strong>
        <span>{alt}</span>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.img
        key={`${alt}-${displayedSrc}`}
        className={`gallery-phone-image gallery-phone-image-${view}`}
        src={displayedSrc}
        alt={alt}
        initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.45 }}
        onError={event => console.error('[GalleryImage] Rendered image failed:', event.currentTarget.currentSrc || displayedSrc)}
      />
    </AnimatePresence>
  );
}

export default function App() {
  const [activeModel, setActiveModel] = useState('pro');
  const [activeFinish, setActiveFinish] = useState(finishes[0]);
  const [storage, setStorage] = useState(storageOptions[0]);
  const [galleryView, setGalleryView] = useState('front');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');
  const menuToggleRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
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
    function closeMenu(event) {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    }
    window.addEventListener('keydown', closeMenu);
    return () => window.removeEventListener('keydown', closeMenu);
  }, [menuOpen]);

  useEffect(() => {
    const sections = navItems
      .map(([, id]) => document.querySelector(id))
      .filter(Boolean);
    const observer = new IntersectionObserver(entries => {
      const visible = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible?.id) setActiveSection(`#${visible.id}`);
    }, { rootMargin: '-20% 0px -65% 0px', threshold: [0.08, 0.2] });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  function navigateTo(id) {
    setMenuOpen(false);
    if (window.matchMedia('(max-width: 1200px)').matches) menuToggleRef.current?.focus();
    setActiveSection(id);
    window.history.pushState(null, '', id);
    scrollToSection(id);
  }

  function handleRadioKeyDown(event, values, currentValue, setValue, getValue) {
    const handled = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'];
    if (!handled.includes(event.key)) return;
    event.preventDefault();
    const currentIndex = values.findIndex(value => (getValue ? getValue(value) : value) === currentValue);
    let nextIndex = currentIndex;
    if (['ArrowRight', 'ArrowDown'].includes(event.key)) nextIndex = (currentIndex + 1) % values.length;
    if (['ArrowLeft', 'ArrowUp'].includes(event.key)) nextIndex = (currentIndex - 1 + values.length) % values.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = values.length - 1;
    setValue(values[nextIndex]);
    event.currentTarget.parentElement.querySelectorAll('[role="radio"]')[nextIndex]?.focus();
  }

  const selectedModel = modelDetails[activeModel];
  const modelName = selectedModel.name;
  const productImage = view => productAsset(`${activeFinish.id}-${activeModel}-${view}.svg`);
  const galleryImage = productImage(galleryView);
  const fallbackImage = view => productAsset(`black-${activeModel}-${view}.svg`);

  useEffect(() => {
    ['front', 'rear', 'side'].forEach(view => {
      const image = new Image();
      image.src = productImage(view);
    });
  }, [activeModel, activeFinish]);

  return (
    <div className="app-shell" id="top">
      <header className="site-header">
        <button type="button" className="brand" onClick={() => navigateTo('#home')} aria-label="Return to top">
          <span>iPhone</span><strong>{activeModel === 'pro-max' ? '18 Pro Max' : '18 Pro'}</strong>
        </button>
        <nav id="main-navigation" className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          {navItems.map(([label, id]) => (
            <a href={id} key={id} className={activeSection === id ? 'is-active' : ''} aria-current={activeSection === id ? 'location' : undefined} onClick={event => { event.preventDefault(); navigateTo(id); }}>
              {label}
            </a>
          ))}
        </nav>
        <button ref={menuToggleRef} type="button" className="menu-toggle" aria-expanded={menuOpen} aria-controls="main-navigation" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(open => !open)}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <button type="button" className="header-explore" onClick={() => navigateTo('#compare')}>Compare models</button>
      </header>

      <main>
        <section className="hero pro-hero" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>IPHONE 18 PRO / OFFICIAL SPECIFICATIONS</motion.p>
            <motion.h1 id="hero-title" initial={reduceMotion ? false : { opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.85 }}>
              Pro further.
            </motion.h1>
            <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reduceMotion ? 0 : 0.5 }}>
              Exceptional cameras. A20 Pro performance. Aluminium design.
            </motion.p>
            <div className="model-switch" role="radiogroup" aria-label="Choose iPhone model">
              <button type="button" role="radio" aria-checked={activeModel === 'pro'} className={activeModel === 'pro' ? 'is-selected' : ''} onClick={() => setActiveModel('pro')} onKeyDown={event => handleRadioKeyDown(event, ['pro', 'pro-max'], activeModel, setActiveModel)}>iPhone 18 Pro</button>
              <button type="button" role="radio" aria-checked={activeModel === 'pro-max'} className={activeModel === 'pro-max' ? 'is-selected' : ''} onClick={() => setActiveModel('pro-max')} onKeyDown={event => handleRadioKeyDown(event, ['pro', 'pro-max'], activeModel, setActiveModel)}>iPhone 18 Pro Max</button>
            </div>
          </div>
          <motion.div className="hero-visual" initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduceMotion ? 0 : 1 }}>
            <PhoneStage finish={{ ...activeFinish, image: productImage('front'), fallbackImage: fallbackImage('front'), modelName }} compact />
          </motion.div>
          <p className="hero-visual-disclaimer">Illustrative product artwork — not official Apple photography or a product render.</p>
          <div className="hero-model-specs" aria-live="polite">
            <strong>{modelName}</strong>
            <span>{selectedModel.display} display</span>
            <span>{activeFinish.name} finish</span>
            <span>{selectedModel.dimensions}</span>
            <span>{selectedModel.weight}</span>
            <span>{selectedModel.videoPlayback} video playback</span>
          </div>
        </section>

        <section className="cinematic camera-section" id="camera">
          <Reveal className="section-heading"><p className="eyebrow">48MP PRO FUSION</p><h2>Every detail.<br /><em>On purpose.</em></h2></Reveal>
          <div className="camera-showcase">
            <Reveal className="camera-lens"><Aperture size={180} strokeWidth={0.55} /><span>ƒ/1.48 — ƒ/4.0</span></Reveal>
            <Reveal className="camera-specs" delay={0.08}>
              <div><strong>48MP</strong><p>Fusion Main with variable aperture</p></div>
              <div><strong>48MP</strong><p>Fusion Ultra Wide</p></div>
              <div><strong>48MP</strong><p>Fusion Telephoto</p></div>
              <div><strong>8x</strong><p>Optical-quality zoom</p></div>
            </Reveal>
          </div>
          <Reveal className="camera-controls">
            <Camera size={26} strokeWidth={1.4} />
            <p>Camera Control and Pro Camera Controls for aperture, shutter speed, white balance and histogram.</p>
          </Reveal>
        </section>

        <section className="cinematic performance-section" id="performance">
          <Reveal className="section-heading"><p className="eyebrow">A20 PRO</p><h2>AI speed.<br /><em>Built in.</em></h2></Reveal>
          <div className="chip-stage">
            <motion.div className="chip-core" initial={reduceMotion ? false : { scale: 0.8, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }}><Cpu size={86} strokeWidth={0.8} /><span>A20<br /><strong>PRO</strong></span></motion.div>
            <div className="chip-spec"><strong>6-core</strong><span>CPU</span></div>
            <div className="chip-spec"><strong>7-core</strong><span>GPU</span></div>
            <div className="chip-spec"><strong>Dual 16-core</strong><span>Neural Engine</span></div>
          </div>
          <Reveal className="performance-note"><Zap size={22} /><p>Hardware-accelerated ray tracing and a next-generation vapor chamber for demanding workloads.</p></Reveal>
        </section>

        <section className="cinematic display-section" id="display">
          <Reveal className="section-heading"><p className="eyebrow">SUPER RETINA XDR</p><h2>Brilliant at<br /><em>every size.</em></h2></Reveal>
          <div className="display-stage">
            <div className={`display-phone display-pro ${activeModel === 'pro' ? 'is-current' : ''}`} aria-label="iPhone 18 Pro, 6.3-inch display"><span>6.3-inch</span><div><strong>2622 × 1206</strong><small>iPhone 18 Pro</small></div></div>
            <div className={`display-phone display-max ${activeModel === 'pro-max' ? 'is-current' : ''}`} aria-label="iPhone 18 Pro Max, 6.9-inch display"><span>6.9-inch</span><div><strong>2868 × 1320</strong><small>iPhone 18 Pro Max</small></div></div>
          </div>
          <p className="selected-model-detail" aria-live="polite">{modelName} · {selectedModel.display} Super Retina XDR OLED · {selectedModel.resolution} pixels</p>
          <Reveal className="display-features"><span>OLED</span><span>ProMotion up to 120Hz</span><span>Always-On</span><span>HDR</span><span>True Tone</span></Reveal>
        </section>

        <section className="cinematic island-section" id="island">
          <Reveal className="section-heading"><p className="eyebrow">DYNAMIC ISLAND</p><h2>A live moment.<br /><em>At a glance.</em></h2></Reveal>
          <div className="island-stage">
            <div className="demo-phone">
              <span className="mock-app-label">LIVE ACTIVITIES · SIMULATED</span>
              <motion.div className="island-activity island-music" animate={reduceMotion ? {} : { y: [0, -2, 0] }} transition={{ duration: 3, repeat: Infinity }}>
                <span className="activity-icon music-icon">♪</span>
                <div className="activity-copy"><strong>Now Playing</strong><span>Golden Hour · J. Vale</span></div>
                <span className="music-wave" aria-label="Music playback animation"><i /><i /><i /><i /><i /></span>
              </motion.div>
              <motion.div className="island-activity island-timer" animate={reduceMotion ? {} : { opacity: [1, 0.78, 1] }} transition={{ duration: 2.4, repeat: Infinity }}>
                <span className="activity-icon timer-icon">12</span>
                <div className="activity-copy"><strong>Timer running</strong><span>12:48 remaining</span><span className="timer-progress"><i /></span></div>
                <span className="activity-status">LIVE</span>
              </motion.div>
              <motion.div className="island-activity island-navigation" animate={reduceMotion ? {} : { x: [0, 3, 0] }} transition={{ duration: 4, repeat: Infinity }}>
                <span className="activity-icon route-icon">↗</span>
                <div className="activity-copy"><strong>Navigation</strong><span>Turn left · 1.2 mi</span></div>
                <span className="route-line"><i /></span>
              </motion.div>
            </div>
            <p className="demo-caption">Three concurrent visual simulations. They do not control iPhone hardware or run live music, timers, or navigation.</p>
          </div>
        </section>

        <section className="cinematic intelligence-section" id="intelligence">
          <Reveal className="section-heading"><p className="eyebrow">APPLE INTELLIGENCE</p><h2>Personal.<br /><em>Private. Powerful.</em></h2></Reveal>
          <p className="intelligence-intro">Apple describes Apple Intelligence features including writing tools, image creation and editing, Siri AI and contextual suggestions. These interface studies are static examples — no AI requests run on this website.</p>
          <div className="ai-demos">{intelligenceDemos.map((demo, index) => <AIDemonstration demo={demo} index={index} key={demo.id} />)}</div>
          <Reveal className="privacy-note"><ShieldCheck size={22} /><p>Apple says Apple Intelligence is designed with privacy protections, including on-device processing and Private Cloud Compute. Availability and usage limits may vary.</p></Reveal>
        </section>

        <section className="cinematic battery-section" id="battery">
          <Reveal className="section-heading"><p className="eyebrow">BATTERY & CHARGING</p><h2>Made to<br /><em>keep going.</em></h2></Reveal>
          <div className="battery-layout">
            <Reveal className={`battery-card ${activeModel === 'pro' ? 'is-current' : ''}`}><BatteryCharging size={40} /><strong>36h</strong><span>iPhone 18 Pro video playback · up to 33h streamed</span></Reveal>
            <Reveal className={`battery-card ${activeModel === 'pro-max' ? 'is-current' : ''}`} delay={0.06}><BatteryCharging size={40} /><strong>45h</strong><span>iPhone 18 Pro Max video playback · up to 40h streamed</span></Reveal>
            <Reveal className="battery-card" delay={0.12}><Zap size={40} /><strong>50% / 15 min</strong><span>Fast charge with a 60W or higher compatible adapter</span></Reveal>
          </div>
          <p className="battery-wireless" aria-live="polite">{modelName}: {selectedModel.typicalUse} typical use. MagSafe and Qi2 wireless charging up to 25W.</p>
        </section>

        <section className="cinematic design-section" id="design">
          <Reveal className="section-heading"><p className="eyebrow">DESIGN & DURABILITY</p><h2>Aluminium.<br /><em>Refined.</em></h2></Reveal>
          <div className="finish-showcase">
            <div className="finish-gallery" id="gallery">
              <GalleryImage
                src={galleryImage}
                fallbackSrc={fallbackImage(galleryView)}
                alt={`iPhone 18 ${modelName.includes('Max') ? 'Pro Max' : 'Pro'} in ${activeFinish.name}, ${galleryView} view`}
                reduceMotion={reduceMotion}
                view={galleryView}
              />
              <span className="visual-disclaimer">Illustrative artwork — not official Apple photography or product renders.</span>
            </div>
            <div className="finish-controls">
              <span className="small-label">FINISH</span>
              <div className="finish-options" role="radiogroup" aria-label="Choose a finish">
                {finishes.map(finish => <button type="button" role="radio" aria-checked={activeFinish.id === finish.id} tabIndex={activeFinish.id === finish.id ? 0 : -1} className={activeFinish.id === finish.id ? 'finish-option is-selected' : 'finish-option'} key={finish.id} onClick={() => setActiveFinish(finish)} onKeyDown={event => handleRadioKeyDown(event, finishes, finish.id, setActiveFinish, option => option.id)}><span style={{ background: finish.hex }} /><strong>{finish.name}</strong></button>)}
              </div>
              <div className="view-options" role="group" aria-label="Product view">{['front', 'rear', 'side'].map(view => <button type="button" key={view} className={galleryView === view ? 'is-selected' : ''} onClick={() => setGalleryView(view)} aria-pressed={galleryView === view}>{view}</button>)}</div>
              <span className="small-label">STORAGE</span>
              <div className="storage-options" role="radiogroup" aria-label="Choose storage capacity">{storageOptions.map(option => <button type="button" role="radio" aria-checked={storage === option} tabIndex={storage === option ? 0 : -1} className={storage === option ? 'is-selected' : ''} key={option} onClick={() => setStorage(option)} onKeyDown={event => handleRadioKeyDown(event, storageOptions, storage, setStorage)}>{option}</button>)}</div>
              <p className="selection-summary">{modelName} · {activeFinish.name} · {storage}</p>
              <p className="durability-note">Aluminium unibody · Ceramic Shield 2 front · Ceramic Shield back</p>
            </div>
          </div>
        </section>

        <section className="cinematic specifications-section" id="specifications">
          <Reveal className="section-heading"><p className="eyebrow">TECHNICAL SPECIFICATIONS</p><h2>Pro, by<br /><em>the numbers.</em></h2></Reveal>
          <div className="spec-summary" aria-live="polite">
            <span className="small-label">SELECTED MODEL</span>
            <h3>{modelName}</h3>
            <div><span>Display</span><strong>{selectedModel.display} · {selectedModel.resolution} · 460 ppi</strong></div>
            <div><span>Dimensions</span><strong>{selectedModel.dimensions}</strong></div>
            <div><span>Weight</span><strong>{selectedModel.weight}</strong></div>
            <div><span>Video playback</span><strong>{selectedModel.videoPlayback} · {selectedModel.streamedPlayback} streamed</strong></div>
            <div><span>Typical use</span><strong>{selectedModel.typicalUse}</strong></div>
          </div>
          <div className="spec-common">
            <span>Both models</span>
            <p>A20 Pro · 48MP Pro Fusion camera system · 256GB, 512GB, 1TB or 2TB · Black, Silver, Glacier or Burgundy · 5G · Wi-Fi 7 · Bluetooth 6 · IP68 rating.</p>
          </div>
          <p className="source-note">Source: Apple iPhone 18 Pro Technical Specifications. Playback and charging figures are Apple estimates under stated test conditions; actual results vary.</p>
        </section>

        <section className="cinematic comparison-section" id="compare">
          <Reveal className="section-heading"><p className="eyebrow">PRODUCT COMPARISON</p><h2>Which Pro?<br /><em>Your perspective.</em></h2></Reveal>
          <div className="comparison-table" role="table" aria-label="iPhone 18 Pro model comparison">
            <div className="comparison-row comparison-head" role="row"><span role="columnheader">Specification</span><strong role="columnheader">iPhone 18 Pro</strong><strong role="columnheader">iPhone 18 Pro Max</strong></div>
            {comparisonRows.map(row => <div className="comparison-row" role="row" key={row[0]}><span role="rowheader">{row[0]}</span><strong>{row[1]}</strong><strong>{row[2]}</strong></div>)}
          </div>
          <p className="source-note">*Apple’s stated wired fast-charge test uses a 60W-capable adapter or higher with Adjustable Voltage Supply and USB-C cable. For MagSafe, Apple states up to 50% in 30 minutes with a 35W adapter or higher. Shared features are listed as shared on Apple’s specifications page.</p>
        </section>
      </main>

      <footer className="site-footer">
        <button type="button" className="brand footer-brand" onClick={() => navigateTo('#home')}><span>iPhone</span><strong>{activeModel === 'pro-max' ? '18 Pro Max' : '18 Pro'}</strong></button>
        <nav aria-label="Footer navigation">{navItems.map(([label, id]) => <a href={id} key={id} onClick={event => { event.preventDefault(); navigateTo(id); }}>{label}</a>)}</nav>
        <p>Independent Apple-inspired showcase<br />Official specifications attributed to Apple.</p>
      </footer>
    </div>
  );
}

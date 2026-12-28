import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  Baby,
  CalendarDays,
  Check,
  Clock3,
  Expand,
  Heart,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  X,
} from 'lucide-react';
const heroImage = './image1.png';
const galaxyImage = './galaxy.jpg';
const geetaImage = './oneagain.png';
const gallery = Array.from({ length: 9 }, (_, index) => `./image${index + 1}.jpg`);
const emailAddress = 'info@galaxyhomedaycare.com';
const phoneNumber = '+1 630-318-6465';
const phoneLink = '+16303186465';
const googleFormUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSdh74botgN-Q36hKyHA1kS5CLbQTqbONyAs8NeUi7JLvnPAiA/viewform';

function getTourTimes(dateValue) {
  if (!dateValue) return [];

  const dayOfWeek = new Date(`${dateValue}T12:00:00`).getDay();
  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
  const firstMinute = isWeekend ? 8 * 60 : 18 * 60;
  const lastMinute = 20 * 60;

  return Array.from({ length: (lastMinute - firstMinute) / 15 }, (_, index) => {
    const totalMinutes = firstMinute + index * 15;
    const hour = Math.floor(totalMinutes / 60);
    const minute = totalMinutes % 60;
    return new Date(2000, 0, 1, hour, minute).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    });
  });
}

function getLocalDateValue(date = new Date()) {
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return localDate.toISOString().slice(0, 10);
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.fbq?.('track', 'PageView');
  }, [pathname, hash]);

  return null;
}

function PhotoButton({ src, alt, className = '', onOpen, loading = 'lazy' }) {
  return (
    <button
      className={`photo-trigger ${className}`}
      type="button"
      onClick={() => onOpen({ src, alt })}
      aria-label={`View larger photo: ${alt}`}
      title="View larger photo"
    >
      <img src={src} alt={alt} loading={loading} />
      <span className="photo-zoom-cue" aria-hidden="true"><Expand size={17} /></span>
    </button>
  );
}

function ImageLightbox({ image, onClose }) {
  const closeButton = useRef(null);

  useEffect(() => {
    if (!image) return undefined;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key === 'Tab') {
        event.preventDefault();
        closeButton.current?.focus();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    closeButton.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div className="image-lightbox" role="presentation" onClick={onClose}>
      <section className="lightbox-dialog" role="dialog" aria-modal="true" aria-label={`Enlarged photo: ${image.alt}`} onClick={(event) => event.stopPropagation()}>
        <button ref={closeButton} className="lightbox-close" type="button" onClick={onClose} aria-label="Close enlarged photo"><X size={22} /></button>
        <img src={image.src} alt={image.alt} />
        <p>Click outside the photo or press Esc to close.</p>
      </section>
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link className="brand" to="/" onClick={closeMenu} aria-label="Galaxy Home Daycare home">
          <span className="brand-mark"><Sparkles size={20} /></span>
          <span>Galaxy <b>Home Daycare</b></span>
        </Link>
        <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={`site-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/about" onClick={closeMenu}>Our story</NavLink>
          <NavLink to="/care" onClick={closeMenu}>Care &amp; hours</NavLink>
          <NavLink className="nav-cta" to="/contact" onClick={closeMenu}>Say hello <ArrowRight size={15} /></NavLink>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Link className="brand footer-brand" to="/">
          <span className="brand-mark"><Sparkles size={20} /></span>
          <span>Galaxy <b>Home Daycare</b></span>
        </Link>
        <p>We're glad you stopped by.</p>
        <div className="footer-links">
          <a href={`tel:${phoneLink}`}><Phone size={15} /> {phoneNumber}</a>
          <a href={`mailto:${emailAddress}`}><Mail size={15} /> {emailAddress}</a>
        </div>
      </div>
      <div className="footer-bottom"><span>Big hugs and bright little stars.</span><span>© {new Date().getFullYear()} Galaxy Home Daycare</span></div>
    </footer>
  );
}

function PageIntro({ eyebrow, title, text }) {
  return (
    <section className="page-intro">
      <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
      <h1>{title}</h1>
      {text && <p>{text}</p>}
    </section>
  );
}

function HomePage({ onOpenImage }) {
  return (
    <>
      <section className="hero" style={{ '--hero-image': `url(${galaxyImage})` }}>
        <div className="hero-stars" aria-hidden="true" />
        <div className="hero-content">
          <span className="eyebrow"><span className="eyebrow-dot" />Come on in, little explorers</span>
          <h1>Every little star<br /><em>deserves to shine.</em></h1>
          <p>Play, stories, snacks, and room to be themselves. That's a day at Galaxy.</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/contact">Get in touch <ArrowRight size={17} /></Link>
            <Link className="button button-quiet" to="/about">Get to know us</Link>
          </div>
          <div className="hero-note"><span className="note-stars"><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /></span> Little hands, big discoveries, happy days</div>
        </div>
        <div className="hero-photo-wrap">
          <div className="hero-photo-orbit" aria-hidden="true"><span /><span /><span /></div>
          <PhotoButton className="hero-photo" src={heroImage} alt="Children enjoying a celebration together at Galaxy Home Daycare" onOpen={onOpenImage} loading="eager" />
          <div className="photo-caption"><span className="caption-icon"><Heart size={16} fill="currentColor" /></span><span><b>Room to be a kid</b><small>Care that feels like home</small></span></div>
          <span className="floating-star star-one" aria-hidden="true">✦</span>
          <span className="floating-star star-two" aria-hidden="true">✧</span>
        </div>
        <button className="scroll-cue" type="button" onClick={() => document.getElementById('welcome')?.scrollIntoView({ behavior: 'smooth' })}><span>Scroll to explore</span><ArrowDown size={15} /></button>
      </section>

      <section className="welcome section-pad" id="welcome">
        <div className="welcome-copy">
          <span className="eyebrow"><span className="eyebrow-dot" />Welcome to Galaxy</span>
          <h2>A little play goes a <em>long way.</em></h2>
          <p>I'm Geeta, and I love seeing what children come up with when they have room to play, ask questions, and try something new. Every child brings their own sparkle to Galaxy.</p>
          <Link className="text-link" to="/about">Our story <ArrowRight size={16} /></Link>
        </div>
        <div className="welcome-stats">
          <div className="stat-card stat-card-lilac"><span className="stat-icon"><Heart size={19} /></span><strong>Like a second home</strong><p>Familiar faces, gentle care, and a place to feel right at home.</p></div>
          <div className="stat-card stat-card-peach"><span className="stat-icon"><Sparkles size={19} /></span><strong>Make-believe welcome</strong><p>Blocks, books, art, and whatever today's imagination brings.</p></div>
          <div className="welcome-sticker"><span>little stars</span><Star size={20} fill="currentColor" /></div>
        </div>
      </section>

      <section className="peek-section">
        <div className="peek-copy"><span className="eyebrow eyebrow-light"><span className="eyebrow-dot" />A day at Galaxy</span><h2>Growing, playing,<br /><em>and finding their orbit.</em></h2><p>Some days are for painting, some are for stories, and some are just for being silly. There's always something small and lovely happening.</p><Link className="button button-light" to="/care">See what our days look like <ArrowRight size={17} /></Link></div>
        <div className="peek-gallery" aria-label="Moments from Galaxy Home Daycare">{gallery.slice(0, 4).map((image, index) => <PhotoButton key={image} className={`peek-image peek-image-${index + 1}`} src={image} alt={`A happy moment at Galaxy Home Daycare ${index + 1}`} onOpen={onOpenImage} />)}</div>
      </section>

      <section className="home-contact section-pad">
        <div className="contact-prompt-icon"><Mail size={22} /></div>
        <span className="eyebrow"><span className="eyebrow-dot" />Come say hello</span>
        <h2>Let's talk about your<br /><em>little star.</em></h2>
        <p>Curious about daycare or want to come by for a visit? Give me a shout.</p>
        <Link className="button button-primary" to="/contact">Write to Geeta <ArrowRight size={17} /></Link>
      </section>
    </>
  );
}

function AboutPage({ onOpenImage }) {
  return (
    <div className="inner-page">
      <PageIntro eyebrow="Our story" title={<>A little place to play,<br /><em>laugh, and grow.</em></>} text="I'm Geeta. I started Galaxy to give little ones a cozy place to spend their days and be themselves." />
      <section className="about-story content-grid">
        <div className="about-photo-frame"><PhotoButton className="about-portrait" src={geetaImage} alt="Geeta Bhatia, caregiver at Galaxy Home Daycare" onOpen={onOpenImage} /><span className="photo-stamp"><Heart size={16} fill="currentColor" /> Happy to meet you</span></div>
        <div className="about-copy"><span className="eyebrow"><span className="eyebrow-dot" />A little about me</span><h2>Hi, I'm <em>Geeta.</em></h2><p>I've been working in daycare since 2015. I love getting down on the floor to play, hearing the stories little ones come up with, and seeing them get proud of something they learned to do.</p><p>Most of all, I want each child to feel comfortable here—to laugh, make a mess, ask a million questions, and know there's someone looking out for them. I can't wait to meet you both.</p><Link className="text-link" to="/contact">Come say hello <ArrowRight size={16} /></Link></div>
      </section>
      <section className="values-section"><div className="section-heading"><span className="eyebrow"><span className="eyebrow-dot" />The little things that matter</span><h2>Room to be <em>you.</em></h2></div><div className="values-grid"><article className="value-card"><span className="value-icon"><ShieldCheck size={21} /></span><h3>A cozy, safe place</h3><p>A familiar face, a kind voice, and a place where little ones can settle in.</p></article><article className="value-card"><span className="value-icon"><Sparkles size={21} /></span><h3>Curiosity encouraged</h3><p>Wondering why? Let's find out. Making up a story? Let's hear it!</p></article><article className="value-card"><span className="value-icon"><Heart size={21} /></span><h3>Every kid is different</h3><p>We make room for each child's own pace, ideas, and one-of-a-kind sparkle.</p></article></div></section>
      <section className="quote-band"><span className="quote-mark">“</span><p>Every child is like a star. Our job is to help them shine as brightly as they can.</p><span className="quote-credit">The Galaxy Home Daycare promise</span></section>
    </div>
  );
}

function CarePage() {
  const hours = [['Monday', '8:30 am – 5:00 pm'], ['Tuesday', '8:30 am – 5:00 pm'], ['Wednesday', '8:30 am – 5:00 pm'], ['Thursday', '8:30 am – 5:00 pm'], ['Friday', '8:30 am – 5:00 pm'], ['Saturday', 'Closed'], ['Sunday', 'Closed']];
  return (
    <div className="inner-page">
      <PageIntro eyebrow="Care & hours" title={<>Come play, learn,<br /><em>and make a mess.</em></>} text="A cozy home, toys to explore, and someone cheering on every little milestone." />
      <section className="care-intro content-grid"><div className="care-intro-copy"><span className="eyebrow"><span className="eyebrow-dot" />A peek at our days</span><h2>Little people.<br /><em>Big adventures.</em></h2><p>We'll read stories, build towers, make art, and get some fresh air. I help children learn and grow through play, with plenty of cuddles and encouragement along the way.</p><p>Every child is different, so our days have room for their favorite things and their own pace. Have questions? Just ask me.</p><Link className="button button-primary" to="/contact">Ask Geeta a question <ArrowRight size={17} /></Link></div><div className="care-card"><div className="care-card-top"><span className="care-icon"><Baby size={23} /></span><span className="care-card-label">Things we make time for</span></div><h3>Little days, lots to do.</h3><ul className="check-list"><li><Check size={17} />Story time and make-believe</li><li><Check size={17} />Building, drawing, and creating</li><li><Check size={17} />Playing together and making friends</li><li><Check size={17} />Celebrating the little victories</li></ul><div className="care-card-stars" aria-hidden="true">✦ &nbsp; ✧ &nbsp; ✦</div></div></section>
      <section className="hours-section"><div className="hours-heading"><span className="hours-icon"><Clock3 size={19} /></span><div><span className="eyebrow"><span className="eyebrow-dot" />Our week</span><h2>When we're <em>open</em></h2></div></div><div className="hours-card">{hours.map(([day, time]) => <div className="hours-row" key={day}><span>{day}</span><strong className={time === 'Closed' ? 'hours-closed' : ''}>{time}</strong></div>)}</div><p className="hours-note"><CalendarDays size={16} /> We close for some holidays. Ask Geeta about a specific date.</p></section>
      <section className="care-bottom-cta"><Moon size={21} /><p>Want to see Galaxy for yourself?</p><Link className="text-link" to="/contact">Pick a time for a tour <ArrowRight size={16} /></Link></section>
    </div>
  );
}

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [tourDate, setTourDate] = useState('');
  const [tourTime, setTourTime] = useState('');
  const tourTimes = getTourTimes(tourDate);

  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Daycare inquiry from ${form.get('parentName')}`);
    const body = encodeURIComponent([
      `Parent/guardian: ${form.get('parentName')}`,
      `Email: ${form.get('email')}`,
      `Phone: ${form.get('phone') || 'Not provided'}`,
      `Child age range: ${form.get('childAge') || 'Not provided'}`,
      `Preferred tour date: ${form.get('tourDate')}`,
      `Preferred tour time: ${form.get('tourTime')}`,
      '',
      'Message:',
      form.get('message'),
    ].join('\n'));
    window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return (
    <div className="inner-page contact-page">
      <PageIntro eyebrow="Get in touch" title={<>Come say hi<br /><em>to Galaxy.</em></>} text="Got a question or want to come take a look? Tell me a little about your family and we'll find a time to meet." />
      <section className="contact-layout">
        <div className="contact-details"><span className="eyebrow"><span className="eyebrow-dot" />Talk with Geeta</span><h2>Let's start with<br /><em>hello.</em></h2><p>Choosing daycare is a big deal. Ask me anything, or come over for a little visit and see if Galaxy feels right for you.</p>
            <a className="contact-detail" href={`tel:${phoneLink}`}><span className="detail-icon"><Phone size={18} /></span><span><small>Give us a call</small><b>{phoneNumber}</b></span><ArrowRight size={16} /></a>
          <a className="contact-detail" href={`mailto:${emailAddress}`}><span className="detail-icon"><Mail size={18} /></span><span><small>Send an email</small><b className="contact-email-address">{emailAddress}</b></span><ArrowRight size={16} /></a>
          <div className="contact-hours"><span className="detail-icon"><Clock3 size={18} /></span><span><small>Care hours</small><b>Monday–Friday, 8:30 am–5:00 pm</b></span></div>
          <div className="contact-sparkle" aria-hidden="true"><Sparkles size={24} /></div>
        </div>
        <div className="form-card"><div className="form-heading"><span className="form-icon"><Send size={18} /></span><div><h2>Write to Geeta</h2><p>Tell me what you'd like to know.</p></div></div>
          <form onSubmit={handleSubmit}>
            <div className="form-row"><label>Parent or guardian name <span>*</span><input name="parentName" type="text" autoComplete="name" placeholder="Your name" required /></label><label>Email address <span>*</span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label></div>
            <div className="form-row"><label>Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="(555) 123-4567" /></label><label>Child's age range<select name="childAge" defaultValue=""><option value="">Choose an age range</option><option>Under 1 year</option><option>1–2 years</option><option>3–4 years</option><option>5+ years</option></select></label></div>
            <div className="form-row tour-date-row">
              <label>Which date would you like to visit? <span>*</span><input name="tourDate" type="date" min={getLocalDateValue()} value={tourDate} onChange={(event) => { setTourDate(event.target.value); setTourTime(''); }} required /></label>
              <label>What time works for you? <span>*</span><select name="tourTime" value={tourTime} onChange={(event) => setTourTime(event.target.value)} disabled={!tourDate} required><option value="">{tourDate ? 'Choose a time' : 'Pick a day first'}</option>{tourTimes.map((time) => <option key={time} value={time}>{time}</option>)}</select></label>
            </div>
            <p className="tour-time-note">Weekday tours start from 6 pm; weekend tours are available through the day. Pick a time in 15-minute slots and I'll get back to confirm.</p>
            <label>How can we help? <span>*</span><textarea name="message" rows="4" placeholder="Share your questions or anything you'd like us to know…" required /></label>
            <label className="consent-check"><input type="checkbox" required /><span>It's okay for Geeta to contact me about this message. Please don't include private medical details.</span></label>
            <button className="button button-primary form-submit" type="submit">Continue in email <ArrowRight size={17} /></button>
            <p className="form-privacy">This opens a draft in your email app. The website doesn't save your information.</p>
            {submitted && <p className="form-feedback" role="status">Your email app should open with your message ready. If it didn't, email us at <a href={`mailto:${emailAddress}`}>{emailAddress}</a>.</p>}
          </form>
          <div className="form-alternative"><span>Prefer our online form?</span><a href={googleFormUrl} target="_blank" rel="noreferrer">Open the Google Form <ArrowRight size={14} /></a></div>
        </div>
      </section>
      <div className="contact-location"><MapPin size={16} /><span>Galaxy Home Daycare · Little stars welcome</span><Sun size={16} /></div>
    </div>
  );
}

function NotFoundPage() {
  return <div className="not-found"><span className="eyebrow"><span className="eyebrow-dot" />A little off course</span><h1>That star isn't<br /><em>in this galaxy.</em></h1><p>Let's point you back home.</p><Link className="button button-primary" to="/">Back to home <ArrowRight size={17} /></Link></div>;
}

export default function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  const closeLightbox = useCallback(() => setSelectedImage(null), []);

  return (
    <>
      <ScrollToTop />
      <div className="site-shell">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage onOpenImage={setSelectedImage} />} />
            <Route path="/about" element={<AboutPage onOpenImage={setSelectedImage} />} />
            <Route path="/care" element={<CarePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <ImageLightbox image={selectedImage} onClose={closeLightbox} />
      </div>
    </>
  );
}
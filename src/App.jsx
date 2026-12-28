import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  Baby,
  BookOpen,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Coins,
  Expand,
  Footprints,
  Heart,
  Mail,
  MapPin,
  Menu,
  Music2,
  Moon,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Users,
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
const googleReviewsUrl = 'https://www.google.com/maps/search/?api=1&query=Galaxy%20Home%20Daycare%20Buffalo%20Grove%20IL';
const facebookPageUrl = 'https://www.facebook.com/p/Galaxy-Home-daycare-61574794349192/';
const facebookPosts = [
  {
    date: 'December 14, 2026',
    title: 'A home away from home',
    summary: 'A look at why smaller groups can feel cozy: more one-on-one attention, familiar routines, home-cooked meals, and time to learn and play at a little one’s own pace.',
    icon: Heart,
    color: 'blog-peach',
    url: 'https://www.facebook.com/permalink.php?story_fbid=pfbid0jyk3sSgjeLLAPKqbW5mzAQ9HSxuAukkAqm3QeytEj5NYhMLUrXLR7tg9TjfWkBLMl&id=61574794349192',
  },
  {
    date: 'November 25, 2026',
    title: 'Finding joy in the little things',
    summary: 'A Thanksgiving-season note about appreciating the people around us and finding a little happiness in everyday moments.',
    icon: Sparkles,
    color: 'blog-yellow',
    url: 'https://www.facebook.com/permalink.php?story_fbid=pfbid027uVdCGwAfe8gJ3hLyXMnrKFA7rEceJeoKEAXJRjEYwQdAnQCudPNapZzddiZLqTMl&id=61574794349192',
  },
  {
    date: 'November 18, 2026',
    title: 'A strong foundation begins with a caring teacher',
    summary: 'Choosing a home daycare means choosing someone children see every day. This post reflects on patience, consistency, and helping kids feel safe, happy, and loved.',
    icon: Star,
    color: 'blog-lilac',
    url: 'https://www.facebook.com/reel/1120737067609321/',
  },
  {
    date: 'November 16, 2026',
    title: 'Circle time is fun time',
    summary: 'Songs and stories on the rug give children a playful way to practice listening, taking turns, sharing ideas, and being part of the group.',
    icon: BookOpen,
    color: 'blog-sky',
    url: 'https://www.facebook.com/reel/1690970065942504/',
  },
  {
    date: 'November 10, 2026',
    title: 'Toodles Tunnel Fun!',
    summary: 'Crawling through a play tunnel is a giggly way for little learners to practice balance, coordination, confidence, and movement.',
    icon: Footprints,
    color: 'blog-rose',
    url: 'https://www.facebook.com/reel/1185114343868699/',
  },
  {
    date: 'November 5, 2026',
    title: 'Songs while we wait for lunch',
    summary: 'A sweet little moment of the children sitting together and singing while lunch is getting ready.',
    icon: Music2,
    color: 'blog-yellow',
    url: 'https://www.facebook.com/reel/2201642543892084/',
  },
  {
    date: 'November 3, 2026',
    title: 'Play, learn, and grow together',
    summary: 'A glimpse of a day filled with fun activities, playing with friends, and learning along the way.',
    icon: Sparkles,
    color: 'blog-lilac',
    url: 'https://www.facebook.com/reel/1110850435071874/',
  },
  {
    date: 'October 30, 2026',
    title: 'Learning by playing together',
    summary: 'A note about how playing with other children turns learning into something active, hands-on, and full of discovery.',
    icon: Users,
    color: 'blog-sky',
    url: 'https://www.facebook.com/reel/3240874556113676/',
  },
  {
    date: 'October 28, 2026',
    title: 'A little one explores money',
    summary: 'A peek at a two-year-old learning about money—a small everyday subject turned into a chance to be curious.',
    icon: Coins,
    color: 'blog-peach',
    url: 'https://www.facebook.com/reel/1428377702785237/',
  },
];
const googleReviews = [
  { name: 'Meera', text: 'Galaxy Home Daycare is an absolute blessing!' },
  { name: 'Shelly Bhardwaj', text: 'I cannot recommend Galaxy Home Daycare highly enough.' },
  { name: 'Annie Modi', text: 'Ms. Geeta has been the best teacher for my son!' },
  { name: 'Dipika Patel', text: 'This is best place for child growth. Geeta is very caring.' },
  { name: 'Sirin Para', text: 'We’re so grateful for the warm, loving, and creative environment they provide.' },
  { name: 'Rasika Dhabale', text: 'We enrolled our daughter at 11 months, and it’s been a great experience.' },
  { name: 'Rami Aechoor', text: 'Geeta is incredibly loving and treats every child like family.' },
];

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
          <NavLink to="/blog" onClick={closeMenu}>Blog</NavLink>
          <NavLink className="nav-cta" to="/contact" onClick={closeMenu}>Contact Us <ArrowRight size={15} /></NavLink>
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
        <p>Galaxy Home Daycare · Buffalo Grove, Illinois</p>
        <div className="footer-links">
          <a href={`tel:${phoneLink}`}><Phone size={15} /> {phoneNumber}</a>
          <a href={`mailto:${emailAddress}`}><Mail size={15} /> {emailAddress}</a>
        </div>
      </div>
      <div className="footer-bottom"><span>Child care, learning, and play.</span><span>© {new Date().getFullYear()} Galaxy Home Daycare</span></div>
    </footer>
  );
}

function PageIntro({ eyebrow, title, text }) {
  return (
    <section className="page-intro">
      <div className="intro-celestials" aria-hidden="true">
        <span className="intro-planet intro-planet-large">
          <span className="planet-ring planet-ring-back" />
          <span className="planet-globe"><i /></span>
          <span className="planet-ring planet-ring-front" />
        </span>
        <span className="intro-planet intro-planet-small">
          <span className="planet-ring planet-ring-back" />
          <span className="planet-globe"><i /></span>
          <span className="planet-ring planet-ring-front" />
        </span>
        <span className="intro-sun">✹</span>
        <span className="intro-star intro-star-one">✦</span>
        <span className="intro-star intro-star-two">✧</span>
      </div>
      <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
      <h1>{title}</h1>
      {text && <p>{text}</p>}
    </section>
  );
}

function PageSpaceDecor() {
  return (
    <div className="page-space-decor" aria-hidden="true">
      <span className="space-twinkle space-twinkle-one">✦</span>
      <span className="space-twinkle space-twinkle-two">✧</span>
      <span className="space-twinkle space-twinkle-three">✦</span>
      <span className="space-twinkle space-twinkle-four">✧</span>
      <span className="space-twinkle space-twinkle-five">✦</span>
      <span className="space-twinkle space-twinkle-six">✧</span>
      <span className="space-planet space-planet-one"><i /></span>
      <span className="space-planet space-planet-two"><i /></span>
      <span className="space-sun"><i /></span>
    </div>
  );
}

function HomePage({ onOpenImage }) {
  const [activeReview, setActiveReview] = useState(0);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setActiveReview((index) => (index + 1) % googleReviews.length);
    }, 6500);

    return () => window.clearTimeout(timeoutId);
  }, [activeReview]);

  const showPreviousReview = () => {
    setActiveReview((index) => (index - 1 + googleReviews.length) % googleReviews.length);
  };
  const showNextReview = () => {
    setActiveReview((index) => (index + 1) % googleReviews.length);
  };

  return (
    <>
      <section className="hero" style={{ '--hero-image': `url(${galaxyImage})` }}>
        <div className="hero-stars" aria-hidden="true" />
        <div className="hero-celestial hero-planet" aria-hidden="true">
          <span className="hero-planet-ring hero-planet-ring-back" />
          <span className="hero-planet-globe"><i /></span>
          <span className="hero-planet-ring hero-planet-ring-front" />
        </div>
        <span className="hero-doodle hero-doodle-one" aria-hidden="true">✦</span>
        <span className="hero-doodle hero-doodle-two" aria-hidden="true">✧</span>
        <span className="hero-doodle hero-doodle-three" aria-hidden="true">✦</span>
        <div className="hero-content">
          <span className="eyebrow"><span className="eyebrow-dot" />Home daycare in Buffalo Grove</span>
          <h1>Care, learning,<br /><em>and room to grow.</em></h1>
          <p>A welcoming home-based setting for children to learn, play, and grow in small groups.</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/contact">Contact Us <ArrowRight size={17} /></Link>
            <Link className="button button-quiet" to="/about">About Galaxy</Link>
          </div>
          <div className="hero-note"><span className="note-stars"><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /></span> Small groups · Play-based learning · Home-cooked meals</div>
        </div>
        <div className="hero-photo-wrap">
          <div className="hero-photo-orbit" aria-hidden="true"><span /><span /><span /></div>
          <PhotoButton className="hero-photo" src={heroImage} alt="Children enjoying a celebration together at Galaxy Home Daycare" onOpen={onOpenImage} loading="eager" />
          <div className="photo-caption"><span className="caption-icon"><Heart size={16} fill="currentColor" /></span><span><b>Galaxy Home Daycare</b><small>Learning through play</small></span></div>
          <span className="floating-star star-one" aria-hidden="true">✦</span>
          <span className="floating-star star-two" aria-hidden="true">✧</span>
        </div>
        <button className="scroll-cue" type="button" onClick={() => document.getElementById('welcome')?.scrollIntoView({ behavior: 'smooth' })}><span>Scroll to explore</span><ArrowDown size={15} /></button>
      </section>

      <section className="welcome section-pad" id="welcome">
        <div className="welcome-copy">
          <span className="eyebrow"><span className="eyebrow-dot" />Welcome to Galaxy</span>
          <h2>A place to learn, <em>play, and grow.</em></h2>
          <p>Galaxy Home Daycare provides a small-group setting where children can explore, build friendships, and develop at their own pace.</p>
          <Link className="text-link" to="/about">About Galaxy Home Daycare <ArrowRight size={16} /></Link>
        </div>
        <div className="welcome-stats">
          <div className="stat-card stat-card-lilac"><span className="stat-icon"><Heart size={19} /></span><strong>Individual attention</strong><p>Small groups help children receive attentive care throughout the day.</p></div>
          <div className="stat-card stat-card-peach"><span className="stat-icon"><Sparkles size={19} /></span><strong>Learning through play</strong><p>Stories, art, building, and play support children’s early development.</p></div>
          <div className="welcome-sticker"><span>learn &amp; grow</span><Star size={20} fill="currentColor" /></div>
        </div>
      </section>

      <section className="peek-section">
        <div className="peek-copy"><span className="eyebrow eyebrow-light"><span className="eyebrow-dot" />Daily activities</span><h2>Learning and play<br /><em>throughout the day.</em></h2><p>Children take part in stories, art, music, movement, and activities that encourage curiosity and social development.</p><Link className="button button-light" to="/care">Care &amp; hours <ArrowRight size={17} /></Link></div>
        <div className="peek-gallery" aria-label="Moments from Galaxy Home Daycare">{gallery.slice(0, 4).map((image, index) => <PhotoButton key={image} className={`peek-image peek-image-${index + 1}`} src={image} alt={`A happy moment at Galaxy Home Daycare ${index + 1}`} onOpen={onOpenImage} />)}</div>
      </section>

      <section className="reviews-section" aria-labelledby="reviews-title">
        <div className="reviews-heading">
          <span className="eyebrow"><span className="eyebrow-dot" />Parent reviews</span>
          <h2 id="reviews-title">What families <em>are saying.</em></h2>
          <p>Selected five-star reviews from Google.</p>
        </div>
        <div className="reviews-carousel" aria-roledescription="carousel" aria-label="Five-star Google reviews">
          <button className="review-arrow" type="button" onClick={showPreviousReview} aria-label="Previous review"><ChevronLeft size={22} /></button>
          <article className="review-card" key={activeReview} aria-live="polite" aria-atomic="true">
            <div className="review-card-stars" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, index) => <Star key={index} size={18} fill="currentColor" />)}</div>
            <span className="review-quote-mark" aria-hidden="true">“</span>
            <blockquote>{googleReviews[activeReview].text}</blockquote>
            <div className="review-author"><span className="review-avatar" aria-hidden="true">{googleReviews[activeReview].name.charAt(0)}</span><span><b>{googleReviews[activeReview].name}</b><small>Google review · 5 stars</small></span></div>
          </article>
          <button className="review-arrow" type="button" onClick={showNextReview} aria-label="Next review"><ChevronRight size={22} /></button>
        </div>
        <div className="review-pagination" aria-label="Choose a review">{googleReviews.map((review, index) => <button key={review.name} type="button" className={`review-dot${index === activeReview ? ' is-active' : ''}`} onClick={() => setActiveReview(index)} aria-label={`Show ${review.name}'s review`} aria-current={index === activeReview ? 'true' : undefined} />)}</div>
        <a className="google-reviews-link" href={googleReviewsUrl} target="_blank" rel="noreferrer">Read reviews on Google <ArrowRight size={15} /></a>
      </section>

      <section className="home-contact section-pad">
        <div className="contact-prompt-icon"><Mail size={22} /></div>
        <span className="eyebrow"><span className="eyebrow-dot" />Contact Galaxy Home Daycare</span>
        <h2>Request information<br /><em>or schedule a visit.</em></h2>
        <p>Contact Galaxy Home Daycare with questions or to arrange a visit.</p>
        <Link className="button button-primary" to="/contact">Contact Us <ArrowRight size={17} /></Link>
      </section>
    </>
  );
}

function AboutPage({ onOpenImage }) {
  return (
    <div className="inner-page">
      <PageSpaceDecor />
      <PageIntro eyebrow="Our story" title={<>A home for care,<br /><em>learning, and play.</em></>} text="Galaxy Home Daycare is a home-based child care program in Buffalo Grove, Illinois." />
      <section className="about-story content-grid">
        <div className="about-photo-frame"><PhotoButton className="about-portrait" src={geetaImage} alt="Geeta Bhatia, caregiver at Galaxy Home Daycare" onOpen={onOpenImage} /></div>
        <div className="about-copy"><h2>About Us</h2><p>Geeta Bhatia has worked in child care since 2015. Her experience includes creating a safe, welcoming environment and supporting children's creativity, confidence, and development.</p><p>Galaxy Home Daycare offers children a familiar home setting for daily activities, learning, and play.</p><Link className="text-link" to="/contact">Request information or a visit <ArrowRight size={16} /></Link></div>
      </section>
      <section className="values-section"><div className="section-heading"><span className="eyebrow"><span className="eyebrow-dot" />Our approach</span><h2>Care, learning, <em>and play.</em></h2></div><div className="values-grid"><article className="value-card"><span className="value-icon"><ShieldCheck size={21} /></span><h3>A safe environment</h3><p>A consistent home setting where children can feel comfortable throughout the day.</p></article><article className="value-card"><span className="value-icon"><Sparkles size={21} /></span><h3>Curiosity and learning</h3><p>Age-appropriate activities encourage children to explore, ask questions, and try new things.</p></article><article className="value-card"><span className="value-icon"><Heart size={21} /></span><h3>Individual development</h3><p>Care that supports each child's interests, confidence, and developmental needs.</p></article></div></section>
      <section className="quote-band"><span className="quote-mark">“</span><p>Every child deserves a safe, supportive place to learn and grow.</p><span className="quote-credit">Galaxy Home Daycare</span></section>
    </div>
  );
}

function BlogPage() {
  return (
    <div className="inner-page blog-page">
      <PageSpaceDecor />
      <PageIntro
        eyebrow="News & updates"
        title={<>News from<br /><em>Galaxy Home Daycare.</em></>}
        text="Updates about activities, learning, and daily life at Galaxy Home Daycare. Posts are summarized from our Facebook page."
      />
      <section className="blog-listing" aria-label="Facebook posts from Galaxy Home Daycare">
        <div className="blog-listing-heading">
          <span className="eyebrow"><span className="eyebrow-dot" />From our Facebook page</span>
          <p>Recent activities and announcements.</p>
        </div>
        <div className="blog-grid">
          {facebookPosts.map(({ date, title, summary, icon: Icon, color, url }) => (
            <article className={`blog-card ${color}`} key={title}>
              <div className="blog-card-art" aria-hidden="true"><span className="blog-card-spark">✦</span><span className="blog-card-icon"><Icon size={30} strokeWidth={1.8} /></span><span className="blog-card-orbit" /></div>
              <div className="blog-card-body">
                <div className="blog-card-meta"><span>Facebook update</span><time>{date}</time></div>
                <h2>{title}</h2>
                <p>{summary}</p>
                <a className="blog-read-link" href={url} target="_blank" rel="noreferrer">View Facebook post <ArrowRight size={15} /></a>
              </div>
            </article>
          ))}
        </div>
        <a className="blog-follow-link" href={facebookPageUrl} target="_blank" rel="noreferrer">More updates on Facebook <ArrowRight size={16} /></a>
      </section>
    </div>
  );
}

function CarePage() {
  const hours = [['Monday', '8:30 am – 5:00 pm'], ['Tuesday', '8:30 am – 5:00 pm'], ['Wednesday', '8:30 am – 5:00 pm'], ['Thursday', '8:30 am – 5:00 pm'], ['Friday', '8:30 am – 5:00 pm'], ['Saturday', 'Closed'], ['Sunday', 'Closed']];
  return (
    <div className="inner-page">
      <PageSpaceDecor />
      <PageIntro eyebrow="Care & hours" title={<>Child care, learning,<br /><em>and play.</em></>} text="A home-based child care program with small groups and daily activities for learning and development." />
      <section className="care-intro content-grid"><div className="care-intro-copy"><span className="eyebrow"><span className="eyebrow-dot" />Daily activities</span><h2>Activities for<br /><em>growing minds.</em></h2><p>Daily activities include stories, art, music, building, outdoor play, and opportunities to play with other children.</p><p>Activities support children's cognitive, physical, and social development. For information about the program or to schedule a visit, contact Galaxy Home Daycare.</p><Link className="button button-primary" to="/contact">Request information or a visit <ArrowRight size={17} /></Link></div><div className="care-card"><div className="care-card-top"><span className="care-icon"><Baby size={23} /></span><span className="care-card-label">Daily activities</span></div><h3>Learning through play.</h3><ul className="check-list"><li><Check size={17} />Stories and music</li><li><Check size={17} />Building, drawing, and art</li><li><Check size={17} />Movement and outdoor play</li><li><Check size={17} />Social play and group activities</li></ul><div className="care-card-stars" aria-hidden="true">✦ &nbsp; ✧ &nbsp; ✦</div></div></section>
      <section className="hours-section"><div className="hours-heading"><span className="hours-icon"><Clock3 size={19} /></span><div><span className="eyebrow"><span className="eyebrow-dot" />Weekly schedule</span><h2>Hours of <em>operation</em></h2></div></div><div className="hours-card">{hours.map(([day, time]) => <div className="hours-row" key={day}><span>{day}</span><strong className={time === 'Closed' ? 'hours-closed' : ''}>{time}</strong></div>)}</div><p className="hours-note"><CalendarDays size={16} /> Holiday closures may apply. Contact Galaxy Home Daycare to confirm a specific date.</p></section>
      <section className="care-bottom-cta"><Moon size={21} /><p>Schedule a visit to Galaxy Home Daycare.</p><Link className="text-link" to="/contact">Request a visit <ArrowRight size={16} /></Link></section>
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
      <PageSpaceDecor />
      <PageIntro eyebrow="Contact Us" title={<>Contact Galaxy<br /><em>Home Daycare.</em></>} text="For program information or to request a visit, contact Galaxy Home Daycare using the form below." />
      <section className="contact-layout">
        <div className="contact-details"><span className="eyebrow"><span className="eyebrow-dot" />Galaxy Home Daycare</span><h2>Information<br /><em>or a visit.</em></h2><p>Contact Galaxy Home Daycare with questions about the program or to request a tour.</p>
            <a className="contact-detail" href={`tel:${phoneLink}`}><span className="detail-icon"><Phone size={18} /></span><span><small>Give us a call</small><b>{phoneNumber}</b></span><ArrowRight size={16} /></a>
          <a className="contact-detail" href={`mailto:${emailAddress}`}><span className="detail-icon"><Mail size={18} /></span><span><small>Send an email</small><b className="contact-email-address">{emailAddress}</b></span><ArrowRight size={16} /></a>
          <div className="contact-hours"><span className="detail-icon"><Clock3 size={18} /></span><span><small>Care hours</small><b>Monday–Friday, 8:30 am–5:00 pm</b></span></div>
          <div className="contact-sparkle" aria-hidden="true"><Sparkles size={24} /></div>
        </div>
        <div className="form-card"><div className="form-heading"><span className="form-icon"><Send size={18} /></span><div><h2>Request information or a visit</h2><p>Choose a tour time or send a question to Galaxy Home Daycare.</p></div></div>
          <form onSubmit={handleSubmit}>
            <div className="form-row"><label>Parent or guardian name <span>*</span><input name="parentName" type="text" autoComplete="name" placeholder="Your name" required /></label><label>Email address <span>*</span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label></div>
            <div className="form-row"><label>Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="(555) 123-4567" /></label><label>Child's age range<select name="childAge" defaultValue=""><option value="">Choose an age range</option><option>Under 1 year</option><option>1–2 years</option><option>3–4 years</option><option>5+ years</option></select></label></div>
            <div className="form-row tour-date-row">
              <label>Which date would you like to visit? <span>*</span><input name="tourDate" type="date" min={getLocalDateValue()} value={tourDate} onChange={(event) => { setTourDate(event.target.value); setTourTime(''); }} required /></label>
              <label>What time works for you? <span>*</span><select name="tourTime" value={tourTime} onChange={(event) => setTourTime(event.target.value)} disabled={!tourDate} required><option value="">{tourDate ? 'Choose a time' : 'Pick a day first'}</option>{tourTimes.map((time) => <option key={time} value={time}>{time}</option>)}</select></label>
            </div>
            <p className="tour-time-note">Weekday tours are available after 6 pm; weekend tours are available during the day. Select a 15-minute time slot. Galaxy Home Daycare will confirm your request.</p>
            <label>How can we help? <span>*</span><textarea name="message" rows="4" placeholder="Share your questions or anything you'd like us to know…" required /></label>
            <label className="consent-check"><input type="checkbox" required /><span>Galaxy Home Daycare may contact me about this request. Please do not include private medical details.</span></label>
            <button className="button button-primary form-submit" type="submit">Send my request <ArrowRight size={17} /></button>
            <p className="form-privacy">This opens a draft in your email app. The website doesn't save your information.</p>
            {submitted && <p className="form-feedback" role="status">Your email app should open with your message ready. If it didn't, email us at <a href={`mailto:${emailAddress}`}>{emailAddress}</a>.</p>}
          </form>
          <div className="form-alternative"><span>Prefer our online form?</span><a href={googleFormUrl} target="_blank" rel="noreferrer">Open the Google Form <ArrowRight size={14} /></a></div>
        </div>
      </section>
      <div className="contact-location"><MapPin size={16} /><span>Galaxy Home Daycare · Buffalo Grove, Illinois</span><Sun size={16} /></div>
    </div>
  );
}

function NotFoundPage() {
  return <div className="not-found"><span className="eyebrow"><span className="eyebrow-dot" />Page not found</span><h1>This page is<br /><em>unavailable.</em></h1><p>The page may have moved or the address may be incorrect.</p><Link className="button button-primary" to="/">Return to Home <ArrowRight size={17} /></Link></div>;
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
            <Route path="/blog" element={<BlogPage />} />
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
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Clock3, Instagram, MapPin, Phone, Sparkles } from 'lucide-react';
import SiteHeader from './components/SiteHeader.jsx';
import TrainingSchedule, { Status } from './components/TrainingSchedule.jsx';
import InquiryDialog from './components/InquiryDialog.jsx';
import ProjectDialog from './components/ProjectDialog.jsx';
import HeroCollage from './components/HeroCollage.jsx';
import ActivityTrack from './components/ActivityTrack.jsx';
import Photo from './components/Photo.jsx';
import { gym } from './config/gym.js';
import { facilities } from './data/facilities.js';
import { schedule } from './data/schedule.js';
import { offers } from './data/offers.js';
import { gallery } from './data/gallery.js';
import { approach } from './data/approach.js';
import { highlights } from './data/highlights.js';
import { heroFrames, introPhotos } from './assets/decor.js';
import { getGymStatus, weeklyHours } from './utils/openingHours.js';
import { getActiveOffers } from './utils/offers.js';
import { getInquiry, getWhatsAppUrl } from './utils/whatsapp.js';
import { filterProjects, getProjectInquiry, projectMeta, projectTypes } from './utils/projects.js';

// Words that cycle in the hero ("Come to jump.", "Come to climb." ...).
const heroWords = ['jump', 'climb', 'play', 'party'];

function money(value, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency', currency, maximumFractionDigits: Number.isInteger(value) ? 0 : 2,
  }).format(value);
}

const pad = (number) => String(number).padStart(2, '0');

function SectionLabel({ number, children }) {
  return <p className="section-label"><span>{pad(number)}</span>{children}</p>;
}

// A wavy edge drawn in the colour of the next section, so sections flow into each other.
function Wave({ className = '' }) {
  return (
    <svg className={'wave ' + className} viewBox="0 0 1440 64" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 32 C 180 64 360 64 540 36 S 900 0 1080 24 S 1320 60 1440 36 V64 H0 Z" />
    </svg>
  );
}

// Offer card styles this design supports (`variant` in src/data/offers.js → CSS class).
// The Customization Studio reads these names to offer the same choices in its editor.
const OFFER_VARIANTS = { orange: 'ticket-orange', blue: 'ticket-blue', purple: 'ticket-purple' };

// A party package shown as a ticket, using the master's offer fields.
function PackageTicket({ offer, onBook, index }) {
  return (
    <article className={'ticket ' + (OFFER_VARIANTS[offer.variant] ?? OFFER_VARIANTS.orange) + ' reveal-pop'} style={{ '--d': index }}>
      <div className="ticket-photo"><Photo image={offer} /></div>
      <div className="ticket-body">
        {offer.label && <p className="ticket-label">{offer.label}</p>}
        <h3>{offer.title}</h3>
        <p>{offer.description}</p>
      </div>
      <div className="ticket-stub">
        {(offer.price != null || offer.originalPrice != null) ? (
          <p className="ticket-price">
            {offer.originalPrice != null && offer.price != null && <del>{money(offer.originalPrice, offer.currency)}</del>}
            <strong>{money(offer.price ?? offer.originalPrice, offer.currency)}</strong>
          </p>
        ) : <p className="ticket-price"><strong>Custom quote</strong></p>}
        <button type="button" className="button button-navy" onClick={() => onBook(offer)} aria-label={'Book the ' + offer.title + ' package'}>
          Book this <ArrowUpRight size={15} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

// Cycles the hero word every couple of seconds. Static when motion is reduced.
function RotatingWord({ words }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % words.length), 2200);
    return () => window.clearInterval(timer);
  }, [words.length]);
  return <span className="rotator" key={index}>{words[index]}</span>;
}

// Reveals elements once as they scroll into view. Everything is shown at once when
// motion is reduced or IntersectionObserver is unavailable.
function useReveal() {
  useEffect(() => {
    const selector = '.reveal, .reveal-pop, .reveal-clip, .stagger';
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const show = (element) => element.classList.add('is-visible');
    if (reduce || !('IntersectionObserver' in window)) {
      document.querySelectorAll(selector).forEach(show);
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        show(entry.target);
        observer.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
    const watch = () => document.querySelectorAll(selector).forEach((element) => {
      if (!element.classList.contains('is-visible')) observer.observe(element);
    });
    watch();
    // Elements added later (for example after changing a filter) are picked up too.
    const mutations = new MutationObserver(watch);
    mutations.observe(document.getElementById('main'), { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, []);
}

export default function App() {
  const [now, setNow] = useState(() => new Date());
  const [inquiry, setInquiry] = useState(null);
  const [attractionType, setAttractionType] = useState('');
  const [openAttraction, setOpenAttraction] = useState(null);
  const [openMoment, setOpenMoment] = useState(null);

  const heroJoin = useRef(null);
  const [showMobileJoin, setShowMobileJoin] = useState(false);
  useReveal();

  useEffect(() => {
    if (!('IntersectionObserver' in window) || !heroJoin.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      setShowMobileJoin(!entry.isIntersecting);
    });
    observer.observe(heroJoin.current);
    return () => observer.disconnect();
  }, []);

  // Refresh the clock each second so the open/closed status stays current.
  useEffect(() => {
    let timer;
    function tick() {
      const current = new Date();
      setNow(current);
      timer = window.setTimeout(tick, 1000 - current.getMilliseconds());
    }
    tick();
    return () => window.clearTimeout(timer);
  }, []);

  const status = getGymStatus(schedule, gym.timezone, now);
  const packages = gym.sections.offers ? getActiveOffers(offers, gym.timezone, now) : [];
  // Gallery entries with a title are attractions; photo-only entries are moments.
  const attractions = gym.sections.gallery ? gallery.filter((entry) => entry.title) : [];
  const moments = gym.sections.gallery ? gallery.filter((entry) => !entry.title) : [];
  const types = projectTypes(attractions);
  const visibleAttractions = filterProjects(attractions, attractionType);
  const showActivities = gym.sections.facilities && facilities.length > 0;
  const showPlan = gym.sections.approach !== false && approach?.steps?.length > 0;
  const showParties = packages.length > 0 || showPlan;
  const showHighlights = gym.sections.highlights !== false && highlights?.items?.length > 0;

  const links = [
    { id: 'activities', label: gym.sectionTitles?.facilities ?? 'Activities', visible: showActivities },
    { id: 'attractions', label: 'Attractions', visible: attractions.length > 0 },
    { id: 'parties', label: 'Parties', visible: showParties },
    { id: 'schedule', label: 'Sessions', visible: gym.sections.schedule },
    { id: 'moments', label: 'Gallery', visible: moments.length > 0 },
    { id: 'contact', label: 'Visit', visible: true },
  ].filter(({ visible }) => visible);

  // Live businesses open WhatsApp directly; demos (and missing numbers) show a copyable preview.
  function showInquiry(draft, title) {
    if (draft.url) {
      window.open(draft.url, '_blank', 'noopener,noreferrer');
      return;
    }
    setInquiry({ ...draft, title });
  }

  const book = () => showInquiry(getInquiry(gym), 'Book a visit');
  const bookPackage = (offer) => showInquiry(getInquiry(gym, offer), 'Book: ' + offer.title);
  function askAboutAttraction(attraction) {
    setOpenAttraction(null);
    showInquiry(
      getProjectInquiry(gym, attraction, { reference: 'Attraction', closing: 'I’d love to try this one.' }),
      'Visit for ' + attraction.title,
    );
  }

  const whatsappUrl = getWhatsAppUrl(gym);
  const contacts = [
    { label: 'WhatsApp', url: whatsappUrl },
    { label: 'Call ' + gym.contacts.phone, url: gym.contacts.phone && 'tel:' + gym.contacts.phone, icon: Phone },
    { label: 'Instagram', url: gym.contacts.instagram, icon: Instagram },
  ].filter(({ url }) => url);
  const sloganLines = gym.slogan.split('\n');
  const toneOf = (type) => 'tone-' + (types.indexOf(type) % 3);
  let sectionNumber = 0;

  return (
    <>
      <div className="intro-curtain" aria-hidden="true"><span /><span /><span /></div>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader gym={gym} links={links} onJoin={book} />
      <main id="main">
        <section id="home" className="hero" aria-labelledby="hero-title">
          <div className="hero-glow" aria-hidden="true" />
          <div className="shell hero-grid">
            <div className="hero-copy">
              <p className="hero-eyebrow"><Sparkles size={15} aria-hidden="true" /> Indoor adventure center · {gym.location}</p>
              <h1 id="hero-title">
                {sloganLines.map((line, index) => (
                  <span key={line} className="hero-line" style={{ '--line': index }}><span>{line}</span></span>
                ))}
              </h1>
              <p className="hero-rotating" aria-hidden="true">Come to <RotatingWord words={heroWords} /></p>
              <p className="hero-description">{gym.description}</p>
              <div className="hero-actions">
                <button ref={heroJoin} type="button" className="button button-orange" onClick={book}>Book a visit <ArrowRight size={17} aria-hidden="true" /></button>
                {showParties && <a className="button button-ghost" href="#parties">Plan a party</a>}
              </div>
              <p className="hero-status"><Status status={status} />{status.session && <span>Now: {status.session.name}</span>}</p>
            </div>
            <HeroCollage hero={gym.hero} frames={heroFrames} badgeHref={showParties ? '#parties' : '#contact'} badgeText="Birthday parties" />
          </div>
          <Wave className="wave-canvas" />
        </section>

        <section id="about" className="section intro" aria-labelledby="intro-title">
          <div className="shell">
            <SectionLabel number={++sectionNumber}>The vibe</SectionLabel>
            <h2 id="intro-title" className="intro-statement reveal">
              <span className="word-blue">Bounce</span> <span className="pill"><Photo image={introPhotos.bounce} /></span>,{' '}
              <span className="word-purple">climb</span> <span className="pill"><Photo image={introPhotos.climb} /></span>{' '}
              and <span className="word-orange">play</span> <span className="pill"><Photo image={introPhotos.play} /></span>{' '}
              all under one roof.
            </h2>
            <div className="intro-grid reveal">
              <p className="intro-copy">{gym.introduction}</p>
              {gym.sections.schedule && <a className="text-link" href="#schedule">See today’s sessions <ArrowRight size={16} aria-hidden="true" /></a>}
            </div>
          </div>
          {showActivities && (
            <div className="tapes" aria-hidden="true">
              <div className="tape tape-orange"><div className="tape-track">
                {[0, 1].map((copy) => <span key={copy}>{facilities.map((activity) => <span key={activity.id}>{activity.title}<i>✦</i></span>)}</span>)}
              </div></div>
              <div className="tape tape-blue"><div className="tape-track">
                {[0, 1].map((copy) => <span key={copy}>{['Jump', 'Climb', 'Play', 'Party', 'Repeat'].map((word) => <span key={word}>{word}<i>●</i></span>)}</span>)}
              </div></div>
            </div>
          )}
        </section>

        {showActivities && (
          <section id="activities" className="activities" aria-labelledby="activities-title">
            <ActivityTrack activities={facilities} header={(
              <div>
                <SectionLabel number={++sectionNumber}>{gym.sectionTitles?.facilities ?? 'Activities'}</SectionLabel>
                <h2 id="activities-title">Pick your <span>adventure</span></h2>
              </div>
            )} />
          </section>
        )}

        {attractions.length > 0 && (
          <section id="attractions" className="section attractions" aria-labelledby="attractions-title">
            <Wave className="wave-top wave-navy" />
            <div className="shell">
              <div className="attractions-head reveal">
                <div>
                  <SectionLabel number={++sectionNumber}>Don’t miss</SectionLabel>
                  <h2 id="attractions-title">{gym.sectionTitles?.gallery ?? 'Featured attractions'}</h2>
                </div>
                {types.length > 1 && (
                  <div className="chip-filter" role="group" aria-label="Filter attractions by zone">
                    {['', ...types].map((type) => (
                      <button key={type || 'all'} type="button" className={type ? toneOf(type) : 'tone-all'}
                        aria-pressed={attractionType === type} onClick={() => setAttractionType(type)}>
                        {type || 'All zones'}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <ul className="attraction-grid stagger">
                {visibleAttractions.map((attraction, index) => (
                  <li key={attraction.id} className={'attraction ' + toneOf(attraction.type)} style={{ '--d': index }}>
                    <button type="button" className="attraction-button" aria-haspopup="dialog" onClick={() => setOpenAttraction(index)}>
                      <span className="attraction-photo"><Photo image={attraction} /></span>
                      <span className="attraction-tag">{attraction.type}</span>
                      <span className="attraction-caption">
                        <span className="attraction-title">{attraction.title}</span>
                        <span className="attraction-meta">{projectMeta(attraction)}</span>
                        <span className="attraction-more">Take a look <ArrowUpRight size={15} aria-hidden="true" /></span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              <p className="sr-only" aria-live="polite">{visibleAttractions.length} attractions shown</p>
            </div>
          </section>
        )}

        {showParties && (
          <section id="parties" className="section parties" aria-labelledby="parties-title">
            <Wave className="wave-top wave-purple" />
            <span className="confetti" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
            <div className="shell">
              <div className="parties-head reveal">
                <SectionLabel number={++sectionNumber}>Birthdays &amp; groups</SectionLabel>
                <h2 id="parties-title">Birthdays that <em>bounce</em>.</h2>
                <p>Private party rooms, a dedicated host and the whole venue as your playground. Pick a package below; the details are confirmed together before anything is booked.</p>
              </div>
              {packages.length > 0 && (
                <div className="tickets">
                  {packages.map((offer, index) => <PackageTicket key={offer.id} offer={offer} index={index} onBook={bookPackage} />)}
                </div>
              )}
              {showPlan && (
                <div className="plan">
                  <div className="plan-head reveal">
                    <p className="plan-title">{approach.title}</p>
                    <h3>{approach.statement}</h3>
                  </div>
                  {approach.file && <div className="plan-photo reveal-clip"><Photo image={approach} /></div>}
                  <ol className="plan-steps">
                    {approach.steps.map((step, index) => (
                      <li key={step.id} className="reveal-pop" style={{ '--d': index }}>
                        <span className="plan-number" aria-hidden="true">{index + 1}</span>
                        <h4>{step.title}</h4>
                        <p>{step.description}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
            <Wave className="wave-navy" />
          </section>
        )}

        {gym.sections.schedule && (
          <TrainingSchedule schedule={schedule} status={status} timezone={gym.timezone}
            label={<SectionLabel number={++sectionNumber}>Plan your visit</SectionLabel>} />
        )}

        {moments.length > 0 && (
          <section id="moments" className="section moments" aria-labelledby="moments-title">
            <Wave className="wave-top wave-navy" />
            <div className="shell">
              <div className="moments-head reveal">
                <SectionLabel number={++sectionNumber}>Gallery</SectionLabel>
                <h2 id="moments-title">Moments from <span>the floor</span></h2>
              </div>
              <ul className="moment-wall stagger">
                {moments.map((moment, index) => (
                  <li key={moment.id} className={'moment moment-' + (index % 6)} style={{ '--d': index }}>
                    <button type="button" className="moment-button" aria-haspopup="dialog" aria-label={'Open photo: ' + moment.alt} onClick={() => setOpenMoment(index)}>
                      <Photo image={moment} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {showHighlights && (
          <section id="why" className="section why" aria-labelledby="why-title">
            <Wave className="wave-top wave-canvas" />
            {highlights.file && <div className="why-media"><Photo image={highlights} /></div>}
            <div className="shell">
              <div className="why-head reveal">
                <SectionLabel number={++sectionNumber}>Good to know</SectionLabel>
                <h2 id="why-title">{highlights.title}</h2>
              </div>
              <ol className="why-panels">
                {highlights.items.map((item, index) => (
                  <li key={item.id} className={'why-panel why-' + (index % 4) + ' reveal-pop'} style={{ '--d': index }}>
                    <span className="why-number" aria-hidden="true">{pad(index + 1)}</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        <section id="contact" className="section contact" aria-labelledby="contact-title">
          <div className="shell contact-grid">
            <div className="contact-cta reveal">
              <SectionLabel number={++sectionNumber}>Visit us</SectionLabel>
              <h2 id="contact-title">Ready, set, <span>jump.</span></h2>
              <p>Send us your date, time and group size. We will confirm availability and everything you need for the visit.</p>
              <div className="contact-actions">
                <button className="button button-orange" type="button" onClick={book}>Book a visit <ArrowRight size={17} aria-hidden="true" /></button>
                {showParties && <a className="button button-light" href="#parties">Plan a party</a>}
              </div>
            </div>
            <div className="contact-visit reveal-pop">
              <h3>Find us</h3>
              <p className="contact-line"><MapPin size={17} aria-hidden="true" /> {gym.address}</p>
              <p className="contact-note">Grip socks are required on the courts and available at the front desk.</p>
              <dl className="contact-hours" aria-label="Opening hours">
                {weeklyHours(schedule).map((group, index) => (
                  <div key={group.id}>
                    <dt>{index === 0 && <Clock3 size={15} aria-hidden="true" />}{group.label}</dt><dd>{group.text}</dd>
                  </div>
                ))}
              </dl>
              {contacts.length > 0 && <div className="contact-links">{contacts.map(({ label, url, icon: Icon }) => (
                <a key={label} href={url}>{Icon && <Icon size={16} aria-hidden="true" />}{label}</a>
              ))}</div>}
              {gym.contacts.directions && (
                <a className="text-link" href={gym.contacts.directions} target="_blank" rel="noopener noreferrer">
                  Get directions <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell">
          <p className="footer-brand" aria-hidden="true">
            {[...gym.name].map((letter, index) => <span key={index} style={{ '--i': index }}>{letter}</span>)}
          </p>
          <div className="footer-top">
            <a className="wordmark" href="#home" aria-label={gym.name + ' home'}>{gym.logo ? <img src={gym.logo} alt={gym.name} /> : <>{gym.name}<span className="wordmark-dots" aria-hidden="true"><i /><i /><i /></span></>}</a>
            <nav aria-label="Footer navigation">{links.map(({ id, label }) => <a key={id} href={'#' + id}>{label}</a>)}</nav>
          </div>
          {contacts.length > 0 && <div className="contact-links footer-contacts">{contacts.map(({ label, url }) => <a key={label} href={url}>{label}</a>)}</div>}
          <div className="footer-bottom">
            <span>© {now.getFullYear()} {gym.name} · {gym.address}</span>
            <span>{gym.demo && gym.name + ' is a fictional venue. '}Website concept by Safhatech</span>
          </div>
        </div>
      </footer>

      {showMobileJoin && (
        <div className="mobile-action">
          <button className="button button-orange" type="button" onClick={book}>Book a visit <ArrowRight size={17} aria-hidden="true" /></button>
        </div>
      )}

      {openAttraction !== null && (
        <ProjectDialog projects={visibleAttractions} index={openAttraction} onNavigate={setOpenAttraction}
          onClose={() => setOpenAttraction(null)} onInquire={askAboutAttraction} />
      )}
      {openMoment !== null && (
        <ProjectDialog projects={moments} index={openMoment} onNavigate={setOpenMoment}
          onClose={() => setOpenMoment(null)} noun="photo" />
      )}
      {inquiry && <InquiryDialog name={gym.name} demo={gym.demo} inquiry={inquiry} onClose={() => setInquiry(null)} />}
    </>
  );
}

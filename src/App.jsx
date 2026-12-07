import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Compass,
  Flame,
  HardHat,
  MapPin,
  Menu,
  MessageCircle,
  Package,
  Phone,
  ShoppingBag,
  Sparkles,
  Star,
  Users,
  X,
  Zap,
} from 'lucide-react';
import ServiceSelect from './components/ServiceSelect';
import {
  CAPABILITIES_TICKER,
  CLIENTS,
  FAQS,
  HERO_STATS,
  NAV_LINKS,
  SERVICE_CATEGORIES,
  SERVICES,
  SHOWCASE_CARDS,
  SITE_CONFIG,
  TESTIMONIALS,
} from './data/siteData';

function useScrollReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

const SERVICE_ICONS = {
  'construction-support': Building2,
  'welding-fabrication': Flame,
  'electrical-drawing-wiring': Zap,
  'civil-drawing': Compass,
  'labour-sourcing': Users,
  'materials-procurement': Package,
  'general-trading': ShoppingBag,
  'ppe-supply': HardHat,
  'catering-cleaning': Sparkles,
};

export default function App() {
  useScrollReveal();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All Divisions');
  const [activeFaqIdx, setActiveFaqIdx] = useState(0);
  const [activeQuoteIdx, setActiveQuoteIdx] = useState(0);
  const [quotePaused, setQuotePaused] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (quotePaused) return undefined;
    const timer = window.setInterval(() => {
      setActiveQuoteIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [quotePaused]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: SERVICES[0].title,
    message: '',
  });

  const visibleServices =
    selectedCategory === 'All Divisions'
      ? SERVICES
      : SERVICES.filter((s) => s.category === selectedCategory);

  function handleSelectServiceForQuote(serviceTitle) {
    setFormData((prev) => ({ ...prev, service: serviceTitle }));
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div id="top">
      {/* Header */}
      <header className="site-header">
        <div className="container header-inner">
          <a
            href="#top"
            className="brand-logo-link"
            aria-label={SITE_CONFIG.fullName}
          >
            <img
              src={SITE_CONFIG.logoSrc}
              alt="Evoltek Engineering"
              className="brand-logo-img"
            />
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a
              href={`tel:${SITE_CONFIG.phoneRaw}`}
              className="header-phone-pill"
            >
              <Phone size={13} />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
            <a href="#contact" className="btn btn-primary btn-sm header-cta">
              Get a Quote
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen((v) => !v)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href={`tel:${SITE_CONFIG.phoneRaw}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            Call {SITE_CONFIG.phoneDisplay}
          </a>
          <a
            href="#contact"
            className="btn btn-primary"
            onClick={() => setMobileMenuOpen(false)}
          >
            Get a Quote <ArrowRight size={15} />
          </a>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="hero">
          <div className="container hero-grid">
            <div className="reveal is-visible">
              <h1 className="display-font hero-title">
                ENGINEERING
                <span className="accent">PRECISION &amp; SITE</span>
                SOLUTIONS
              </h1>

              <p className="hero-desc">
                Evoltek Engineering delivers construction support, welding and
                fabrication, electrical and civil drawings, wiring, labour
                sourcing, materials procurement, general trading, certified PPE
                supply, and catering and cleaning services.
              </p>

              <div className="hero-cta-row">
                <a href="#contact" className="btn btn-primary">
                  Request a Quote <ArrowRight size={15} />
                </a>
                <a href="#services" className="btn btn-outline-light">
                  Explore 9 Divisions
                </a>
              </div>
            </div>

            <div className="hero-visual reveal is-visible reveal-delay-1">
              <div className="hero-image-shell">
                <img
                  src="./images/hero-industrial.jpg"
                  alt="Evoltek Engineering industrial construction and technical site operations"
                />
                <div className="hero-image-scrim" />

                <div className="hero-stats-dock">
                  {HERO_STATS.map((stat) => (
                    <div key={stat.label} className="hero-stat-item">
                      <div className="hero-stat-val">{stat.value}</div>
                      <div className="hero-stat-lbl">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Grounded Capabilities Strip */}
        <div className="sector-strip" aria-label="Core Areas of Operation">
          <div className="container sector-strip-inner">
            {CAPABILITIES_TICKER.map((item) => (
              <span key={item} className="sector-item">
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Trusted Clients Section */}
        <section id="clients" className="clients-section">
          <div className="container">
            <div className="clients-header reveal">
              <div className="eyebrow eyebrow--dark eyebrow--center">
                OUR CLIENTS
              </div>
              <h2 className="display-font clients-heading">
                TRUSTED BY INDUSTRY PARTNERS
              </h2>
            </div>

            <div className="clients-grid">
              {CLIENTS.map((client, idx) => (
                <div
                  key={client.name}
                  className={`client-card reveal reveal-delay-${idx + 1}`}
                >
                  <div className="client-logo-box">
                    <img
                      src={client.logo}
                      alt={client.name}
                      className="client-logo-img"
                    />
                  </div>
                  <div className="client-meta">
                    <div className="client-name">{client.name}</div>
                    <div className="client-sector">{client.sector}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="section-light">
          <div className="container about-grid">
            <div className="about-image-wrap reveal">
              <img
                src="./images/about-construction.jpg"
                alt="Engineers and construction crew assembling reinforced steel columns"
              />
            </div>

            <div className="reveal reveal-delay-1">
              <div className="eyebrow eyebrow--dark">
                ABOUT EVOLTEK ENGINEERING
              </div>
              <h2 className="display-font section-heading">
                BUILT TO KEEP PROJECTS MOVING
              </h2>
              <p className="section-copy">
                Headquartered in Sunyani, Ghana, Evoltek Engineering is a
                practical engineering, technical support, and industrial supply
                partner serving contractors, facilities, and commercial
                developers.
              </p>
              <p className="section-copy">
                Whether your project requires civil and electrical drawings,
                safe electrical wiring, custom welding and fabrication, bulk
                construction materials, certified PPE, vetted labour, or daily
                catering and cleaning, our teams deliver with speed and
                accountability.
              </p>

              <div className="mission-grid">
                <div className="mission-card">
                  <div className="mission-card-label">MISSION</div>
                  <p>
                    Deliver accurate technical execution, reliable procurement,
                    and responsive site support that keep client operations
                    safe and productive.
                  </p>
                </div>
                <div className="mission-card">
                  <div className="mission-card-label">VISION</div>
                  <p>
                    To be the preferred engineering support, fabrication, and
                    industrial supply partner across Ghana.
                  </p>
                </div>
              </div>

              <a href="#services" className="btn btn-primary">
                View All 9 Divisions <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </section>

        {/* Areas of Operation */}
        <section id="services" className="section-dark">
          <div className="container">
            <div className="services-header-row reveal">
              <div>
                <div className="eyebrow">OUR AREAS OF OPERATION</div>
                <h2 className="display-font section-heading">
                  NINE FOCUSED DIVISIONS
                </h2>
                <p className="services-intro">
                  From technical drawings, wiring, and steel fabrication to
                  materials supply, PPE, labour sourcing, and facility care.
                </p>
              </div>

              <div
                className="category-filter-bar"
                role="tablist"
                aria-label="Filter divisions by category"
              >
                {SERVICE_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={selectedCategory === category}
                    className={`filter-pill ${
                      selectedCategory === category ? 'active' : ''
                    }`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="services-card-grid">
              {visibleServices.map((service) => {
                const IconComponent = SERVICE_ICONS[service.id] || Building2;
                return (
                  <article key={service.id} className="service-card">
                    <div className="service-card-top">
                      <div className="service-card-icon">
                        <IconComponent size={20} />
                      </div>
                      <span className="service-card-cat">
                        {service.category}
                      </span>
                    </div>

                    <h3 className="service-card-title">{service.title}</h3>
                    <p className="service-card-summary">{service.summary}</p>

                    <button
                      type="button"
                      className="service-card-link"
                      onClick={() => handleSelectServiceForQuote(service.title)}
                    >
                      <span>Request Quote</span>
                      <ArrowRight size={14} />
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Strengths Showcase */}
        <section id="strengths" className="section-light">
          <div className="container">
            <div className="section-center-head reveal">
              <div className="eyebrow eyebrow--dark eyebrow--center">
                OUR STRENGTHS
              </div>
              <h2 className="display-font section-heading">
                BUILT FOR PERFORMANCE
              </h2>
            </div>

            <div className="showcase-grid">
              {SHOWCASE_CARDS.map((card, idx) => (
                <article
                  key={card.title}
                  className={`showcase-card reveal reveal-delay-${idx + 1}`}
                >
                  <img src={card.image} alt={card.title} />
                  <div className="showcase-card-glass">
                    <span className="showcase-cat">{card.category}</span>
                    <h3 className="showcase-title">{card.title}</h3>
                    <p className="showcase-desc">{card.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Commitment & Metric Band */}
        <section
          className="testimonial-band"
          onMouseEnter={() => setQuotePaused(true)}
          onMouseLeave={() => setQuotePaused(false)}
        >
          <div className="container testimonial-grid reveal">
            <div className="testimonial-slider-col">
              <div className="eyebrow">OPERATIONAL RELIABILITY</div>
              <div className="stars" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((n) => (
                  <Star key={n} size={16} fill="currentColor" />
                ))}
              </div>

              <div className="testimonial-viewport">
                <div
                  key={activeQuoteIdx}
                  className="testimonial-slide-ltr"
                >
                  <blockquote className="testimonial-quote">
                    &ldquo;{TESTIMONIALS[activeQuoteIdx].quote}&rdquo;
                  </blockquote>
                  <div className="testimonial-author">
                    <div className="author-badge">
                      {TESTIMONIALS[activeQuoteIdx].initials}
                    </div>
                    <div>
                      <div className="author-name">
                        {TESTIMONIALS[activeQuoteIdx].roleTitle}
                      </div>
                      <div className="author-role">
                        {TESTIMONIALS[activeQuoteIdx].sector}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="testimonial-dots"
                role="tablist"
                aria-label="Client testimonials"
              >
                {TESTIMONIALS.map((item, idx) => (
                  <button
                    key={item.roleTitle}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeQuoteIdx}
                    aria-label={`View quote from ${item.roleTitle}`}
                    className={`testimonial-dot ${
                      idx === activeQuoteIdx ? 'active' : ''
                    }`}
                    onClick={() => setActiveQuoteIdx(idx)}
                  />
                ))}
              </div>
            </div>

            <div className="metric-box">
              <div className="metric-big">98%</div>
              <div className="metric-label">ON-TIME FULFILLMENT</div>
              <p className="metric-sub">
                Focused on rapid mobilization, verified supplies, and strict
                site safety compliance.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="section-light">
          <div className="container faq-grid">
            <div className="reveal">
              <div className="eyebrow eyebrow--dark">FAQ</div>
              <h2 className="display-font section-heading">
                FREQUENTLY ASKED QUESTIONS
              </h2>

              <div className="light-accordion">
                {FAQS.map((faq, idx) => {
                  const isOpen = idx === activeFaqIdx;
                  return (
                    <div
                      key={faq.question}
                      className={`light-acc-item ${isOpen ? 'open' : ''}`}
                    >
                      <button
                        type="button"
                        className="light-acc-trigger"
                        aria-expanded={isOpen}
                        onClick={() => setActiveFaqIdx(isOpen ? -1 : idx)}
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          size={18}
                          style={{
                            flexShrink: 0,
                            transform: isOpen ? 'rotate(180deg)' : 'none',
                            transition: 'transform 0.25s ease',
                          }}
                        />
                      </button>
                      <div className={`acc-collapse ${isOpen ? 'open' : ''}`}>
                        <div className="acc-collapse-inner">
                          <div className="light-acc-body">{faq.answer}</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="faq-image-wrap reveal reveal-delay-1">
              <img
                src="./images/showcase-ppe.jpg"
                alt="Certified Personal Protective Equipment supplied by Evoltek Engineering"
              />
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="contact-section">
          <div className="container">
            <div className="section-center-head reveal">
              <div className="eyebrow eyebrow--dark eyebrow--center">
                GET IN TOUCH
              </div>
              <h2 className="display-font section-heading">
                START YOUR PROJECT TODAY
              </h2>
            </div>

            <div className="contact-grid">
              <div className="contact-form-card reveal">
                <h3 className="contact-card-title">SEND US AN ENQUIRY</h3>
                <form onSubmit={handleSubmit}>
                  <div className="form-grid">
                    <div className="form-field">
                      <label htmlFor="name">Full Name</label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="form-field">
                      <label htmlFor="email">Email Address</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="form-field">
                      <label htmlFor="phone">Phone Number</label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="020 001 8869"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="form-field">
                      <label htmlFor="company">Company or Site Name</label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        placeholder="Organization or project"
                        value={formData.company}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="form-field full">
                      <label htmlFor="service">Area of Operation</label>
                      <ServiceSelect
                        options={SERVICES}
                        value={formData.service}
                        onChange={(selectedTitle) =>
                          setFormData((prev) => ({
                            ...prev,
                            service: selectedTitle,
                          }))
                        }
                      />
                    </div>
                    <div className="form-field full">
                      <label htmlFor="message">Project Details</label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        required
                        placeholder="Share your requirements, quantities, drawing scope, staffing needs, or timeline..."
                        value={formData.message}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary form-submit-btn"
                  >
                    Submit Enquiry <ArrowRight size={15} />
                  </button>

                  {submitted && (
                    <div className="form-success" role="status">
                      <CheckCircle2 size={18} />
                      <span>
                        Thank you, {formData.name || 'partner'}. Your enquiry
                        has been received. You can also reach us directly on{' '}
                        {SITE_CONFIG.phoneDisplay}.
                      </span>
                    </div>
                  )}
                </form>
              </div>

              <div className="contact-info-col reveal reveal-delay-1">
                <div className="location-card">
                  <img
                    src="./images/hero-industrial.jpg"
                    alt="Evoltek Engineering operations in Sunyani, Ghana"
                  />
                  <div className="location-pin-badge">
                    <MapPin size={26} className="location-pin-icon" />
                    <span className="location-pin-text">
                      {SITE_CONFIG.hqLabel}
                    </span>
                    <span className="location-pin-sub">
                      Serving Bono Region &amp; Nationwide Projects
                    </span>
                  </div>
                </div>

                <div className="contact-mini-grid">
                  <a
                    href={`tel:${SITE_CONFIG.phoneRaw}`}
                    className="contact-mini-card"
                  >
                    <div className="contact-mini-icon">
                      <Phone size={15} />
                    </div>
                    <div className="contact-mini-label">Call Direct</div>
                    <div className="contact-mini-val">
                      {SITE_CONFIG.phoneDisplay}
                    </div>
                  </a>

                  <a
                    href={SITE_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-mini-card"
                  >
                    <div className="contact-mini-icon">
                      <MessageCircle size={15} />
                    </div>
                    <div className="contact-mini-label">WhatsApp</div>
                    <div className="contact-mini-val">Chat on WhatsApp</div>
                  </a>

                  <div className="contact-mini-card">
                    <div className="contact-mini-icon">
                      <MapPin size={15} />
                    </div>
                    <div className="contact-mini-label">Location</div>
                    <div className="contact-mini-val">
                      {SITE_CONFIG.address}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div>
              <a href="#top" className="brand-logo-link">
                <img
                  src={SITE_CONFIG.logoSrc}
                  alt="Evoltek Engineering"
                  className="footer-logo-img"
                />
              </a>
              <p className="footer-about">
                Based in Sunyani, Ghana. Delivering construction support,
                welding and fabrication, electrical and civil drawings, wiring,
                labour sourcing, procurement, PPE supply, and site care.
              </p>
            </div>

            <div>
              <h4 className="footer-col-title">Quick Links</h4>
              <ul className="footer-list">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="footer-col-title">Areas of Operation</h4>
              <ul className="footer-list">
                {SERVICES.map((s) => (
                  <li key={s.id}>
                    <a
                      href="#services"
                      onClick={() => setSelectedCategory('All Divisions')}
                    >
                      {s.shortTitle}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="footer-col-title">Contact</h4>
              <ul className="footer-list">
                <li>
                  <a href={`tel:${SITE_CONFIG.phoneRaw}`}>
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp Us
                  </a>
                </li>
                <li>{SITE_CONFIG.regionDetail}</li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              &copy; {SITE_CONFIG.year} {SITE_CONFIG.fullName}. All rights
              reserved.
            </span>
            <span>Sunyani, Ghana · Technical Works &amp; Supply</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

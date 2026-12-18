import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Menu,
  X,
  ArrowUpRight,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Sun,
  Moon,
  Layers3,
  Handshake,
  MapPinned,
  ChevronDown,
} from 'lucide-react';
import './style.css';

const phone = '9382146190';
const whatsapp = '919382146190';
const email = 'shakthitraders2026@gmail.com';

const products = [
  {
    n: '01',
    name: 'Stainless Steel Pipes',
    optionValue: 'Stainless steel pipes',
    desc: 'Stainless steel pipes for industrial and general material requirements.',
    img: './images/stainless-steel-pipes-tubes-sheets-indus-1.jpg',
    tag: 'PIPES',
  },
  {
    n: '02',
    name: 'Stainless Steel Tubes',
    optionValue: 'Stainless steel tubes',
    desc: 'Stainless steel tubes available for a range of applications.',
    img: './images/stainless-steel-pipes-tubes-sheets-indus-2.jpg',
    tag: 'TUBES',
  },
  {
    n: '03',
    name: 'Stainless Steel Sheets',
    optionValue: 'Stainless steel sheets',
    desc: 'Stainless steel sheets for fabrication and material requirements.',
    img: './images/stainless-steel-pipes-tubes-sheets-indus-4.jpg',
    tag: 'SHEETS',
  },
  {
    n: '04',
    name: 'Metal Fittings',
    optionValue: 'Metal fittings',
    desc: 'Metal fittings and related components for different applications.',
    img: './images/stainless-steel-pipes-tubes-sheets-indus-3.jpg',
    tag: 'FITTINGS',
  },
];

function App() {
  const [dark, setDark] = useState(false);
  const [menu, setMenu] = useState(false);
  const [material, setMaterial] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const enquiry = (optionValue = '') => {
    if (optionValue) {
      setMaterial(optionValue);
    }
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const submit = (e) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const message = [
      'Hello Shakthi Traders, I have an enquiry.',
      `Name: ${d.get('name')}`,
      `Phone: ${d.get('phone')}`,
      `Email: ${d.get('email')}`,
      `Material: ${d.get('material')}`,
      d.get('other_material') ? `Other material: ${d.get('other_material')}` : '',
      d.get('quantity') ? `Quantity / size: ${d.get('quantity')}` : '',
      `Message: ${d.get('message')}`,
    ]
      .filter(Boolean)
      .join('\n');

    window.open(
      `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const close = () => setMenu(false);

  return (
    <div className={dark ? 'app dark' : 'app'}>
      <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <a className="brand" href="#home" onClick={close}>
          <img
            className="brandmark-image"
            src="./images/st-logo_2.png"
            alt="Shakthi Traders ST logo"
          />
          <span>
            <b>SHAKTHI TRADERS</b>
            <small>SS METAL MATERIALS</small>
          </span>
        </a>

        <button
          className="mobile-toggle"
          aria-label="Toggle navigation"
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>

        <nav className={menu ? 'navlinks open' : 'navlinks'}>
          <a href="#home" onClick={close}>Home</a>
          <a href="#about" onClick={close}>About</a>
          <a href="#products" onClick={close}>Products</a>
          <a href="#approach" onClick={close}>Why us</a>
          <a href="#contact" onClick={close}>Contact</a>
          <a className="nav-cta" href="#contact" onClick={close}>
            Let’s talk <ArrowUpRight size={15} />
          </a>
        </nav>

        <button
          className="theme"
          aria-label="Toggle light and dark mode"
          onClick={() => setDark(!dark)}
        >
          {dark ? <Sun size={17} /> : <Moon size={17} />}
        </button>
      </header>

      <main>
        {/* Hero */}
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-line" /> METAL MATERIALS · CHENNAI
            </div>
            <h1>
              Materials that<br />
              make <em>things</em><br />
              possible.
            </h1>
            <p className="hero-lede">
              A trusted local source for stainless steel pipes, tubes, sheets and
              fittings — serving your material requirements from Pallikaranai,
              Chennai.
            </p>
            <div className="hero-actions">
              <a className="button dark-btn" href="#products">
                Explore our range <ArrowRight size={16} />
              </a>
              <a className="text-link" href="#contact">
                Get in touch <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="hero-note">
              <span className="pulse" /> READY TO HELP WITH YOUR ENQUIRY
            </div>
          </div>

          <div className="hero-visual">
            <img
              className="hero-photo"
              src="./images/stainless-steel-pipes-tubes-sheets-indus-2.jpg"
              alt="Close view of polished stainless steel pipes"
            />
            <div className="hero-wash" />
            <div className="hero-index">
              <span>01 / 04</span>
              <span>STAINLESS STEEL</span>
            </div>
            <div className="hero-card">
              <span className="card-label">OUR SPECIALITY</span>
              <strong>
                SS Metal<br />
                Materials
              </strong>
              <span className="card-arrow">
                <ArrowUpRight size={20} />
              </span>
            </div>
            <div className="vertical-label">SHAKTHI TRADERS — PALLIKARANAI</div>
          </div>

          <div className="hero-bottom">
            <span>01 — LOCAL KNOW-HOW</span>
            <span>02 — PERSONAL ASSISTANCE</span>
            <span>
              SCROLL TO EXPLORE <ChevronDown size={14} />
            </span>
          </div>
        </section>

        {/* About */}
        <section className="intro section" id="about">
          <div className="section-kicker">01 / ABOUT US</div>
          <div className="intro-grid">
            <h2>
              Built around<br />
              <span>what you need.</span>
            </h2>
            <div className="intro-text">
              <p>
                Shakthi Traders supplies stainless steel metal materials,
                including pipes, tubes, sheets and fittings. Based on Velachery
                Main Road in Pallikaranai, we help customers connect with the
                materials they need.
              </p>
              <div className="owner">
                <span className="owner-rule" />
                <div>
                  <b>R. Baskaran</b>
                  <small>PROPRIETOR · SHAKTHI TRADERS</small>
                </div>
              </div>
            </div>
          </div>
          <div className="intro-image">
            <img
              src="./images/stainless-steel-pipes-tubes-sheets-indus-5.jpg"
              alt="Stacked metal pipes in a material storage setting"
            />
            <div className="image-caption">
              <span>LOCAL BUSINESS</span>
              <span>PALLIKARANAI, CHENNAI</span>
            </div>
          </div>
        </section>

        {/* Products */}
        <section className="products section" id="products">
          <div className="section-heading">
            <div>
              <div className="section-kicker">02 / WHAT WE SUPPLY</div>
              <h2>
                Our product<br />
                <span>range.</span>
              </h2>
            </div>
            <p>
              Explore stainless steel essentials for your material and
              fabrication requirements.
            </p>
          </div>
          <div className="product-grid">
            {products.map((p) => (
              <article className="product" key={p.n}>
                <div className="product-img">
                  <img loading="lazy" src={p.img} alt={p.name} />
                  <span className="product-tag">{p.tag}</span>
                  <button
                    aria-label={`Enquire about ${p.name}`}
                    className="round-arrow"
                    onClick={() => enquiry(p.optionValue)}
                  >
                    <ArrowUpRight size={18} />
                  </button>
                </div>
                <div className="product-meta">
                  <span>{p.n} / MATERIALS</span>
                  <span>SS</span>
                </div>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <button
                  className="product-link"
                  onClick={() => enquiry(p.optionValue)}
                >
                  Enquire now <ArrowRight size={15} />
                </button>
              </article>
            ))}
          </div>
        </section>

        {/* Approach */}
        <section className="approach section" id="approach">
          <div className="section-kicker">03 / THE SHAKTHI APPROACH</div>
          <div className="approach-head">
            <h2>
              A straightforward<br />
              supply <span>partner.</span>
            </h2>
            <p>
              Clear communication. Useful variety. A local point of contact when
              you need to discuss materials.
            </p>
          </div>
          <div className="feature-grid">
            <div className="feature">
              <span className="feature-icon"><Layers3 /></span>
              <span className="feature-num">01</span>
              <h3>Product variety</h3>
              <p>Pipes, tubes, sheets and fittings across our stainless steel range.</p>
            </div>
            <div className="feature">
              <span className="feature-icon"><MessageCircle /></span>
              <span className="feature-num">02</span>
              <h3>Customer enquiries</h3>
              <p>Speak directly with us about the materials you’re looking for.</p>
            </div>
            <div className="feature">
              <span className="feature-icon"><MapPinned /></span>
              <span className="feature-num">03</span>
              <h3>Convenient location</h3>
              <p>Find us on Velachery Main Road, Pallikaranai, Chennai.</p>
            </div>
            <div className="feature">
              <span className="feature-icon"><Handshake /></span>
              <span className="feature-num">04</span>
              <h3>Personal assistance</h3>
              <p>Reach out to discuss your metal material requirements.</p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="contact section" id="contact">
          <div className="contact-left">
            <div className="section-kicker">04 / CONTACT</div>
            <h2>
              Let’s talk<br />
              materials.
            </h2>
            <p>
              Looking for stainless steel metal materials? Get in touch with
              Shakthi Traders for your enquiries.
            </p>
            <div className="contact-shortcuts">
              <a
                className="whatsapp-primary"
                href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
                  'Hello Shakthi Traders, I have a product enquiry.'
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle /> WhatsApp us <ArrowUpRight size={15} />
              </a>
              <a href={`tel:+91${phone}`}>
                <Phone /> Call us <ArrowUpRight size={15} />
              </a>
              <a className="email-secondary" href={`mailto:${email}`}>
                <Mail /> Email us <ArrowUpRight size={15} />
              </a>
            </div>
            <div className="contact-address">
              <MapPin />
              <div>
                <b>VISIT US</b>
                <span>
                  No. 267, Velachery Main Road,<br />
                  Narayanapuram, Pallikaranai,<br />
                  Chennai – 600 100, Tamil Nadu.
                </span>
              </div>
            </div>
          </div>

          <div className="contact-right">
            <div className="contact-panel-top">
              <span>WHATSAPP ENQUIRY</span>
              <span>WE’RE HERE TO HELP</span>
            </div>
            <form onSubmit={submit}>
              <label>
                Name
                <input
                  name="name"
                  placeholder="Your name"
                  autoComplete="name"
                  required
                  minLength="2"
                />
              </label>
              <label>
                What are you looking for?
                <select
                  name="material"
                  value={material}
                  onChange={(e) => setMaterial(e.target.value)}
                  required
                >
                  <option value="" disabled>
                    Select a material
                  </option>
                  <option>Stainless steel pipes</option>
                  <option>Stainless steel tubes</option>
                  <option>Stainless steel sheets</option>
                  <option>Metal fittings</option>
                  <option value="Others">Others</option>
                </select>
              </label>
              {material === 'Others' && (
                <label>
                  Please specify
                  <input
                    name="other_material"
                    placeholder="Enter the material you need"
                    required
                    autoFocus
                  />
                </label>
              )}
              <div className="form-row">
                <label>
                  Phone number
                  <input
                    name="phone"
                    type="tel"
                    placeholder="Your number"
                    required
                    pattern="[+0-9() -]{7,20}"
                    title="Enter a valid phone number"
                  />
                </label>
                <label>
                  Email
                  <input
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                  />
                </label>
              </div>
              <label>
                Message
                <textarea
                  name="message"
                  rows="4"
                  placeholder="Tell us what materials you’re looking for…"
                  required
                  minLength="5"
                />
              </label>
              <button type="submit" className="button dark-btn submit-btn">
                Send on WhatsApp <MessageCircle size={16} />
              </button>
              <p className="privacy-note">
                Your details will be added to a WhatsApp message for you to
                review and send.
              </p>
            </form>
          </div>
        </section>

        {/* Map */}
        <section className="map-section">
          <div className="map-copy">
            <span className="section-kicker">FIND US IN CHENNAI</span>
            <h3>
              Right on<br />
              Velachery Main Road.
            </h3>
            <a
              href="https://www.google.com/maps/search/?api=1&query=No.+267+Velachery+Main+Road+Narayanapuram+Pallikaranai+Chennai+600100"
              target="_blank"
              rel="noreferrer"
            >
              Open in Google Maps <ArrowUpRight size={15} />
            </a>
          </div>
          <iframe
            title="Map showing Shakthi Traders in Pallikaranai, Chennai"
            loading="lazy"
            src="https://maps.google.com/maps?q=No.%20267%20Velachery%20Main%20Road%20Narayanapuram%20Pallikaranai%20Chennai%20600100&t=&z=14&ie=UTF8&iwloc=&output=embed"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </section>
      </main>

      <footer>
        <div className="footer-main">
          <a className="brand footer-brand" href="#home">
            <img
              className="brandmark-image"
              src="./images/st-logo_2.png"
              alt="Shakthi Traders ST logo"
            />
            <span>
              <b>SHAKTHI TRADERS</b>
              <small>SS METAL MATERIALS</small>
            </span>
          </a>
          <div className="footer-tagline">
            Materials for your<br />
            next great build.
          </div>
          <div className="footer-links">
            <span>EXPLORE</span>
            <a href="#about">About</a>
            <a href="#products">Products</a>
            <a href="#approach">Why us</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="footer-links footer-contact">
            <span>GET IN TOUCH</span>
            <a
              className="footer-whatsapp"
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle /> WhatsApp us
            </a>
            <a className="footer-phone" href={`tel:+91${phone}`}>
              <Phone /> +91 93821 46190
            </a>
            <a className="footer-phone" href="tel:+919566946190">
              <Phone /> +91 95669 46190
            </a>
            <a className="footer-email" href={`mailto:${email}`}>
              <Mail /> {email}
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Shakthi Traders. All Rights Reserved.</span>
          <span>CHENNAI, TAMIL NADU · INDIA</span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
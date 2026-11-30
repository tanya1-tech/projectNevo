import React from 'react';
import { useState } from 'react';
import { Routes, Route, NavLink, Link } from 'react-router-dom';

function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="site-header">
      <nav className="nav container">
        <Link to="/" className="brand" onClick={close}><span className="brand-mark">N</span> nova<span className="brand-dot">.</span></Link>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>
          <span></span><span></span><span></span>
        </button>
        <div className={`nav-links ${open ? 'nav-open' : ''}`}>
          <NavLink to="/" end onClick={close}>Home</NavLink>
          <NavLink to="/about" onClick={close}>About</NavLink>
          <NavLink to="/contact" onClick={close}>Contact</NavLink>
        </div>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <Link to="/" className="brand footer-brand"><span className="brand-mark">N</span> nova<span className="brand-dot">.</span></Link>
        <p>Thoughtful digital, made meaningful.</p>
        <span>© {new Date().getFullYear()} Nova Studio</span>
      </div>
    </footer>
  );
}

const services = [
  { number: '01', icon: '✳', title: 'Digital strategy', text: 'Clear thinking and a smart plan to turn ambitious ideas into meaningful outcomes.' },
  { number: '02', icon: '▧', title: 'Web experiences', text: 'Beautiful, intuitive websites that make every interaction feel effortless.' },
  { number: '03', icon: '◇', title: 'Brand identity', text: 'Distinctive visual systems that tell your story and make you memorable.' }
];

function Home() {
  return (
    <>
      <main>
        <section className="hero">
          <div className="hero-orb orb-one"></div><div className="hero-orb orb-two"></div>
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-line"></span> INDEPENDENT DIGITAL STUDIO</div>
              <h1>Make your<br />next move <em>matter.</em></h1>
              <p className="hero-lead">We bring strategy, design and technology together to create digital experiences people remember.</p>
              <div className="hero-actions">
                <Link to="/contact" className="button button-light">Start a project <span>↗</span></Link>
                <Link to="/about" className="text-link">Discover Nova <span>→</span></Link>
              </div>
              <div className="hero-note"><span className="status-dot"></span> Available for select projects</div>
            </div>
            <div className="hero-art" aria-label="Abstract colorful digital artwork">
              <div className="art-ring ring-one"></div><div className="art-ring ring-two"></div>
              <div className="art-core"><span>N</span></div>
              <div className="art-label label-top">IDEAS INTO IMPACT</div>
              <div className="art-label label-bottom">DESIGN · BUILD · GROW</div>
              <div className="art-spark spark-one">✳</div><div className="art-spark spark-two">✦</div>
            </div>
          </div>
          <div className="container hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-line"></span><span>01 — 03</span></div>
        </section>

        <section className="intro section-pad">
          <div className="container intro-grid">
            <p className="eyebrow dark-eyebrow">A LITTLE ABOUT US</p>
            <div><h2>Good ideas deserve<br /> <span className="serif-accent">great execution.</span></h2>
              <p className="intro-text">The digital world moves fast. We help ambitious people move with purpose — building brands and experiences that feel as good as they work.</p>
              <Link to="/about" className="dark-link">More about our approach <span>↗</span></Link>
            </div>
          </div>
        </section>

        <section className="services section-pad">
          <div className="container">
            <div className="section-heading"><div><p className="eyebrow">WHAT WE DO</p><h2>Small details.<br /><span className="serif-accent">Big difference.</span></h2></div><p className="heading-aside">From the first spark to the final pixel, we make every part of the experience count.</p></div>
            <div className="service-grid">
              {services.map(item => <article className="service-card" key={item.number}><div className="service-top"><span>{item.number}</span><span className="service-icon">{item.icon}</span></div><h3>{item.title}</h3><p>{item.text}</p><span className="card-arrow">↗</span></article>)}
            </div>
          </div>
        </section>
        <section className="cta-band"><div className="container cta-inner"><div><p className="eyebrow">HAVE SOMETHING IN MIND?</p><h2>Let's make it<br /><em>happen.</em></h2></div><Link to="/contact" className="button button-light">Tell us about it <span>↗</span></Link></div></section>
      </main>
    </>
  );
}

function About() {
  return (
    <main>
      <section className="page-hero"><div className="container"><p className="eyebrow"><span className="eyebrow-line"></span> THE PEOPLE & THE PURPOSE</p><h1>Curious minds.<br /><em>Clear purpose.</em></h1><p className="page-lead">We’re a digital studio built around one simple belief: the best work happens when good people solve the right problems together.</p></div></section>
      <section className="about-story section-pad"><div className="container about-grid"><div className="story-art"><div className="story-shape shape-a"></div><div className="story-shape shape-b"></div><span>GOOD<br />THINGS<br /><i>GROW.</i></span></div><div className="story-copy"><p className="eyebrow dark-eyebrow">OUR STORY</p><h2>Thoughtful by<br /><span className="serif-accent">design.</span></h2><p>Nova started with a question: what if digital work could be both beautifully considered and genuinely useful? That question still guides everything we do.</p><p>We combine creative curiosity with practical thinking, working closely with every client to turn complexity into clarity and ideas into experiences that last.</p><div className="values-row"><div><strong>01</strong><span>Stay curious</span></div><div><strong>02</strong><span>Keep it human</span></div><div><strong>03</strong><span>Make it count</span></div></div></div></div></section>
      <section className="belief-section"><div className="container belief-inner"><p className="eyebrow">WHAT WE BELIEVE</p><h2>Great work isn't just<br />what you <em>make.</em><br />It's how you make people feel.</h2></div></section>
      <section className="cta-band"><div className="container cta-inner"><div><p className="eyebrow">LET'S WORK TOGETHER</p><h2>Have a good<br /><em>feeling?</em></h2></div><Link to="/contact" className="button button-light">Get in touch <span>↗</span></Link></div></section>
    </main>
  );
}

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const update = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = e => { e.preventDefault(); setSubmitted(true); };
  return (
    <main>
      <section className="page-hero contact-hero"><div className="container"><p className="eyebrow"><span className="eyebrow-line"></span> YOUR NEXT CHAPTER STARTS HERE</p><h1>Let's start a<br /><em>conversation.</em></h1><p className="page-lead">Big idea, small question, or just a hello. We’d love to hear what’s on your mind.</p></div></section>
      <section className="contact-section section-pad"><div className="container contact-grid">
        <div className="contact-info"><p className="eyebrow dark-eyebrow">GET IN TOUCH</p><h2>Good things<br />begin with <span className="serif-accent">hello.</span></h2><p>Tell us a little about what you're looking to create. We'll take it from there.</p><div className="contact-detail"><span className="detail-icon">✉</span><div><small>EMAIL US</small><a href="mailto:hello@novastudio.example">hello@novastudio.example</a></div></div><div className="contact-detail"><span className="detail-icon">◷</span><div><small>RESPONSE TIME</small><strong>Usually within 2 business days</strong></div></div></div>
        <div className="form-card">{submitted ? <div className="success-state"><div className="success-icon">✓</div><h3>Thanks for reaching out!</h3><p>Your message has been prepared in this demo. Connect the form to a backend or form service to receive submissions.</p><button className="button button-dark" onClick={() => { setSubmitted(false); setForm({name:'',email:'',subject:'',message:''}); }}>Send another message</button></div> : <form onSubmit={submit}><div className="form-heading"><h3>Tell us about it.</h3><span>* Required fields</span></div><label>Your name *<input name="name" value={form.name} onChange={update} placeholder="Jane Smith" required /></label><label>Email address *<input name="email" type="email" value={form.email} onChange={update} placeholder="jane@example.com" required /></label><label>What’s this about?<input name="subject" value={form.subject} onChange={update} placeholder="A new website, a big idea..." /></label><label>Your message *<textarea name="message" value={form.message} onChange={update} placeholder="A little about your project..." rows="4" required /></label><button className="button button-dark" type="submit">Send message <span>↗</span></button><p className="form-footnote">This demo form shows a confirmation locally; no data is sent to a server.</p></form>}</div>
      </div></section>
    </main>
  );
}

export default function App() {
  return <><Navbar /><Routes><Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/contact" element={<Contact />} /><Route path="*" element={<Home />} /></Routes><Footer /></>;
}

import {
  ArrowUpRight, Menu, X, ShieldCheck, Zap,
  Globe, Headphones, CheckCircle2
} from "lucide-react";
import { useState } from "react";
import "./App.css";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const services = [
    { icon: Globe, title: "Web Development", text: "Modern websites built for your business and customers." },
    { icon: Zap, title: "Digital Solutions", text: "Smart digital experiences that simplify your workflow." },
    { icon: ShieldCheck, title: "Business Growth", text: "Professional online presence designed to build trust." },
    { icon: Headphones, title: "Ongoing Support", text: "Reliable help to keep your website running smoothly." }
  ];

  return (
    <div className="site">
      <header className="navbar">
        <a className="logo" href="#">NEXORA<span>.</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {["Home", "Services", "About", "Contact"].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>
          ))}
          <a className="nav-button" href="#contact">Let's Talk <ArrowUpRight size={16}/></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="eyebrow"><span/> BUSINESS WEBSITE CONCEPT</div>
            <h1>Build your future.<br/><span>Think beyond.</span></h1>
            <p>We help ambitious businesses create a powerful digital presence with modern design and smart technology.</p>
            <div className="hero-actions">
              <a href="#contact" className="primary-btn">Start a Project <ArrowUpRight/></a>
              <a href="#services" className="text-btn">Explore Services</a>
            </div>
            <div className="hero-proof">
              <CheckCircle2 size={17}/> Responsive design · Modern technology · Professional experience
            </div>
          </div>
          <div className="hero-visual">
            <div className="orb orb-one"/>
            <div className="orb orb-two"/>
            <div className="visual-card">
              <div className="visual-top"><span>● ● ●</span><span>01 / DIGITAL</span></div>
              <div className="visual-symbol">N</div>
              <div className="visual-bottom">
                <strong>Ideas into impact.</strong>
                <span>Designed for what's next.</span>
              </div>
            </div>
          </div>
        </section>

        <section className="services section" id="services">
          <div className="section-heading">
            <span className="eyebrow">WHAT WE DO</span>
            <h2>Solutions for the <span>next generation.</span></h2>
            <p>Everything your business needs to move forward.</p>
          </div>
          <div className="service-grid">
            {services.map(({icon: Icon, title, text}) => (
              <article className="service-card" key={title}>
                <div className="service-icon"><Icon size={25}/></div>
                <h3>{title}</h3>
                <p>{text}</p>
                <a href="#contact">Learn more <ArrowUpRight size={15}/></a>
              </article>
            ))}
          </div>
        </section>

        <section className="about section" id="about">
          <div>
            <span className="eyebrow">OUR APPROACH</span>
            <h2>Good design.<br/><span>Real purpose.</span></h2>
          </div>
          <p>Every business deserves a website that communicates its value. This concept demonstrates a clean, responsive approach to presenting services, building trust, and encouraging customer enquiries.</p>
        </section>

        <section className="contact section" id="contact">
          <span className="eyebrow">HAVE A PROJECT IN MIND?</span>
          <h2>Let's create something <span>remarkable.</span></h2>
          <p>This is a demonstration website. Contact our team to discuss a custom project.</p>
          <a className="primary-btn" href="https://wa.me/923088310371?text=Hello%2C%20I%20am%20interested%20in%20a%20website." target="_blank" rel="noreferrer">Contact on WhatsApp <ArrowUpRight/></a>
          <a className="email-link" href="mailto:randhawahamza19@gmail.com">randhawahamza19@gmail.com</a>
        </section>
      </main>

      <footer>
        <a className="logo" href="#">NEXORA<span>.</span></a>
        <p>Business Website Concept · Portfolio Demonstration</p>
        <span>© {new Date().getFullYear()} NEXORA STUDIOS</span>
      </footer>
    </div>
  );
}


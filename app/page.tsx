"use client";

import Image from "next/image";
import { useState } from "react";

const whatsappUrl =
  "https://wa.me/919999999999?text=Hi%20Dentolean%2C%20I%20want%20to%20know%20more%20about%20the%20toothbrush.";

const navLinks = [
  { label: "Products", href: "#products" },
  { label: "Features", href: "#features" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "About", href: "#about" },
];

const trustBadges = [
  "Gentle bristles",
  "Ergonomic grip",
  "Daily oral care",
  "Dentist-inspired design",
];

const variants = [
  {
    name: "Ocean Blue",
    label: "Featured",
    image: "/assets/toothbrush-blue.png",
    swatch: "#0e2c44",
  },
  {
    name: "Soft Gray",
    label: "Classic",
    image: "/assets/toothbrush-gray.png",
    swatch: "#757575",
  },
  {
    name: "Fresh Green",
    label: "Fresh",
    image: "/assets/toothbrush-green.png",
    swatch: "#27783a",
  },
  {
    name: "Bloom Pink",
    label: "Soft",
    image: "/assets/toothbrush-pink.png",
    swatch: "#9c3150",
  },
];

const features = [
  {
    title: "Deep-contact brush head",
    text: "Raised cleaning clusters help the brush feel precise across everyday brushing zones.",
  },
  {
    title: "Comfortable grip",
    text: "A long sculpted handle supports a steady hold from morning rush to night routine.",
  },
  {
    title: "Gentle daily clean",
    text: "Built for repeatable daily brushing without making the routine feel harsh.",
  },
  {
    title: "Easy hygiene habit",
    text: "A simple, washable design keeps the product easy to rinse, dry, and store.",
  },
  {
    title: "Durable body",
    text: "The clean handle form is designed for everyday use and a premium in-hand feel.",
  },
  {
    title: "Family-ready colors",
    text: "Four distinct colorways make it easier to identify brushes at home.",
  },
];

const routines = [
  "Morning refresh",
  "Night clean",
  "Travel kit",
  "Family shelf",
];

const testimonials = [
  {
    quote:
      "The grip feels premium, and the brush head makes my routine feel more complete.",
    name: "Aarav M.",
  },
  {
    quote:
      "I like that it looks clean on the counter and still feels practical every day.",
    name: "Neha S.",
  },
  {
    quote:
      "The blue one became my default. Simple, sturdy, and easy to use.",
    name: "Rohan P.",
  },
];

const videos = [
  {
    name: "Priya",
    title: "First-week routine",
    text: "Why Dentolean became her morning essential.",
  },
  {
    name: "Karan",
    title: "Grip and comfort",
    text: "A quick take on the handle and daily feel.",
  },
  {
    name: "Meera",
    title: "Family colors",
    text: "How the variants help keep brushes organized.",
  },
];

const faqs = [
  {
    question: "Can I buy directly from this website?",
    answer:
      "This website is built for product discovery and enquiries. Use WhatsApp or the contact form to speak with Dentolean.",
  },
  {
    question: "Which color is the main Dentolean toothbrush?",
    answer:
      "Ocean Blue is the featured color. Gray, green, and pink are shown as additional variants.",
  },
  {
    question: "Is this suitable for daily use?",
    answer:
      "Yes. Dentolean is positioned for simple, comfortable daily brushing routines.",
  },
  {
    question: "Will more dental products be added?",
    answer:
      "Yes. The product range section is prepared for future related dental-care products.",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Dentolean home">
          <Image
            src="/assets/dentolean-logo.png"
            alt="Dentolean"
            width={236}
            height={38}
            priority
          />
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>

        <a className="header-cta" href="#contact">
          Contact
        </a>
      </header>

      <section id="top" className="hero">
        <Image
          src="/assets/hero-demo.jpeg"
          alt="Dentolean lifestyle hero"
          fill
          priority
          sizes="100vw"
          className="hero-background"
        />
        <div className="hero-overlay" aria-hidden="true" />

        <div className="hero-copy">
          <h1>Better daily brushing</h1>
          <div className="hero-actions">
            <a className="button secondary" href="#products">
              Explore
            </a>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Dentolean product highlights">
        {trustBadges.map((badge) => (
          <span key={badge}>{badge}</span>
        ))}
      </section>

      <section id="products" className="section-shell featured-product">
        <div className="section-heading">
          <p className="eyebrow">Featured product</p>
          <h2>Dentolean Ocean Blue</h2>
          <p>
            The flagship toothbrush colorway, built to look sharp on your shelf
            and feel dependable in your hand.
          </p>
        </div>

        <div className="product-panel">
          <div className="product-visual">
            <Image
              src="/assets/toothbrush-blue.png"
              alt="Dentolean Ocean Blue toothbrush"
              width={300}
              height={1224}
            />
          </div>

          <div className="product-info">
            <div className="product-kicker">No checkout. Direct enquiry.</div>
            <h3>Ocean Blue Toothbrush</h3>
            <p>
              A clean, ecommerce-style product experience that lets customers
              inspect the brush, compare variants, and contact Dentolean quickly.
            </p>
            <ul className="check-list">
              <li>Textured brush head for everyday cleaning coverage</li>
              <li>Sculpted handle with a comfortable white thumb rest</li>
              <li>Premium blue finish matched to Dentolean branding</li>
            </ul>
            <a className="button primary wide" href={whatsappUrl}>
              Enquire Now
            </a>
          </div>
        </div>

        <div className="variant-row" aria-label="Dentolean toothbrush colors">
          {variants.map((variant) => (
            <article className="variant-card" key={variant.name}>
              <div className="variant-image">
                <Image
                  src={variant.image}
                  alt={`${variant.name} Dentolean toothbrush`}
                  width={120}
                  height={490}
                />
              </div>
              <div>
                <span
                  className="swatch"
                  style={{ backgroundColor: variant.swatch }}
                  aria-hidden="true"
                />
                <h3>{variant.name}</h3>
                <p>{variant.label}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="features" className="section-shell">
        <div className="section-heading">
          <p className="eyebrow">Product features</p>
          <h2>Designed for the way people actually brush.</h2>
        </div>
        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <span className="feature-mark" aria-hidden="true" />
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell routine-section">
        <div className="section-heading">
          <p className="eyebrow">Daily routine</p>
          <h2>Fits into every part of the day.</h2>
        </div>
        <div className="routine-row">
          {routines.map((routine, index) => (
            <article className="routine-card" key={routine}>
              <span>0{index + 1}</span>
              <h3>{routine}</h3>
              <p>
                A simple toothbrush experience for the small habits that keep
                oral care consistent.
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="testimonials" className="section-shell testimonials">
        <div className="section-heading">
          <p className="eyebrow">Testimonials</p>
          <h2>Built for confidence before the first enquiry.</h2>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((testimonial) => (
            <article className="testimonial-card" key={testimonial.name}>
              <p>&quot;{testimonial.quote}&quot;</p>
              <strong>{testimonial.name}</strong>
            </article>
          ))}
        </div>

        <div className="video-row" aria-label="Swipeable video testimonials">
          {videos.map((video, index) => (
            <article className="video-card" key={video.name}>
              <div className="play-button" aria-hidden="true">
                <span />
              </div>
              <p>Video {index + 1}</p>
              <h3>{video.title}</h3>
              <span>{video.name}</span>
              <small>{video.text}</small>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="section-shell about-section">
        <div>
          <p className="eyebrow">About Dentolean</p>
          <h2>Oral care that feels clean before it says a word.</h2>
        </div>
        <p>
          Dentolean is shaped around better everyday dental habits: a clean
          product, a confident grip, clear color choices, and a direct way to
          enquire without a complicated shopping flow.
        </p>
      </section>

      <section className="section-shell faq-section">
        <div className="section-heading">
          <p className="eyebrow">FAQ</p>
          <h2>Questions before you enquire.</h2>
        </div>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <article className="faq-item" key={faq.question}>
              <button type="button" onClick={() => setActiveFaq(index)}>
                <span>{faq.question}</span>
                <strong>{activeFaq === index ? "-" : "+"}</strong>
              </button>
              {activeFaq === index && <p>{faq.answer}</p>}
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="section-shell contact-section">
        <div className="contact-copy">
          <p className="eyebrow">Contact</p>
          <h2>Ready to know more about Dentolean?</h2>
          <p>
            Send a quick enquiry and the Dentolean team can share availability,
            product details, and next steps.
          </p>
          <a className="button primary" href={whatsappUrl}>
            Chat on WhatsApp
          </a>
        </div>
        <form className="contact-form">
          <label>
            Name
            <input type="text" name="name" placeholder="Your name" />
          </label>
          <label>
            Phone
            <input type="tel" name="phone" placeholder="Your phone number" />
          </label>
          <label>
            Message
            <textarea name="message" placeholder="I want to know more..." />
          </label>
          <button className="button secondary wide" type="button">
            Submit Enquiry
          </button>
        </form>
      </section>

      <footer className="site-footer">
        <Image
          src="/assets/dentolean-logo.png"
          alt="Dentolean"
          width={210}
          height={34}
        />
        <div>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
        <p>Better daily brushing. Direct product enquiries only.</p>
      </footer>
    </main>
  );
}

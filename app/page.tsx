"use client";

import Image from "next/image";
import type { FormEvent } from "react";
import { useEffect, useRef, useState } from "react";

const whatsappUrl =
  "https://wa.me/919999999999?text=Hi%20Dentolean%2C%20I%20want%20to%20know%20more%20about%20the%20toothbrush.";
const googleSheetEndpoint = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL;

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
    productTitle: "Ocean Blue Toothbrush",
    intro:
      "The flagship Dentolean colorway, built to look sharp on your shelf and feel dependable in your hand.",
    bullets: [
      "Premium blue finish matched to Dentolean branding",
      "Textured brush head for everyday cleaning coverage",
      "Sculpted handle with a comfortable white thumb rest",
    ],
    image: "/assets/toothbrush-blue.png",
    swatch: "#0e2c44",
  },
  {
    name: "Soft Gray",
    label: "Classic",
    productTitle: "Soft Gray Toothbrush",
    intro:
      "A calm, minimal variant for anyone who likes a clean bathroom shelf and a quiet everyday routine.",
    bullets: [
      "Neutral gray body with a polished daily-use look",
      "Comfortable handle profile for steady brushing",
      "Easy to pair with modern bathroom accessories",
    ],
    image: "/assets/toothbrush-gray.png",
    swatch: "#757575",
  },
  {
    name: "Fresh Green",
    label: "Fresh",
    productTitle: "Fresh Green Toothbrush",
    intro:
      "A brighter colorway that brings a fresh, easy-to-identify feel to daily oral care.",
    bullets: [
      "Distinct green finish for quick family identification",
      "Soft visual character for morning and night routines",
      "Same Dentolean brush-head design in a fresh tone",
    ],
    image: "/assets/toothbrush-green.png",
    swatch: "#27783a",
  },
  {
    name: "Bloom Pink",
    label: "Soft",
    productTitle: "Bloom Pink Toothbrush",
    intro:
      "A warm, expressive variant with the same dependable Dentolean brushing experience.",
    bullets: [
      "Rich pink finish with a clean white thumb rest",
      "Designed for comfortable everyday grip",
      "A softer color choice without changing the function",
    ],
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
    src: "/assets/testimonial-demo.mp4",
  },
  {
    name: "Karan",
    title: "Grip and comfort",
    text: "A quick take on the handle and daily feel.",
    src: "/assets/testimonial-demo.mp4",
  },
  {
    name: "Meera",
    title: "Family colors",
    text: "How the variants help keep brushes organized.",
    src: "/assets/testimonial-demo.mp4",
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

type EnquiryFormProps = {
  source: "Contact section" | "Popup";
  onSuccess?: () => void;
};

type FormErrors = {
  name?: string;
  phone?: string;
  submit?: string;
};

function EnquiryForm({ source, onSuccess }: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">(
    "idle",
  );

  const validate = () => {
    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) {
      nextErrors.name = "Please enter your name.";
    } else if (/\d/.test(trimmedName)) {
      nextErrors.name = "Name cannot contain numbers.";
    }

    if (!/^\d{10}$/.test(trimmedPhone)) {
      nextErrors.phone = "Contact number must be exactly 10 digits.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    if (!googleSheetEndpoint) {
      setErrors({
        submit:
          "Google Sheet connection is not configured yet. Add NEXT_PUBLIC_GOOGLE_SCRIPT_URL.",
      });
      return;
    }

    setStatus("submitting");
    setErrors({});

    const payload = new URLSearchParams({
      name: name.trim(),
      phone: phone.trim(),
      message: message.trim(),
      source,
      submittedAt: new Date().toISOString(),
    });

    try {
      await fetch(googleSheetEndpoint, {
        method: "POST",
        mode: "no-cors",
        body: payload,
      });

      setName("");
      setPhone("");
      setMessage("");
      setStatus("success");
      window.alert("Enquiry submitted successfully.");
      onSuccess?.();
    } catch {
      setStatus("idle");
      setErrors({
        submit: "Could not submit the enquiry. Please try again.",
      });
    }
  };

  return (
    <form className="contact-form" noValidate onSubmit={handleSubmit}>
      <label>
        Name
        <input
          type="text"
          name="name"
          placeholder="Your name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          aria-invalid={Boolean(errors.name)}
        />
        {errors.name && <span className="field-error">{errors.name}</span>}
      </label>
      <label>
        Contact
        <input
          type="tel"
          inputMode="numeric"
          maxLength={10}
          name="phone"
          placeholder="10 digit number"
          value={phone}
          onChange={(event) =>
            setPhone(event.target.value.replace(/\D/g, "").slice(0, 10))
          }
          aria-invalid={Boolean(errors.phone)}
        />
        {errors.phone && <span className="field-error">{errors.phone}</span>}
      </label>
      <label>
        Message
        <textarea
          name="message"
          placeholder="I want to know more..."
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
      </label>
      {errors.submit && <p className="form-message error">{errors.submit}</p>}
      {status === "success" && (
        <p className="form-message success">Enquiry submitted successfully.</p>
      )}
      <button
        className="button secondary wide"
        disabled={status === "submitting"}
        type="submit"
      >
        {status === "submitting" ? "Submitting..." : "Submit Enquiry"}
      </button>
    </form>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);
  const [activeVariantIndex, setActiveVariantIndex] = useState(0);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [unmutedVideoIndex, setUnmutedVideoIndex] = useState<number | null>(
    null,
  );
  const [showInquiryPopup, setShowInquiryPopup] = useState(false);
  const [popupDismissed, setPopupDismissed] = useState(false);
  const productsRef = useRef<HTMLElement | null>(null);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const activeVariant = variants[activeVariantIndex];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveVariantIndex((current) => (current + 1) % variants.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) {
        return;
      }

      video.muted = unmutedVideoIndex !== index;

      if (index === activeVideoIndex) {
        void video.play().catch(() => undefined);
      } else {
        video.pause();
      }
    });
  }, [activeVideoIndex, unmutedVideoIndex]);

  useEffect(() => {
    const handleScroll = () => {
      if (popupDismissed || !productsRef.current) {
        return;
      }

      const productBounds = productsRef.current.getBoundingClientRect();

      if (productBounds.bottom <= window.innerHeight) {
        setShowInquiryPopup(true);
        setPopupDismissed(true);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [popupDismissed]);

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



      <section
        id="products"
        className="section-shell featured-product"
        ref={productsRef}
      >
        <div className="section-heading">
          <p className="eyebrow">Featured product</p>
          <h2>Dentolean {activeVariant.name}</h2>
          <p>{activeVariant.intro}</p>
        </div>

        <div className="product-panel">
          <div className="product-visual">
            <Image
              src={activeVariant.image}
              alt={`Dentolean ${activeVariant.name} toothbrush`}
              width={300}
              height={1224}
              key={activeVariant.image}
            />
          </div>

          <div className="product-info" key={activeVariant.name}>
            <div className="product-kicker">No checkout. Direct enquiry.</div>
            <h3>{activeVariant.productTitle}</h3>
            <p>{activeVariant.intro}</p>
            <ul className="check-list">
              {activeVariant.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <a className="button primary wide" href={whatsappUrl}>
              Enquire Now
            </a>
          </div>
        </div>

        <div className="variant-row" aria-label="Dentolean toothbrush colors">
          {variants.map((variant, index) => (
            <button
              className={
                activeVariantIndex === index
                  ? "variant-card active"
                  : "variant-card"
              }
              key={variant.name}
              type="button"
              onClick={() => setActiveVariantIndex(index)}
            >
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
            </button>
          ))}
        </div>
      </section>

      <section id="features" className="section-shell">
        <div className="section-heading">
          <p className="eyebrow">Product features</p>
          <h2>Designed for the way people actually brush.</h2>
        </div>
        <div className="feature-marquee" aria-label="Dentolean product features">
          <div className="feature-track">
            {[0, 1].map((group) => (
              <div
                className="feature-set"
                key={group}
                aria-hidden={group === 1}
              >
                {features.map((feature) => (
                  <article className="feature-card" key={feature.title}>
                    <span className="feature-mark" aria-hidden="true" />
                    <h3>{feature.title}</h3>
                    <p>{feature.text}</p>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>



      <section id="testimonials" className="section-shell testimonials">
        <div className="section-heading">
          <p className="eyebrow">Testimonials</p>
          <h2>Built for confidence before the first enquiry.</h2>
        </div>



        <div className="video-row" aria-label="Swipeable video testimonials">
          {videos.map((video, index) => (
            <article className="video-card" key={video.name}>
              <video
                loop
                muted={unmutedVideoIndex !== index}
                playsInline
                preload="metadata"
                ref={(element) => {
                  videoRefs.current[index] = element;
                }}
                src={video.src}
              />
              <button
                className="mute-button"
                type="button"
                aria-label={
                  unmutedVideoIndex === index
                    ? `Mute ${video.name}'s testimonial`
                    : `Unmute ${video.name}'s testimonial`
                }
                onClick={() =>
                  setUnmutedVideoIndex((current) => {
                    setActiveVideoIndex(index);
                    return current === index ? null : index;
                  })
                }
              >
                <Image
                  src={
                    unmutedVideoIndex === index
                      ? "/assets/sound-on-white.png"
                      : "/assets/sound-off-white.png"
                  }
                  alt=""
                  aria-hidden="true"
                  width={24}
                  height={24}
                  className="sound-icon"
                />
              </button>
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
        <EnquiryForm source="Contact section" />
      </section>

      {showInquiryPopup && (
        <div className="popup-backdrop" role="presentation">
          <section
            aria-labelledby="popup-title"
            aria-modal="true"
            className="inquiry-popup"
            role="dialog"
          >
            <button
              aria-label="Close enquiry form"
              className="popup-close"
              type="button"
              onClick={() => setShowInquiryPopup(false)}
            >
              x
            </button>
            <p className="eyebrow">Quick enquiry</p>
            <h2 id="popup-title">Want details about Dentolean?</h2>
            <p>
              Leave your contact number and we will help with product details
              and availability.
            </p>
            <EnquiryForm
              source="Popup"
              onSuccess={() => setShowInquiryPopup(false)}
            />
          </section>
        </div>
      )}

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

"use client";

import { useEffect, useState } from "react";
import { WhatsAppIcon } from "./footer-socials";
import { generalWhatsAppUrl } from "./whatsapp";

export default function FloatingContact() {
  const [visible, setVisible] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const footer = document.querySelector(".site-footer");
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting));
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const reveal = () => { timer = setTimeout(() => setVisible(true), 1000); };
    if (document.readyState === "complete") reveal();
    else window.addEventListener("load", reveal, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", reveal);
    };
  }, []);

  if (!visible) return null;

  return (
    <aside className="floating-contact" aria-label="Contact Aura" data-hidden={footerVisible} inert={footerVisible} aria-hidden={footerVisible}>
      <a className="floating-contact-whatsapp" href={generalWhatsAppUrl} target="_blank" rel="noopener noreferrer" aria-label="Message Aura on WhatsApp" title="Message on WhatsApp">
        <WhatsAppIcon />
        <span>WhatsApp</span>
      </a>
      <a className="floating-contact-call" href="tel:+94777682014" aria-label="Call Aura on 077 768 2014" title="Call 077 768 2014">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m7 3 3 5-2 2a15 15 0 0 0 6 6l2-2 5 3c0 3-2 4-4 4C10 21 3 14 3 7c0-2 1-4 4-4Z" /></svg>
        <span>Call us</span>
      </a>
      <a
        className="floating-contact-location"
        href="https://www.google.com/maps/search/?api=1&query=AURA+Family+Health+Care+Skin+Clinic+82+Sri+Rathanapala+Mawatha+Issadeen+town+Akuressa+Road+Matara+Sri+Lanka"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Find Aura on Google Maps"
        title="Open location in Google Maps"
      >
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
        <span>Location</span>
      </a>
    </aside>
  );
}

"use client";

import React from "react";

const Icon = ({ children }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

const InstagramIcon = () => (
  <Icon>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </Icon>
);

const YoutubeIcon = () => (
  <Icon>
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3z" />
  </Icon>
);

const WhatsAppIcon = () => (
  <Icon>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l4.9-1.3A10 10 0 1 0 12 2z" />
  </Icon>
);

const MailIcon = () => (
  <Icon>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </Icon>
);

const SiteFooter = () => {
  return (
    <footer id="main-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <h1 className="f-logo">SAMAR RATHORE</h1>
          <p className="f-desc">
            Samar doesn&apos;t just edit videos. <br />
            He crafts visual experiences.
          </p>
          <div className="f-socials">
            <a
              href="https://www.instagram.com/samar_x__01/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <InstagramIcon />
            </a>
            <a
              href="https://wa.me/917877175616?text=Hi%20Samar!%20I%20saw%20your%20portfolio%20and%20I'm%20interested%20in%20discussing%20a%20video%20editing%20project%20with%20you."
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              <WhatsAppIcon />
            </a>
            <a
              href="mailto:samarrathore174@gmail.com"
              aria-label="Email"
            >
              <MailIcon />
            </a>
          </div>
        </div>
        <div className="footer-links">
          <div className="f-col">
            <h3>EXPLORE</h3>
            <a href="#projects-section">Portfolio</a>
            <a href="#ventures">Why Choose Me</a>
            <a href="#contact-section">Get in touch</a>
          </div>
          <div className="f-col">
            <h3>CONTACT</h3>
            <a href="mailto:samarrathore174@gmail.com">
              samarrathore174@gmail.com
            </a>
            <a
              href="https://wa.me/917877175616?text=Hi%20Samar!%20I%20saw%20your%20portfolio%20and%20I'm%20interested%20in%20discussing%20a%20video%20editing%20project%20with%20you."
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp: +91 78771 75616
            </a>
            <a
              href="https://www.instagram.com/samar_x__01/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram: @samar_x__01
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Samar Rathore. All rights reserved.</p>
        <p>Professional Video Editor — Jaipur, Rajasthan</p>
      </div>
    </footer>
  );
};

export default SiteFooter;

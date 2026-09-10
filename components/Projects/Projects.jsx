"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const PORTFOLIO = [
  {
    name: "Cinematic Reel Edit",
    href: "https://www.instagram.com/reel/DYu-_eiTuB8/",
    kind: "Instagram",
  },
  {
    name: "Short-Form Content Edit",
    href: "https://www.instagram.com/reel/DZVcgYnzpqg/",
    kind: "Instagram",
  },
  {
    name: "Creative Visual Story",
    href: "https://www.instagram.com/reel/DZIsJ3_z4IL/",
    kind: "Instagram",
  },
  {
    name: "Brand Promo Edit",
    href: "https://www.instagram.com/reel/DUseR3bCdI9/",
    kind: "Instagram",
  },
  {
    name: "Engaging Reels Edit",
    href: "https://www.instagram.com/reel/DUphtHOjsrO/",
    kind: "Instagram",
  },
];

const WHY_CHOOSE = [
  {
    name: "Cinematic Quality Edits",
    role: null,
    href: null,
    kind: "Quality",
    note:
      "Every video is crafted with film-grade color grading, seamless transitions, and professional polish that makes your content stand out.",
  },
  {
    name: "Quick Turnaround Time",
    role: null,
    href: null,
    kind: "Speed",
    note:
      "Fast delivery without compromising quality. Your content goes live when it matters most, keeping your audience engaged consistently.",
  },
  {
    name: "Creative Storytelling",
    role: null,
    href: null,
    kind: "Creative",
    note:
      "Not just cuts and transitions — every edit tells a compelling visual story that hooks viewers from the first second to the last.",
  },
  {
    name: "Client-First Approach",
    role: null,
    href: null,
    kind: "Trust",
    note:
      "Your vision drives the edit. Unlimited revisions, clear communication, and a collaborative process until you're 100% satisfied.",
  },
];

const ArrowIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="100%"
    height="100%"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

const Row = ({ item, index }) => {
  const hasLink = Boolean(item.href);
  const Wrapper = hasLink ? "a" : "div";
  const wrapperProps = hasLink
    ? { href: item.href, target: "_blank", rel: "noreferrer" }
    : {};

  return (
    <li className="pj-row">
      <Wrapper
        className={`pj-link${hasLink ? "" : " pj-link--static"}`}
        {...wrapperProps}
      >
        <span className="pj-num">{String(index + 1).padStart(2, "0")}</span>
        <div className="pj-meta">
          <span className="pj-name">{item.name}</span>
          {item.role && <span className="pj-role">{item.role}</span>}
          {item.note && <span className="pj-note">{item.note}</span>}
        </div>
        <span className="pj-kind">{item.kind}</span>
        <span className="pj-arrow" aria-hidden="true">
          {hasLink ? <ArrowIcon /> : <span className="pj-dot">•</span>}
        </span>
      </Wrapper>
    </li>
  );
};

const Projects = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const rows = sectionRef.current.querySelectorAll(".pj-row");
      gsap.from(rows, {
        opacity: 0,
        y: 60,
        duration: 0.9,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      const titles = sectionRef.current.querySelectorAll(".pj-title");
      gsap.from(titles, {
        opacity: 0,
        y: 40,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects-section" ref={sectionRef}>
      <div className="pj-head">
        <span className="pj-label">PORTFOLIO</span>
        <h2 className="pj-title">my work</h2>
      </div>

      <ul className="pj-list">
        {PORTFOLIO.map((p, i) => (
          <Row key={p.name} item={p} index={i} />
        ))}
      </ul>

      <div id="ventures" className="pj-head pj-head--secondary">
        <span className="pj-label">WHY HIRE ME</span>
        <h2 className="pj-title">why choose me</h2>
      </div>

      <ul className="pj-list">
        {WHY_CHOOSE.map((v, i) => (
          <Row key={v.name} item={v} index={i} />
        ))}
      </ul>
    </section>
  );
};

export default Projects;

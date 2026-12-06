"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Github, Linkedin, MapPin } from "lucide-react";
import { portfolio } from "@/data/portfolio";

export default function Hero() {
  const parts = portfolio.name.trim().split(/\s+/);
  const firstName = parts[0];
  const surname = parts.slice(1).join(" ");

  return (
    <section className="hero-section" id="home">
      <div className="hero-grid" />
      <div className="hero-glow" />
      <div className="hero-inner">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
        >
          <div className="availability"><span className="pulse-dot" />{portfolio.availability}</div>
          <p className="hero-pretitle">Hi, I&apos;m</p>
          <h1>
            <span className="name-line"><span className="name-accent">{firstName}</span>{" "}{surname}</span>
          </h1>
          <h2>{portfolio.roleLine}</h2>
          <p className="hero-description">{portfolio.intro}</p>
          <div className="hero-location"><MapPin size={15} />{portfolio.location}</div>
          <div className="hero-buttons">
            <a className="button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
            <a className="button-ghost" href="#contact">Let&apos;s connect <ArrowDown size={16} /></a>
          </div>
          <div className="hero-socials">
            {portfolio.socials.map((item) => (
              <a key={item.name} href={item.url} target="_blank" rel="noreferrer" aria-label={item.name}>
                {item.name === "GitHub" ? <Github size={18} /> : <Linkedin size={18} />}
                {item.name}
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.12 }}
        >
          <div className="visual-orbit orbit-a" />
          <div className="visual-orbit orbit-b" />
          <div className="portrait-card">
            <div className="portrait-topline"><span>PORTFOLIO / 2026</span><span>01 — 03</span></div>
            <div className="monogram">H<span>P</span></div>
            <div className="portrait-bottom">
              <span>BUILDING WHAT&apos;S NEXT</span>
              <span className="portrait-cross">✳</span>
            </div>
          </div>
          <div className="floating-chip chip-top"><span className="chip-dot" /> Full-Stack</div>
          <div className="floating-chip chip-bottom">AI <span>+</span> AGENTS</div>
          <div className="visual-index">HP — DEVELOPER PORTFOLIO</div>
        </motion.div>
      </div>

      <div className="stats-row">
        {portfolio.stats.map((stat, i) => (
          <div className="stat-item" key={stat.label}>
            <span className="stat-index">0{i + 1}</span>
            <strong>{stat.value}</strong>
            <span className="stat-label">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import { Download, Menu, X, ArrowUpRight, Sun, Moon } from "lucide-react";
import { portfolio } from "@/data/portfolio";

const links = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Journey", "#journey"],
  ["Contact", "#contact"]
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    const isDark = savedTheme !== "light";
    setDark(isDark);
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
  }, []);

  const toggleTheme = () => {
    const nextDark = !dark;
    setDark(nextDark);
    document.documentElement.dataset.theme = nextDark ? "dark" : "light";
    window.localStorage.setItem("portfolio-theme", nextDark ? "dark" : "light");
  };

  return (
    <header className="site-nav">
      <div className="nav-inner">
        <a href="#home" className="brand" aria-label="HP home">
          <span>H</span>P
        </a>

        <nav className={open ? "nav-links nav-links-open" : "nav-links"}>
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button className="theme-toggle" onClick={toggleTheme} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} title={dark ? "Switch to light theme" : "Switch to dark theme"}>
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a className="resume-button" href={portfolio.resumeUrl} download>
            <Download size={15} />
            <span>Resume</span>
          </a>
          <a className="nav-contact" href="#contact" aria-label="Contact">
            <ArrowUpRight size={17} />
          </a>
          <button
            className="mobile-toggle"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  );
}

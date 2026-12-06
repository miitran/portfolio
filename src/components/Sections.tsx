"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Cpu, Database, GraduationCap, Layers3, Sparkles, Trophy, Workflow } from "lucide-react";
import { portfolio } from "@/data/portfolio";

const icons = [Code2, Database, Cpu, Workflow, Layers3, Sparkles];

function SectionTitle({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="section-heading">
      <div>
        <p className="section-eyebrow">{eyebrow}</p>
        <h2>{title}<span>.</span></h2>
      </div>
      <p className="section-description">{description}</p>
    </div>
  );
}

export default function Sections() {
  return (
    <>
      <section className="content-section about-section" id="about">
        <SectionTitle eyebrow="A LITTLE ABOUT ME" title="Beyond the code" description="Curiosity-led development, thoughtful engineering, and a constant drive to learn." />
        <div className="about-layout">
          <div className="about-copy panel">
            <span className="panel-label">01 / INTRODUCTION</span>
            <h3>Building useful things with <em>technology.</em></h3>
            <p>{portfolio.about}</p>
            <div className="about-note"><span className="note-mark">✳</span><span>Currently exploring the intersection of full-stack engineering, AI/ML, and agentic systems.</span></div>
          </div>
          <div className="about-side">
            <div className="mini-panel panel"><span className="panel-label">CURRENT FOCUS</span><strong>Full-Stack + Agentic AI</strong><p>From interface to API, from LLM workflows to usable products.</p></div>
            <div className="mini-panel accent-panel"><span className="panel-label">MY APPROACH</span><strong>Learn. Build. Iterate.</strong><p>Practical projects, consistent problem solving, and continuous improvement.</p></div>
          </div>
        </div>
      </section>

      <section className="content-section skills-section" id="skills">
        <SectionTitle eyebrow="MY TOOLKIT" title="Skills & technologies" description="Tools and technologies I use while building, experimenting, and solving problems." />
        <div className="skills-grid">
          {portfolio.skills.map((skill, i) => {
            const Icon = icons[i % icons.length];
            return <motion.article className="skill-card panel" key={skill.title} whileHover={{ y: -5 }}>
              <div className="skill-card-top"><span>0{i + 1}</span><Icon size={21} /></div>
              <h3>{skill.title}</h3>
              <div className="tag-list">{skill.items.map((item) => <span key={item}>{item}</span>)}</div>
            </motion.article>;
          })}
        </div>
      </section>

      <section className="content-section projects-section" id="projects">
        <SectionTitle eyebrow="SELECTED WORK" title="Projects in focus" description="A selection of projects that reflect my interests in product engineering, connected systems, and applied AI." />
        <div className="projects-grid">
          {portfolio.projects.map((project, i) => (
            <motion.article className="project-card panel" key={project.number} whileHover={{ y: -5 }}>
              <div className={`project-visual project-visual-${i + 1}`}>
                <span className="project-number">{project.number} / 03</span>
                <span className="project-glyph">{["◈", "⌁", "✳"][i]}</span>
                <span className="project-category">{project.category}</span>
              </div>
              <div className="project-body">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <div className="project-actions">
                  {project.github ? <a href={project.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a> : <span className="link-placeholder">Add GitHub link in portfolio.ts</span>}
                  {project.live ? <a href={project.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15} /></a> : null}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="content-section journey-section" id="journey">
        <SectionTitle eyebrow="THE JOURNEY SO FAR" title="Education & highlights" description="Academic foundations, milestones, and experiences shaping my development journey." />
        <div className="journey-layout">
          <div className="panel journey-panel">
            <div className="panel-heading"><GraduationCap size={21} /><h3>Education</h3></div>
            {portfolio.education.map((item) => <div className="timeline-entry" key={item.title}>
              <span>{item.period}</span><h4>{item.title}</h4><p>{item.institution}</p><small>{item.location}</small>
            </div>)}
          </div>
          <div className="panel journey-panel">
            <div className="panel-heading"><Trophy size={21} /><h3>Highlights</h3></div>
            {portfolio.highlights.map((item) => <div className="highlight-entry" key={item.title}>
              <span className="highlight-star">✳</span><div><h4>{item.title}</h4><p>{item.description}</p></div>
            </div>)}
          </div>
        </div>
      </section>

      <section className="content-section profiles-section">
        <SectionTitle eyebrow="KEEP IN TOUCH" title="Find me online" description="Connect with me or explore my code and problem-solving profiles." />
        <div className="profile-links panel">
          {portfolio.codingProfiles.map((profile) => <a key={profile.name} href={profile.url} target="_blank" rel="noreferrer">{profile.name}<ArrowUpRight size={16} /></a>)}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-inner">
          <div><p className="section-eyebrow">HAVE A PROJECT IN MIND?</p><h2>Let&apos;s build something<br /><em>meaningful.</em></h2><p className="contact-description">I&apos;m open to learning opportunities, internships, collaborations, and conversations around technology.</p></div>
          <div className="contact-action"><a className="button-primary" href={`mailto:${portfolio.email}`}>Say Hello👋 <ArrowUpRight size={17} /></a><a className="email-link" href={`mailto:${portfolio.email}`}>{portfolio.email}</a></div>
        </div>
      </section>

      <footer className="footer"><a href="#home" className="footer-brand">HP</a><span>Designed & built with curiosity · © {new Date().getFullYear()} {portfolio.name}</span><a href="#home">Back to top ↑</a></footer>
    </>
  );
}

"use client";

import { FormEvent, useEffect, useState } from "react";
import { Language, Project, SiteContent, uiCopy } from "@/lib/content";

const Icon = ({ name }: { name: "arrow" | "download" | "sun" | "moon" | "menu" | "close" }) => {
  const paths = {
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
    download: <><path d="M12 3v12m0 0 5-5m-5 5-5-5M4 19h16" /></>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></>,
    moon: <path d="M20 15.2A8 8 0 0 1 8.8 4 8.5 8.5 0 1 0 20 15.2Z" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
};

export default function PortfolioClient({ initialContent }: { initialContent: SiteContent }) {
  const [content, setContent] = useState(initialContent);
  const [lang, setLang] = useState<Language>("en");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);
  const [formState, setFormState] = useState<"idle" | "sending" | "sent">("idle");
  const t = uiCopy[lang];

  useEffect(() => {
    const saved = localStorage.getItem("portfolio-theme") as "dark" | "light" | null;
    setTheme(saved ?? (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"));
    fetch("/api/content").then((r) => r.ok ? r.json() : null).then((data) => data && setContent(data)).catch(() => undefined);
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")), { threshold: .12 });
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem("portfolio-theme", theme); }, [theme]);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const published = content.projects.filter((p) => p.status === "published");
  const upcoming = content.projects.filter((p) => p.status === "upcoming");
  const navIds = ["about", "skills", "projects", "education", "contact"];

  async function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setFormState("sending");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(Object.fromEntries(form)) }).catch(() => null);
    if (response?.ok) { setFormState("sent"); event.currentTarget.reset(); } else setFormState("idle");
  }

  return <main>
    <div className="scroll-line" />
    <header className="site-header">
      <a href="#home" className="brand">AM<span>.</span></a>
      <nav className={menuOpen ? "open" : ""} aria-label="Main navigation">{t.nav.map((label, index) => <a key={label} href={`#${navIds[index]}`} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>
      <div className="header-actions">
        <button className="compact-control" onClick={() => setLang(lang === "en" ? "de" : "en")} aria-label={t.language}><b>{lang.toUpperCase()}</b><span>{lang === "en" ? "DE" : "EN"}</span></button>
        <button className="icon-button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={t.theme}><Icon name={theme === "dark" ? "sun" : "moon"} /></button>
        <a className="header-cv" href="/api/cv"><Icon name="download" />{t.download}</a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu"><Icon name={menuOpen ? "close" : "menu"} /></button>
      </div>
    </header>

    <section id="home" className="hero section-wrap">
      <div className="hero-copy reveal is-visible"><p className="availability"><i />{content.profile.availability[lang]}</p><p className="eyebrow">{content.profile.eyebrow[lang]}</p><h1><span>Hello, I’m</span>{content.profile.name}.</h1><p className="hero-intro">{content.profile.intro[lang]}</p><div className="hero-actions"><a className="primary-button" href="#projects">{t.viewProjects}<Icon name="arrow" /></a><a className="text-link" href="/api/cv">{t.download}<Icon name="download" /></a></div><div className="hero-socials"><a href={content.socials.github}>GitHub ↗</a><a href={content.socials.linkedin}>LinkedIn ↗</a><a href={`mailto:${content.profile.email}`}>Email ↗</a></div></div>
      <SkillOrbit skills={content.skills} lang={lang} hint={t.ringHint} />
    </section>

    <section id="about" className="section-wrap split-section reveal"><div><p className="section-index">01 / {t.about}</p><h2>{t.aboutLead}</h2></div><div className="about-copy"><p>{content.profile.about[lang]}</p><div className="mini-stats"><div><strong>25+</strong><span>ECTS</span></div><div><strong>{content.skills.length}</strong><span>{t.skills}</span></div><div><strong>{published.length}</strong><span>{t.projects}</span></div></div></div></section>

    <section id="skills" className="section-wrap section-block reveal"><div className="section-heading"><div><p className="section-index">02 / {t.skills}</p><h2>{t.skillsLead}</h2></div><p>Linux · Docker · Cloud · CI/CD · Automation</p></div><div className="skills-grid">{content.skills.map((skill, index) => <article key={skill.id}><span>0{index + 1}</span><div className="skill-mark">{skill.short}</div><h3>{skill.name}</h3><p>{skill.detail[lang]}</p></article>)}</div></section>

    <section id="projects" className="section-wrap section-block reveal"><div className="section-heading"><div><p className="section-index">03 / {t.projects}</p><h2>{t.projectsLead}</h2></div><span className="count">0{published.length}</span></div><div className="project-grid">{published.map((project, index) => <ProjectCard project={project} index={index} lang={lang} detailsLabel={t.details} onOpen={() => setSelected(project)} key={project.id} />)}</div></section>

    <section className="upcoming-band reveal"><div className="section-wrap"><div className="section-heading"><div><p className="section-index">04 / {t.upcoming}</p><h2>{t.upcomingLead}</h2></div><span className="status-dot"><i />{t.current}</span></div><div className="upcoming-grid">{upcoming.map((project) => <article key={project.id}><div><span>{t.planned}</span><b>{project.progress}%</b></div><h3>{project.title[lang]}</h3><p>{project.summary[lang]}</p><div className="progress"><i style={{ width: `${project.progress}%` }} /></div><div className="tag-row">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div></article>)}</div></div></section>

    <section id="education" className="section-wrap section-block reveal"><div className="section-heading"><div><p className="section-index">05 / {t.education}</p><h2>{t.education}</h2></div></div><div className="timeline">{content.education.map((item, index) => <article key={item.id}><div className="timeline-pin"><i />0{index + 1}</div><div><span>{item.period}</span><h3>{item.degree[lang]}</h3><strong>{item.school}</strong><p>{item.detail[lang]}</p></div></article>)}</div></section>

    <section id="contact" className="contact-section reveal"><div className="section-wrap contact-grid"><div><p className="section-index">06 / {t.nav[4]}</p><h2>{t.contact}</h2><p>{t.contactLead}</p><a href={`mailto:${content.profile.email}`}>{content.profile.email} ↗</a><span>{content.profile.location}</span></div><form onSubmit={submitContact}><label>{t.name}<input name="name" required /></label><label>{t.email}<input name="email" type="email" required /></label><label>{t.message}<textarea name="message" rows={4} required /></label><button className="primary-button" disabled={formState === "sending"}>{formState === "sending" ? t.sending : formState === "sent" ? t.sent : t.send}<Icon name="arrow" /></button></form></div></section>

    <footer className="section-wrap"><a href="#home" className="brand">AM<span>.</span></a><p>Designed & built by Abdullah Al Mamun</p><a href="/admin">{t.admin} ↗</a></footer>

    {selected && <div className="modal-backdrop" role="presentation" onMouseDown={() => setSelected(null)}><article className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-title" onMouseDown={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)} aria-label={t.close}><Icon name="close" /></button><p className="section-index">CASE STUDY / {selected.tech[0]}</p><h2 id="project-title">{selected.title[lang]}</h2><p>{selected.details[lang]}</p><div className="pipeline"><span>Code</span><i>→</i><span>Build</span><i>→</i><span>Test</span><i>→</i><span>Deploy</span></div><div className="tag-row">{selected.tech.map((tech) => <span key={tech}>{tech}</span>)}</div></article></div>}
  </main>;
}

function SkillOrbit({ skills, lang, hint }: { skills: SiteContent["skills"]; lang: Language; hint: string }) {
  return <div className="skills-orbit reveal is-visible" aria-label="Animated skills"><div className="orbit-rings"><i /><i /><i /></div><div className="orbit-center"><span>&gt;_</span><small>DEVOPS</small></div><div className="ring-rotator">{skills.map((skill, index) => <div className="ring-item" style={{ "--angle": `${index * (360 / skills.length)}deg` } as React.CSSProperties} key={skill.id}><span title={`${skill.name}: ${skill.detail[lang]}`}><b>{skill.short}</b><small>{skill.name}</small></span></div>)}</div><p>{hint}</p></div>;
}

function ProjectCard({ project, index, lang, detailsLabel, onOpen }: { project: Project; index: number; lang: Language; detailsLabel: string; onOpen: () => void }) {
  return <article className={project.featured ? "featured" : ""}><div className="project-top"><span>0{index + 1}</span><div className="project-glyph"><i /><i /><i /></div></div><div><h3>{project.title[lang]}</h3><p>{project.summary[lang]}</p><div className="tag-row">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div></div><button onClick={onOpen}>{detailsLabel}<Icon name="arrow" /></button></article>;
}

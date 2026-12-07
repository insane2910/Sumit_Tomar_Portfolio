"use client";

import { useState } from "react";

type Project = {
  num: string;
  title: string;
  category: "Android" | "Web";
  stack: string[];
  description: string;
  outcome: string;
  visual: string;
};

const projects: Project[] = [
  {
    num: "01",
    title: "Alertify",
    category: "Android",
    stack: ["Kotlin", "Jetpack Compose", "Firebase", "MVVM"],
    description: "A crowd safety app built around fast, reliable communication between people on the ground and administrators.",
    outcome: "Event-driven alerts for emergencies, crowd density, weather, and system updates. Includes live map tracking, one-tap SOS calls and SMS, and an admin dashboard.",
    visual: "alertify",
  },
  {
    num: "02",
    title: "Med-Assist",
    category: "Web",
    stack: ["React", "Django", "MySQL", "REST API"],
    description: "A healthcare platform that brings doctors, patients, and administrators into one straightforward workflow.",
    outcome: "Searchable doctor directory, prescription management, role-based access, and email notifications for prescription updates.",
    visual: "medassist",
  },
  {
    num: "03",
    title: "School Management System",
    category: "Web",
    stack: ["React", "Django", "MySQL"],
    description: "A multi-role platform for the day-to-day academic workflows of students, teachers, and administrators.",
    outcome: "Reusable role-based views backed by structured data models and REST endpoints.",
    visual: "school",
  },
  {
    num: "04",
    title: "Seven Shades",
    category: "Web",
    stack: ["React", "Django", "MySQL"],
    description: "A complete e-commerce experience built end-to-end, from product discovery through checkout.",
    outcome: "Product browsing, cart management, and a connected checkout flow.",
    visual: "shop",
  },
];

const filters = ["All", "Android", "Web"] as const;
type Filter = (typeof filters)[number];
const resumeUrl = "/Sumit_Tomar_Portfolio/Sumit-Singh-Tomar-Resume.pdf";

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState<Filter>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const shownProjects = filter === "All" ? projects : projects.filter((project) => project.category === filter);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <nav className="nav shell" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Sumit Tomar home">sumit<span> / ST</span></a>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#work" onClick={closeMenu}>Projects</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </div>
        <a className="nav-resume" href={resumeUrl} download>Resume <Arrow /></a>
        <button className="menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}><i></i><i></i></button>
      </nav>

      <section className="hero shell" id="top">
        <div className="hero-content">
          <div className="eyebrow"><span className="pulse"></span> SOFTWARE ENGINEER <span className="eyebrow-divider">/</span> OPEN TO OPPORTUNITIES</div>
          <h1>Building software<br />for a world that<br /><em>depends on it.</em></h1>
          <p className="hero-summary">I&apos;m Sumit Singh Tomar: Android developer and software engineer working across product engineering and production cloud operations.</p>
          <div className="hero-actions">
            <a className="button button-light" href="#work">Explore projects <span>↓</span></a>
            <a className="button button-outline" href={resumeUrl} download>Download résumé <Arrow /></a>
          </div>
          <div className="hero-contact"><a href="mailto:sumittomar68793@gmail.com">sumittomar68793@gmail.com</a><span>Gwalior, India · IST</span></div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-grid"></div>
          <div className="art-orbit orbit-one"></div><div className="art-orbit orbit-two"></div>
          <div className="code-card"><div className="code-dots"><i></i><i></i><i></i><span>system.status</span></div><div className="code-lines"><span><b>01</b> reliability <i>→</i></span><span><b>02</b> thoughtful code <i>→</i></span><span><b>03</b> real impact <i>→</i></span></div><div className="code-status"><i></i> SYSTEMS OPERATIONAL</div></div>
          <div className="art-badge">8.92<br /><small>CGPA</small></div>
        </div>
        <a className="hero-scroll" href="#about"><span></span> SCROLL TO EXPLORE</a>
      </section>

      <section className="intro shell" id="about">
        <p className="section-kicker"><span>01</span> ABOUT</p>
        <div className="intro-grid">
          <h2>Good engineering makes complex things feel <em>simple.</em></h2>
          <div className="intro-copy"><p>My work sits between building software and keeping systems dependable. At LTIMindtree, I support Microsoft production capacity operations. Alongside that, I build Android and web projects from idea to implementation.</p><p>I graduated top of my Mathematics &amp; Computing branch, and I bring that same curiosity to every system I work on.</p><a className="text-link" href="#contact">Let&apos;s connect <Arrow /></a></div>
        </div>
        <div className="stats">
          <div><strong>8.92</strong><span>CGPA · ranked #1<br />in branch</span></div>
          <div><strong>04</strong><span>Personal projects<br />built end-to-end</span></div>
          <div><strong>100+</strong><span>DSA problems<br />solved</span></div>
          <div><strong>300+</strong><span>GDSC community<br />members reached</span></div>
        </div>
        <div className="skill-section">
          <div><p className="section-kicker"><span>TOOLKIT</span></p><h3>Technologies I work with</h3></div>
          <div className="skill-groups">
            <div><span>Mobile</span><p>Kotlin · Java · Android · Jetpack Compose · MVVM · Room · Retrofit</p></div>
            <div><span>Web</span><p>React · Django · JavaScript · HTML · CSS · REST APIs</p></div>
            <div><span>Data &amp; operations</span><p>MySQL · Firebase · Microsoft Capacity Operations · Infrastructure Monitoring</p></div>
          </div>
        </div>
      </section>

      <section className="experience shell" id="experience">
        <div className="experience-title"><p className="section-kicker"><span>02</span> EXPERIENCE</p><p className="experience-note">Production systems · Infrastructure data · Reliability</p></div>
        <article className="experience-card">
          <div className="experience-date">DEC 2025 — PRESENT</div>
          <div className="experience-role"><h3>Software Engineer</h3><p>LTIMindtree <span>·</span> Microsoft Capacity Operations</p><div className="experience-tags"><span>Production engineering</span><span>Operational data</span></div></div>
          <div className="experience-description"><p>Analyze live resource utilization, capacity thresholds, and performance signals across Microsoft production servers and datacenters. Turn operational telemetry into clear capacity and reliability insights.</p><p>Investigate alert patterns and infrastructure anomalies, identify potential service risks, and coordinate timely incident escalation in an enterprise production environment.</p></div>
          <span className="experience-mark">SYSTEMS · SIGNALS · RELIABILITY</span>
        </article>
        <div className="education-row"><span>EDUCATION</span><p><strong>B.Tech, Mathematics &amp; Computing</strong> · Madhav Institute of Technology and Science, Gwalior</p><p>2021 — 2025 <b>·</b> CGPA 8.92 <b>·</b> Rank 1</p></div>
      </section>

      <section className="work shell" id="work">
        <div className="work-heading"><div><p className="section-kicker"><span>03</span> SELECTED PROJECTS</p><h2>Built with purpose.<br /><em>Made to be useful.</em></h2></div><p>Personal projects, developed end-to-end.</p></div>
        <div className="project-toolbar"><div className="project-filters" aria-label="Filter projects">
          {filters.map((item) => <button key={item} onClick={() => setFilter(item)} className={filter === item ? "active" : ""} aria-pressed={filter === item}>{item}<span>{item === "All" ? "04" : item === "Android" ? "01" : "03"}</span></button>)}
        </div><span className="project-count">SHOWING {String(shownProjects.length).padStart(2, "0")} PROJECTS</span></div>
        <div className="projects">
          {shownProjects.map((project) => <article className="project" key={project.num}>
            <div className={`project-visual project-${project.visual}`} aria-hidden="true">
              <span className="project-num">PROJECT / {project.num}</span>
              {project.visual === "alertify" && <><div className="alert-map"><div className="map-road road-a"></div><div className="map-road road-b"></div><div className="map-road road-c"></div><i className="map-pin pin-a"></i><i className="map-pin pin-b"></i><i className="map-pin pin-c"></i><div className="map-radius"></div></div><div className="alert-card"><span className="alert-live"><i></i> LIVE ALERT</span><strong>High crowd density</strong><small>Sector 04 · 2 min ago</small></div><div className="sos-badge">SOS <b>!</b></div></>}
              {project.visual === "medassist" && <><div className="web-window"><div className="window-bar"><i></i><i></i><i></i><span>med-assist / doctors</span></div><div className="web-content"><small>YOUR CARE, CONNECTED</small><b>Find the right<br />doctor for you.</b><div className="doctor-row"><i>DR</i><span><b>Dr. Ananya Sharma</b><small>Cardiology · 4.9 ★</small></span><strong>Book</strong></div><div className="doctor-row"><i>DR</i><span><b>Dr. Rohan Mehta</b><small>General care · 4.8 ★</small></span><strong>Book</strong></div></div></div></>}
              {project.visual === "school" && <><div className="school-panel"><div className="panel-sidebar"><b>SM.</b><i></i><i></i><i></i></div><div className="panel-main"><small>MONDAY, 9:41 AM</small><b>Good morning, Aarav</b><span>Your classes at a glance</span><div className="class-cards"><i>MATHEMATICS<em>09:30</em></i><i>COMPUTER SCIENCE<em>11:00</em></i><i>PHYSICS<em>01:30</em></i></div></div></div></>}
              {project.visual === "shop" && <><div className="shop-art"><div className="shop-shape shape-left"></div><div className="shop-shape shape-right"></div><div className="shop-label">SEVEN<br />SHADES</div><div className="shop-product">SS</div><span className="shop-caption">A little color<br />for every day.</span></div></>}
            </div>
            <div className="project-meta"><div className="project-category">{project.category} <span>·</span> {project.stack.slice(0, 2).join(" · ")}</div><h3>{project.title}</h3><p>{project.description}</p><div className="project-bottom"><div className="project-tags">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div><button className="case-link" onClick={() => setSelectedProject(project)} aria-label={`Read about ${project.title}`}>Details <Arrow /></button></div></div>
          </article>)}
        </div>
      </section>

      <section className="achievement shell">
        <p className="section-kicker"><span>04</span> BEYOND THE CODE</p>
        <div className="achievement-grid"><div><strong>01</strong><p>Published research on ethical implications of NLP, reinforcement learning, and the future of AGI.</p><span>RESEARCH</span></div><div><strong>02</strong><p>Advanced to Round 2 of the Tata Imagination Challenge and Flipkart GRID 2.0.</p><span>COMPETITIONS</span></div><div><strong>03</strong><p>Led digital outreach for Google Developer Student Clubs at MITS, helping grow the community to 300+.</p><span>COMMUNITY</span></div></div>
      </section>

      <section className="contact shell" id="contact">
        <p className="section-kicker"><span>05</span> GET IN TOUCH</p>
        <h2>Let&apos;s build something <em>reliable.</em></h2>
        <p className="contact-summary">Open to software engineering and cloud engineering opportunities.</p>
        <div className="contact-actions"><a className="button button-light" href="mailto:sumittomar68793@gmail.com">Email me <Arrow /></a><a className="button button-dark-outline" href="tel:+917610689999">Call +91 76106 89999 <Arrow /></a></div>
        <div className="contact-email">sumittomar68793@gmail.com</div>
      </section>

      <footer className="shell"><span>© 2026 Sumit Singh Tomar</span><div><a href="mailto:sumittomar68793@gmail.com">Email</a><a href="tel:+917610689999">Phone</a><a href={resumeUrl} download>Résumé</a></div><a href="#top">Back to top ↑</a></footer>

      {selectedProject && <div className="modal-backdrop" onClick={() => setSelectedProject(null)}>
        <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(event) => event.stopPropagation()}>
          <button className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close project details">×</button>
          <p className="section-kicker">PROJECT / {selectedProject.num} · {selectedProject.category.toUpperCase()}</p>
          <h2 id="modal-title">{selectedProject.title}</h2>
          <p>{selectedProject.description}</p>
          <h3>What it does</h3><p>{selectedProject.outcome}</p>
          <div className="project-tags">{selectedProject.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
          <a className="text-link" href="mailto:sumittomar68793@gmail.com?subject=Project%20enquiry">Ask me about this project <Arrow /></a>
        </section>
      </div>}
    </main>
  );
}

import React from 'react';
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BriefcaseBusiness, Code2,
  Database, Github, Linkedin, Mail, Menu, X, Layers3, Server, Cloud,
  ExternalLink, Download, MapPin, CheckCircle2
} from "lucide-react";

const profile = {
  name: "Puja Sharma",
  role: "Full Stack Software Developer",
  location: "Indore, India",
  email: "puja02sharma@gmail.com",
  linkedin: "https://www.linkedin.com/in/puja-sharma-a67820102/",
  github: "https://github.com/Puja2211",
  resume: "/uploads/Puja_Sharma_Resume.pdf",
};

const skills = [
  { title: "Frontend", icon: Code2, items: ["React.js", "JavaScript (ES6+)", "Redux", "Vue.js", "HTML5", "CSS3", " jQuery", "AJAX"] },
  { title: "Backend", icon: Server, items: ["Node.js", "Express.js", "PHP", "Laravel", "REST APIs", "MVC"] },
  { title: "Database", icon: Database, items: ["MySQL", "SQL Server", "Stored Procedures", "MongoDB (basic)"] },
  { title: "Cloud & Tools", icon: Cloud, items: ["AWS S3", "Lyve Cloud", "Azure Storage", "Git", "Postman", "VS Code", "Cursor", "Linux"] },
];

const experience = [
  {
    company: "Codiant Software Technologies",
    role: "Software Developer",
    period: "Jun 2023 – Aug 2026",
    description: "Contributed to web application development using Vue.js, Redux and Node.js, building reusable UI components and collaborating with cross-functional teams.",
    tags: ["Vue.js", "Redux", "Node.js"]
  },
  {
    company: "Yug TechnoSoft",
    role: "Software Developer",
    period: "Feb 2022 – Jun 2023",
    description: "Developed responsive interfaces with Laravel and Vue.js, integrated REST APIs, and worked with AWS and Azure cloud storage services.",
    tags: ["Laravel", "Vue.js", "REST APIs", "AWS", "Azure"]
  },
  {
    company: "Cyber Impulses Software Solutions",
    role: "Software Developer",
    period: "Jan 2019 – Jan 2022",
    description: "Built and maintained PHP/Laravel applications, developed RESTful services, integrated PayPal and Stripe payment gateways, and worked with MySQL.",
    tags: ["PHP", "Laravel", "MySQL", "PayPal", "Stripe"]
  }
];


const projects = [
  {
    number: "01",
    name: "UCPA",
    type: "Travel & Adventure",
    summary:
      "Adventure vacation booking platform supporting ski trips, solo travel, activity scheduling, and booking management.",
    stack: ["PHP", "Laravel", "MySQL", "JavaScript"],
    detail:
      "Developed a Laravel-based admin dashboard for content and booking management. Optimized activity scheduling and booking functionality to support adventure vacation workflows, including ski and solo trips. Maintained the MySQL database layer to ensure reliable data management and application functionality."
  },
  {
    number: "02",
    name: "Cosmetic Choice",
    type: "Web Application",
    summary:
      "Web application focused on delivering a user-friendly experience for cosmetic-related services and information.",
    stack: ["PHP", "Laravel", "MySQL", "JavaScript"],
    detail:
      "Contributed to application development and maintenance, working on frontend interfaces, backend functionality, and database operations. Supported feature implementation, API integration, debugging, and application improvements to maintain a smooth user experience."
  },
  {
    number: "03",
    name: "React Roof",
    type: "Web Application",
    summary:
      "Web application development focused on responsive frontend interfaces and interactive user experiences.",
    stack: ["React.js", "JavaScript", "HTML5", "CSS3"],
    detail:
      "Worked on frontend development using React.js and JavaScript, creating reusable UI components and responsive interfaces. Contributed to application functionality, component integration, debugging, and maintenance."
  },
  {
    number: "04",
    name: "Ton Trucking",
    type: "Logistics & Transportation",
    summary:
      "Logistics platform designed for load posting and transport quotation management.",
    stack: ["PHP", "Laravel", "MySQL", "JavaScript"],
    detail:
      "Developed Laravel-based admin and company panels to improve platform management efficiency. Designed relational database schemas in MySQL to support structured application data and logistics workflows. Contributed to backend functionality for load posting and transport quotation management."
  }
];


function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading">
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = [["About", "#about"], ["Skills", "#skills"], ["Experience", "#experience"], ["Projects", "#projects"], ["Contact", "#contact"]];
  const closeMenu = () => setMenuOpen(false);

  return <div className="site-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="header">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">P</span><span>Puja<span className="accent">.</span></span></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? "nav nav-open" : "nav"}>
        {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
      </nav>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <motion.div className="hero-copy" initial={{opacity:0, y:24}} animate={{opacity:1, y:0}} transition={{duration:.7}}>
          <div className="availability"><span className="pulse" /> OPEN TO THE RIGHT OPPORTUNITY</div>
          <p className="hero-kicker">HELLO, I'M {profile.name.toUpperCase()}</p>
          <h1>I build digital<br/><span className="gradient-text">experiences</span> that<br/>work beautifully.</h1>
          <p className="hero-description">A Full Stack Software Developer focused on building responsive web applications, dependable APIs and practical product experiences with React, Node.js, PHP and Laravel.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button button-ghost" href={profile.resume} download><Download size={17}/> Download resume</a>
          </div>
          <div className="hero-meta"><span><MapPin size={15}/> {profile.location}</span><span className="meta-divider"/><span>6+ years in software development</span></div>
        </motion.div>
        <motion.div className="hero-visual" initial={{opacity:0, scale:.94}} animate={{opacity:1, scale:1}} transition={{duration:.8, delay:.15}}>
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
          <div className="profile-card">
            <div className="profile-card-top"><span className="window-dots"><i/><i/><i/></span><span></span><span className="live-dot"/></div>
            <div className="avatar-monogram">PS</div>
            <h3>Puja Sharma</h3><p>Full Stack Developer</p>
            <div className="code-line"><span>const</span> focus = <b>"building useful things"</b>;</div>
            <div className="mini-stack"><span>React</span><span>Node.js</span><span>Laravel</span><span>MySQL</span></div>
          </div>
          <div className="float-chip chip-top"><Code2 size={16}/> Clean code</div>
          <div className="float-chip chip-bottom"><Layers3 size={16}/> Full stack thinking</div>
          <div className="hero-spark">✳</div>
        </motion.div>
      </section>

      <section className="trust-strip"><div><strong>6+</strong><span>Years of experience</span></div><div><strong>Full stack</strong><span>Frontend to backend</span></div><div><strong>API</strong><span>Integration & development</span></div><div><strong>Cloud</strong><span>Storage integrations</span></div></section>

      <section className="section-wrap section-block" id="about">
        <SectionHeading eyebrow="01 / ABOUT ME" title="Developer by craft."
        subtitle="Problem-solver by nature."  text="I enjoy turning requirements into reliable, easy-to-use software."/>
        <div className="about-grid">
          <div className="about-main"><p className="large-copy">I’m a software developer with <span className="accent">6+ years of experience</span> working across frontend and backend development.</p><p>My experience includes developing PHP and Laravel applications, building responsive interfaces with React and Vue, creating RESTful APIs, working with relational databases, and integrating third-party services such as PayPal and Stripe.</p><p>I value readable code, thoughtful user experiences, practical problem-solving and collaboration with product and engineering teams.</p></div>
          <div className="about-note"><div className="note-icon"><BriefcaseBusiness/></div><h3>What I bring</h3><ul><li><CheckCircle2/> End-to-end web application development</li><li><CheckCircle2/> Frontend and REST API integration</li><li><CheckCircle2/> Database-driven application features</li><li><CheckCircle2/> Payment and cloud storage integrations</li></ul></div>
        </div>
      </section>

      <section className="section-wrap section-block" id="skills">
        <SectionHeading eyebrow="02 / TOOLKIT" title="Technologies I work with" text="A practical toolkit spanning user interfaces, application logic, data and cloud services."/>
        <div className="skills-grid">{skills.map(({title, icon:Icon, items}) => <motion.article className="skill-card" key={title} whileHover={{y:-5}}><div className="skill-icon"><Icon/></div><h3>{title}</h3><div className="skill-tags">{items.map(item=><span key={item}>{item.trim()}</span>)}</div></motion.article>)}</div>
      </section>

      <section className="section-wrap section-block" id="experience">
        <SectionHeading eyebrow="03 / EXPERIENCE" title="Where I've made an impact" text="Selected professional experience. Employment dates and role titles should be checked against your final resume."/>
        <div className="timeline">{experience.map((job, i)=><article className="timeline-item" key={job.company}><div className="timeline-marker">{String(i+1).padStart(2,"0")}</div><div className="timeline-content"><div className="job-top"><div><h3>{job.company}</h3><p className="job-role">{job.role}</p></div><span className="job-period">{job.period}</span></div><p>{job.description}</p><div className="inline-tags">{job.tags.map(tag=><span key={tag}>{tag}</span>)}</div></div></article>)}</div>
      </section>

      <section className="section-wrap section-block" id="projects">
        <SectionHeading eyebrow="04 / SELECTED WORK" title="A few things I've worked on" text="A snapshot of project domains and technical work from my experience. Replace these summaries with approved, project-specific details before sharing publicly."/>
        <div className="projects-grid">{projects.map(project=><motion.article className="project-card" key={project.number} whileHover={{y:-6}}><div className="project-top"><span>{project.number} / CASE STUDY</span><span className="project-type">{project.type}</span></div><div className="project-art"><div className="art-window"><div className="art-bar"><i/><i/><i/></div><div className="art-content"><div className="art-sidebar"/><div className="art-main"><div className="art-line wide"/><div className="art-line"/><div className="art-panels"><i/><i/><i/></div><div className="art-line medium"/></div></div></div><span className="art-orb"/></div><h3>{project.name}</h3><p>{project.summary}</p><div className="project-stack">{project.stack.map(tag=><span key={tag}>{tag}</span>)}</div><details className="project-detail"><summary>What to add to this case study <ArrowUpRight size={14}/></summary><p>{project.detail}</p></details></motion.article>)}</div>
      </section>

      <section className="section-wrap section-block approach-section">
        <SectionHeading eyebrow="05 / HOW I WORK" title="From idea to implementation" text="A considered approach to delivering maintainable software."/>
        <div className="approach-grid"><div><span>01</span><h3>Understand</h3><p>Clarify the user need, requirements and constraints before choosing an implementation.</p></div><div><span>02</span><h3>Build</h3><p>Create responsive interfaces, application logic and API integrations with maintainability in mind.</p></div><div><span>03</span><h3>Validate</h3><p>Test key flows, investigate issues and refine the experience before release.</p></div><div><span>04</span><h3>Improve</h3><p>Learn from feedback and keep improving reliability, usability and code quality.</p></div></div>
      </section>

      <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><div><span className="eyebrow">06 / GET IN TOUCH</span><h2>Have a project<br/>in mind? <span className="gradient-text">Let's talk.</span></h2><p>I'm interested in software development opportunities and meaningful product challenges.</p></div><div className="contact-links"><a href={`mailto:${profile.email}`}><span><Mail/></span><div><small>Email me</small><strong>{profile.email}</strong></div><ArrowUpRight/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><span><Linkedin/></span><div><small>Connect on</small><strong>LinkedIn</strong></div><ArrowUpRight/></a><a href={profile.github} target="_blank" rel="noreferrer"><span><Github/></span><div><small>Explore my code</small><strong>GitHub</strong></div><ArrowUpRight/></a></div></div></section>
    </main>
    <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">P</span><span>Puja<span className="accent">.</span></span></a><p>Designed & built with care by Puja Sharma.</p><a href="#home" className="back-top">Back to top <ArrowUpRight size={14}/></a></footer>
  </div>;
}

export default App;
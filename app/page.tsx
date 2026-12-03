"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Github,
  Mail,
  Menu,
  X,
  ExternalLink,
  Layers3,
  Globe2,
  BriefcaseBusiness,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  Send,
} from "lucide-react";
import Image from "next/image";

const EMAIL = "tamilarasimurugeshanm@gmail.com";

const skills = [
  {
    title: "Frontend",
    items: ["React.js", "Next.js", "JavaScript (ES6+)", "HTML5", "CSS3"],
  },
  {
    title: "Styling & UI",
    items: ["Tailwind CSS", "Responsive Web Design", "Reusable UI Components"],
  },
  {
    title: "State Management",
    items: ["Redux", "Redux Toolkit", "RTK Query", "React Hooks"],
  },
  {
    title: "API & Tools",
    items: [
      "REST APIs",
      "GET / POST / PUT / DELETE",
      "Git",
      "GitHub",
      "Bitbucket",
      "VS Code",
      "Postman",
    ],
  },
];

const projects = [
  {
    number: "01",
    name: "Kavithai Kollab",
    type: "Tamil Poetry Platform",
    visual: "poetry",
    status: "Personal Project",
    description:
      "Developed a Tamil poetry platform where users can explore and search kavithaigal based on different emotions and themes such as love, nature, mother, friendship, and life.",
    tags: ["React.js", "JavaScript", "CSS", "Search Functionality"],
    accent: "cyan",
    points: [
      "Poetry search based on keywords and categories",
      "Kavithai collections organized by emotions and themes",
      "Responsive and user-friendly interface",
    ],
  },
  {
    number: "02",
    name: "Gaming Platform Development",
    type: "Professional Frontend Development",
    visual: "dashboard",
    status: "Professional Work",
    description:
      "Worked on developing responsive gaming platform interfaces with dynamic pages, wallet functionality, and API integrations. Focused on creating user-friendly interfaces and smooth frontend interactions.",
    tags: [
      "React.js",
      "Next.js",
      "JavaScript",
      "Redux Toolkit",
      "RTK Query",
      "Tailwind CSS",
      "REST API",
    ],
    accent: "violet",
    points: [
      "Developed responsive player-facing website interfaces",
      "Built deposit and withdrawal UI components",
      "Integrated REST APIs for wallet and application features",
      "Worked on reusable components and dynamic pages",
      "Handled state management using Redux Toolkit",
      "Configured and updated content through back-office CMS",
    ],
  },
];
const experience = [
  {
    role: "Frontend Developer",
    company: "Oxfyn Technologies",
    period: "October 2025 – Present",
    description:
      "Developed and maintained responsive web application interfaces using React.js, Next.js, JavaScript, HTML, CSS and Tailwind CSS.",
    highlights: [
      "Built responsive home pages, feature pages and multiple interface sections.",
      "Integrated REST APIs for user-facing features and CMS-driven content.",
      "Worked with Backoffice/CMS configurations and frontend integration.",
      "Created reusable UI components and improved layouts across desktop, tablet and mobile.",
      "Collaborated with the development team on feature enhancements, bug fixes and UI improvements.",
    ],
  },
];

function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
function ClickBurst() {
  const [bursts, setBursts] = useState<
    { id: number; x: number; y: number }[]
  >([]);
  const nextId = useRef(0);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      const id = nextId.current++;

      setBursts((current) => [
        ...current,
        { id, x: event.clientX, y: event.clientY },
      ]);
    };

    window.addEventListener("pointerdown", handlePointerDown);
    return () => window.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  return (
    <div className="click-burst-layer" aria-hidden="true">
      {bursts.map((burst) => (
        <span
          key={burst.id}
          className="click-burst"
          style={{ left: burst.x, top: burst.y }}
          onAnimationEnd={() =>
            setBursts((current) =>
              current.filter((item) => item.id !== burst.id),
            )
          }
        />
      ))}
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };
  const cursorRef = useRef<HTMLDivElement>(null);

useEffect(() => {
  const moveCursor = (event: PointerEvent) => {
    if (!cursorRef.current) return;

    cursorRef.current.style.left = `${event.clientX}px`;
    cursorRef.current.style.top = `${event.clientY}px`;
  };

  window.addEventListener("pointermove", moveCursor);

  return () => {
    window.removeEventListener("pointermove", moveCursor);
  };
}, []);


  return (
    <main>
         <ClickBurst />
      <div ref={cursorRef} className="cursor-effect" aria-hidden="true">
  <span className="cursor-effect-dot" />
  <span className="cursor-effect-ring" />
</div>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="site-header">
        <a
          className="brand"
          href="#home"
          onClick={closeMenu}
          aria-label="Tamilarasi home"
        >
          <span className="brand-mark">
            T<span>.</span>
          </span>
          <span>
            TAMILARASI<span className="brand-muted"> / DEVELOPER</span>
          </span>
        </a>

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {["About", "Skills", "Experience", "Projects", "Contact"].map(
            (item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
                {item}
              </a>
            ),
          )}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Let&apos;s talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <section className="hero page-wrap" id="home">
        <div className="hero-copy">
          <div className="availability">
            <span className="availability-dot" />
            OPEN TO FRONTEND OPPORTUNITIES
          </div>

          <p className="hero-kicker">HELLO, I&apos;M</p>

          <h1>
            Tamilarasi <span></span>
          </h1>

          <h2>
            Frontend Developer crafting <span>digital experiences.</span>
          </h2>

          <p className="hero-description">
            I build responsive, user-friendly web interfaces with React.js and
            Next.js. I enjoy turning ideas into clean, practical experiences
            that work across devices.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore my work <ArrowUpRight size={17} />
            </a>
            <a className="button button-quiet" href="#contact">
              Get in touch <ArrowRight size={17} />
            </a>
          </div>
          <div className="hero-socials">
            <a
              href="https://github.com/Tamilarasi-2210"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={17} /> GitHub
            </a>
            <span className="social-separator" />
            <span>
              <Code2 size={17} /> React · Next.js · JavaScript
            </span>
          </div>
        </div>

        <div
          className="hero-visual"
          aria-label="Frontend developer code illustration"
        >
          <div className="visual-orbit orbit-a" />
          <div className="visual-orbit orbit-b" />

          <div className="code-window">
            <div className="window-top">
              <div className="window-dots">
                <i />
                <i />
                <i />
              </div>
              <span>developer.tsx</span>
              <span className="window-lock">●</span>
            </div>
            <div className="code-content">
              <div>
                <span className="line-no">01</span>{" "}
                <span className="code-purple">const</span>{" "}
                <span className="code-blue">developer</span> = {"{"}
              </div>
              <div>
                <span className="line-no">02</span> &nbsp; name:{" "}
                <span className="code-green">&quot;Tamilarasi&quot;</span>,
              </div>
              <div>
                <span className="line-no">03</span> &nbsp; role:{" "}
                <span className="code-green">
                  &quot;Frontend Developer&quot;
                </span>
                ,
              </div>
              <div>
                <span className="line-no">04</span> &nbsp; skills: [
              </div>
              <div>
                <span className="line-no">05</span> &nbsp; &nbsp;
                <span className="code-yellow">&quot;React.js&quot;</span>,
              </div>
              <div>
                <span className="line-no">06</span> &nbsp; &nbsp;
                <span className="code-yellow">&quot;Next.js&quot;</span>,
              </div>
              <div>
                <span className="line-no">07</span> &nbsp; &nbsp;
                <span className="code-yellow">&quot;JavaScript&quot;</span>
              </div>
              <div>
                <span className="line-no">08</span> &nbsp; ],
              </div>
              <div>
                <span className="line-no">09</span> &nbsp; learning:{" "}
                <span className="code-purple">true</span>
              </div>
              <div>
                <span className="line-no">10</span>
                {"}"};
              </div>
              <div className="code-cursor">
                <span className="line-no">11</span>
                <span className="cursor-block" />
              </div>
            </div>

            <div className="window-footer">
              <span>
                <span className="footer-live" /> Ready to build
              </span>
              <span>UTF-8&nbsp;&nbsp; TypeScript</span>
            </div>
          </div>

          <div className="float-chip chip-react">
            <span>⚛</span> React.js
          </div>
          <div className="float-chip chip-next">
            <span>▲</span> Next.js
          </div>
          <div className="hero-orb">
            <Code2 size={31} />
          </div>
        </div>

        <a href="#about" className="scroll-cue">
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={15} />
        </a>
      </section>
     
      <section className="developer-feature page-wrap">
  <div className="developer-feature-image">
    <div className="feature-badge badge-react">
      <Code2 size={16} /> React.js
    </div>

    <Image
      src="/image.png"
      alt="Girl developer"
      width={1122}
      height={1402}
      className="hero-girl"
    />

    <div className="feature-badge badge-next">
      <Sparkles size={16} /> Creating with code
    </div>
  </div>

  <div className="developer-feature-copy">
    <span className="eyebrow">A LITTLE ABOUT MY WORK</span>
    <h2>Curious mind. Creative code.</h2>
    <p>
      I enjoy turning ideas into clean, responsive interfaces.
      Every project is a chance to learn something new and build
      a better experience for users.
    </p>
    <div className="feature-tags">
      <span>React.js</span>
      <span>Next.js</span>
      <span>Javascript</span>
      <span>Tailwind css</span>
      <span> css</span>
      <span> HTML</span>


      <span>UI Development</span>
    </div>
  </div>
</section>
      <section className="stats-strip page-wrap">
        <div>
          <strong>
            1<span>+</span>
          </strong>
          <small>YEAR HANDS-ON EXPERIENCE</small>
        </div>
        <div>
          <strong>
            4<span>+</span>
          </strong>
          <small>CORE FRONTEND TECHNOLOGIES</small>
        </div>
        <div>
          <strong>3</strong>
          <small>PROJECTS TO EXPLORE</small>
        </div>
        <div>
          <strong>∞</strong>
          <small>WILLINGNESS TO LEARN</small>
        </div>
      </section>

      <section className="section page-wrap" id="about">
        <SectionHeading
          eyebrow="01 / ABOUT ME"
          title="A little about me."
          text="The person behind the interfaces."
        />

        <div className="about-grid">
          <div className="about-main panel">
            <div className="about-icon">
              <Sparkles size={22} />
            </div>

            <h3>Building the web, one thoughtful interface at a time.</h3>

            <p>
              I&apos;m Tamilarasi, a Frontend Developer with 1 year of
              experience developing responsive and user-friendly web
              applications using React.js, Next.js, JavaScript and Tailwind CSS.
              My experience includes UI development, REST API integration, Redux
              Toolkit, RTK Query and reusable component development.
            </p>

            <p>
              I focus on clean layouts, responsive design and reusable
              components. I enjoy turning requirements into practical interfaces
              and collaborating with teams to improve product experiences.
              I&apos;m looking for an opportunity to contribute my frontend
              skills and continue growing as a developer.
            </p>

            <div className="about-tags">
              <span>Problem solving</span>
              <span>Team collaboration</span>
              <span>Continuous learning</span>
            </div>
          </div>

          <div className="about-side">
            <div className="mini-panel panel">
              <GraduationCap size={21} className="mini-icon" />
              <span className="mini-label">EDUCATION</span>
              <h4>B.Tech – Information Technology</h4>
              <p>Easa College of Engineering and Technology</p>
              <span className="mini-meta">
                CGPA · 8.5 / 10 <i>·</i> 2025
              </span>
            </div>

            <div className="mini-panel panel">
              <Globe2 size={21} className="mini-icon" />
              <span className="mini-label">LOCATION</span>
              <h4>Coimbatore,Tamil Nadu, India</h4>
              <p>Open to suitable frontend developer opportunities.</p>
              <span className="mini-meta">Frontend Development</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section page-wrap" id="skills">
        <SectionHeading
          eyebrow="02 / TOOLKIT"
          title="Skills & technologies."
          text="Tools I use to turn designs and requirements into working interfaces."
        />

        <div className="skills-grid">
          {skills.map((group, index) => (
            <article className="skill-card panel" key={group.title}>
              <div className="skill-card-top">
                <span className="skill-index">0{index + 1}</span>
                <Layers3 size={19} />
              </div>
              <h3>{group.title}</h3>
              <div className="skill-list">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section page-wrap" id="experience">
        <SectionHeading
          eyebrow="03 / EXPERIENCE"
          title="Where I've worked."
          text="Practical experience building and improving real-world frontend interfaces."
        />

        <div className="timeline">
          {experience.map((job) => (
            <article className="experience-card panel" key={job.company}>
              <div className="experience-top">
                <div>
                  <span className="mini-label">PROFESSIONAL EXPERIENCE</span>
                  <h3>{job.role}</h3>
                  <p className="company-name">
                    <BriefcaseBusiness size={15} /> {job.company}
                  </p>
                </div>
                <span className="date-pill">{job.period}</span>
              </div>

              <p className="experience-description">{job.description}</p>

              <ul className="check-list">
                {job.highlights.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={16} />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section page-wrap" id="projects">
        <SectionHeading
          eyebrow="04 / SELECTED WORK"
          title="Projects I've worked on."
          text="A personal project and selected professional frontend work. Confidential product names and details are not displayed."
        />

        <div className="projects-grid">
          {projects.map((project) => (
            <article
              className={`project-card panel ${project.accent}`}
              key={project.number}
            >
              <div className="project-art">
                <div className="project-art-top">
                  <span>PROJECT / {project.number}</span>
                  <span className="art-arrow">
                    <ArrowUpRight size={18} />
                  </span>
                </div>

                <div className="project-graphic">
                  {project.visual === "poetry" ? (
                    <div className="mock-browser">
                      <div />
                      <div />
                      <div />
                      <span>♡ KAVITHAI KOLLAB</span>
                    </div>
                  ) : (
                    <div className="mock-dashboard">
                      <div />
                      <div />
                      <div />
                      <span>WEB APPLICATION</span>
                    </div>
                  )}
                </div>

                <span className="art-watermark">
                  {project.visual === "poetry" ? "KK" : "WEB"}
                </span>
              </div>

              <div className="project-info">
                <div className="project-meta-row">
                  <span className="project-type">{project.type}</span>
                  <span className="project-status">{project.status}</span>
                </div>

                <h3>{project.name}</h3>
                <p>{project.description}</p>

                <ul>
                  {project.points.map((point) => (
                    <li key={point}>
                      <span />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section contact-section page-wrap" id="contact">
        <div className="contact-panel">
          <div className="contact-glow" />

          <div className="contact-content">
            <span className="eyebrow">05 / CONTACT</span>

            <h2>
              Have a role in mind?
              <br />
              <span>Let&apos;s build something.</span>
            </h2>

            <p>
              I&apos;m interested in frontend developer opportunities where I
              can contribute with React.js and Next.js.
            </p>

            <div className="contact-actions">
              <a
                className="button button-primary"
                href={`mailto:${EMAIL}?subject=Frontend%20Developer%20Opportunity`}
              >
                <Mail size={17} /> Email me <ArrowUpRight size={16} />
              </a>

              <button className="button button-outline" onClick={copyEmail}>
                <span>
                  {copied ? <CheckCircle2 size={16} /> : <Send size={16} />}
                </span>
                {copied ? "Copied" : "Copy email"}
              </button>
            </div>

            <div className="contact-links">
              <a href="tel:+916369759547">
                <Mail size={17} /> +91 63697 59547
              </a>
              <a href={`mailto:${EMAIL}`}>
                <Mail size={17} /> {EMAIL}
              </a>
              <a
                href="https://github.com/Tamilarasi-2210"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={17} /> GitHub <ExternalLink size={13} />
              </a>

              <a
                href="https://github.com/Tamilarasi-2210/portfolio1"
                target="_blank"
                rel="noreferrer"
              >
                <Code2 size={17} /> Portfolio repository{" "}
                <ExternalLink size={13} />
              </a>
            </div>
          </div>

          <div className="contact-decoration">
            <div className="deco-ring ring-one" />
            <div className="deco-ring ring-two" />
            <div className="deco-core">
              <Code2 size={38} />
            </div>
          </div>
        </div>
      </section>

      <footer className="footer page-wrap">
        <a className="brand" href="#home">
          <span className="brand-mark">
            T<span>.</span>
          </span>
          <span>
            TAMILARASI<span className="brand-muted"> / DEVELOPER</span>
          </span>
        </a>

        <p>
          Designed & built with care · © {new Date().getFullYear()} Tamilarasi M
        </p>

        <a href="#home" className="back-top">
          BACK TO TOP <ArrowUpRight size={14} />
        </a>
      </footer>
    </main>
  );
}

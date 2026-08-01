"use client";

import { useEffect, useRef, useState } from "react";

const assetPath = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

const projects = [
  {
    id: "01",
    title: "RIZTHETICS",
    type: "Aesthetic medicine / 2026",
    description: "A clinical experience with editorial nerve — engineered to turn curiosity into booked consultations.",
    url: "https://itshassaaniqbal-lab.github.io/rizthetics-hair-exosome",
    image: assetPath("/project-rizthetics.jpg"),
    tone: "acid",
  },
  {
    id: "02",
    title: "ALINA DENTIST",
    type: "Dental care / 2026",
    description: "A calm, precise digital presence that makes premium dental care feel human and approachable.",
    url: "https://itshassaaniqbal-lab.github.io/Alina-Dentist/",
    image: assetPath("/project-alina.jpg"),
    tone: "ice",
  },
  {
    id: "03",
    title: "AI SQUAD X",
    type: "AI community / 2026",
    description: "A future-facing home for a new kind of AI collective — expressive, fast and built to pull people in.",
    url: "https://itshassaaniqbal-lab.github.io/AI-Squad-X/",
    image: assetPath("/project-ai-squad.jpg"),
    tone: "violet",
  },
  {
    id: "04",
    title: "BUILDLY STUDIO",
    type: "Digital product studio / 2026",
    description: "A loud, disciplined studio identity for software, apps and websites that refuse to be forgettable.",
    url: "https://itshassaaniqbal-lab.github.io/buildly-website/",
    image: assetPath("/project-buildly-studio.jpg"),
    tone: "orange",
  },
  {
    id: "05",
    title: "BUILDLY LABS",
    type: "Studio concept / 2026",
    description: "An experimental brand world built around one promise: we don’t just build websites, we build future.",
    url: "https://itshassaaniqbal-lab.github.io/buildly/",
    image: assetPath("/project-buildly-labs.jpg"),
    tone: "silver",
  },
];

const capabilities = [
  ["01", "CREATIVE DIRECTION", "Strong ideas, visual systems and a point of view before the first line of code."],
  ["02", "WEB DESIGN", "Editorial layouts, sharp interactions and responsive experiences built around your story."],
  ["03", "DEVELOPMENT", "Fast, accessible frontends with the small details that make a site feel expensive."],
  ["04", "AI + AUTOMATION", "Useful intelligence and lean systems that turn repetitive work into momentum."],
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const ready = window.setTimeout(() => setLoaded(true), 650);
    const root = document.documentElement;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let followX = targetX;
    let followY = targetY;
    let cursorFrame = 0;

    const onPointer = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      root.style.setProperty("--mx", `${(event.clientX / window.innerWidth - 0.5).toFixed(3)}`);
      root.style.setProperty("--my", `${(event.clientY / window.innerHeight - 0.5).toFixed(3)}`);
      if (cursorRef.current) cursorRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
    };

    const cursorLoop = () => {
      followX += (targetX - followX) * 0.12;
      followY += (targetY - followY) * 0.12;
      if (followerRef.current) followerRef.current.style.transform = `translate3d(${followX}px, ${followY}px, 0)`;
      cursorFrame = requestAnimationFrame(cursorLoop);
    };

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.14 },
    );
    document.querySelectorAll("[data-reveal]").forEach((node) => observer.observe(node));
    window.addEventListener("pointermove", onPointer, { passive: true });
    cursorLoop();

    return () => {
      window.clearTimeout(ready);
      window.removeEventListener("pointermove", onPointer);
      cancelAnimationFrame(cursorFrame);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let width = 0;
    let height = 0;
    let pointerX = 0;
    let pointerY = 0;
    const vertices = [
      [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
      [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1],
    ];
    const edges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
    const particles = Array.from({ length: 86 }, (_, i) => ({
      x: Math.sin(i * 91.17) * 1.75,
      y: Math.cos(i * 47.41) * 1.75,
      z: Math.sin(i * 33.73) * Math.cos(i * 14.17) * 1.75,
      s: 0.4 + (i % 5) * 0.18,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio, 1.5);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const onPointer = (event: PointerEvent) => {
      pointerX = event.clientX / window.innerWidth - 0.5;
      pointerY = event.clientY / window.innerHeight - 0.5;
    };
    const rotate = (point: number[], ax: number, ay: number) => {
      const [x, y, z] = point;
      const cy = Math.cos(ay), sy = Math.sin(ay);
      const cx = Math.cos(ax), sx = Math.sin(ax);
      const x1 = x * cy - z * sy;
      const z1 = x * sy + z * cy;
      return [x1, y * cx - z1 * sx, y * sx + z1 * cx];
    };
    const project = (point: number[]) => {
      const scale = Math.min(width, height) * 0.18;
      const depth = 5.2 + point[2];
      return [width * 0.5 + (point[0] * scale * 4) / depth, height * 0.5 + (point[1] * scale * 4) / depth, depth];
    };
    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = time * 0.00022;
      const ax = t * 0.72 + pointerY * 0.48;
      const ay = t + pointerX * 0.62;
      const projected = vertices.map((v) => project(rotate(v, ax, ay)));

      ctx.lineWidth = 0.7;
      edges.forEach(([a, b], index) => {
        const pa = projected[a];
        const pb = projected[b];
        const gradient = ctx.createLinearGradient(pa[0], pa[1], pb[0], pb[1]);
        gradient.addColorStop(0, "rgba(213,255,42,.08)");
        gradient.addColorStop(0.5, index % 3 === 0 ? "rgba(213,255,42,.72)" : "rgba(255,255,255,.32)");
        gradient.addColorStop(1, "rgba(255,255,255,.04)");
        ctx.strokeStyle = gradient;
        ctx.beginPath();
        ctx.moveTo(pa[0], pa[1]);
        ctx.lineTo(pb[0], pb[1]);
        ctx.stroke();
      });

      particles.forEach((particle, i) => {
        const p = project(rotate([particle.x, particle.y, particle.z], ax * 0.64, ay * 0.64));
        const alpha = Math.max(0.08, Math.min(0.55, 1.5 / p[2]));
        ctx.fillStyle = i % 13 === 0 ? `rgba(213,255,42,${alpha + 0.2})` : `rgba(255,255,255,${alpha})`;
        ctx.beginPath();
        ctx.arc(p[0], p[1], particle.s, 0, Math.PI * 2);
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <main className={loaded ? "site is-loaded" : "site"}>
      <div className="noise" aria-hidden="true" />
      <div className="cursor-dot" ref={cursorRef} aria-hidden="true" />
      <div className="cursor-ring" ref={followerRef} aria-hidden="true" />

      <div className="intro" aria-hidden="true">
        <div><span>HASSAAN IQBAL</span><i /></div>
      </div>

      <header className="nav">
        <a className="wordmark magnetic" href="#top" aria-label="Hassaan Iqbal home">H/I<span>®</span></a>
        <div className="nav-status"><i /> SOLO DEVELOPER — PK</div>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="menu-button" onClick={() => setMenuOpen(true)} aria-label="Open menu">Menu <b>+</b></button>
      </header>

      <section className="hero" id="top">
        <h1 className="sr-only">Hassaan Iqbal — Solo Developer</h1>
        <img className="hero-reference" src={assetPath("/hero-reference.png")} alt="" aria-hidden="true" />
        <a className="hero-reference-cta" href="#work" aria-label="Open Hassaan Iqbal's portfolio projects" />
        <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-orbit orbit-a" aria-hidden="true" />
        <div className="hero-orbit orbit-b" aria-hidden="true" />
        <div className="portrait-stage" aria-hidden="true">
          <div className="portrait-halo" />
          <picture>
            <source media="(max-width: 900px)" srcSet={assetPath("/hassaan-mobile.png")} />
            <img src={assetPath("/hassaan-portrait.png")} alt="" />
          </picture>
          <div className="portrait-scan" />
          <span className="portrait-label">OBJECT / 001</span>
        </div>

        <div className="hero-kicker"><span>Independent creative developer</span><span>Available worldwide</span></div>
        <div className="hero-title" aria-label="Hassaan Iqbal">
          <span className="title-hassaan">HASSAAN</span>
          <span className="title-iqbal">IQBAL<i>®</i></span>
        </div>
        <p className="hero-copy">I turn ambitious ideas into <em>digital experiences</em> with pulse, depth and a point of view.</p>
        <a className="hero-cta magnetic" href="#work"><span>Explore selected work</span><b>↓</b></a>
        <div className="scroll-rail" aria-hidden="true"><span>SCROLL TO ENTER</span><i /></div>
      </section>

      <section className="manifesto" id="about">
        <div className="section-index" data-reveal><span>01</span> / WHO I AM</div>
        <div className="manifesto-copy" data-reveal>
          <p>I AM HASSAAN —</p>
          <h2>ONE DEVELOPER.<br />ZERO HAND-OFFS.<br /><em>FULL SIGNAL.</em></h2>
        </div>
        <div className="manifesto-grid">
          <div className="manifesto-body" data-reveal>
            <p>I design, develop and launch every experience myself. That means one mind holds the idea from the first sketch to the final interaction.</p>
            <p>No lost context. No agency layers. Just focused, opinionated work built to move.</p>
            <a href="https://wa.me/923202729210" target="_blank" rel="noreferrer">Start a project <Arrow /></a>
          </div>
          <div className="stats" data-reveal>
            <div><strong>05</strong><span>Selected launches</span></div>
            <div><strong>01</strong><span>Developer, end to end</span></div>
            <div><strong>∞</strong><span>Ways to make it better</span></div>
          </div>
        </div>
        <div className="buildly-stamp" data-reveal>
          <span>BUILDLY</span><i>Ideas into digital reality</i><b>↗</b>
        </div>
      </section>

      <section className="work" id="work">
        <div className="work-heading">
          <div className="section-index light" data-reveal><span>02</span> / SELECTED WORK</div>
          <h2 data-reveal>THINGS I’VE<br /><em>PUT INTO MOTION.</em></h2>
          <p data-reveal>Five live experiences. Different worlds, one standard: make it clear, make it fast, make it impossible to ignore.</p>
        </div>

        <div className="project-stack">
          {projects.map((project) => (
            <a className={`project-card ${project.tone}`} href={project.url} target="_blank" rel="noreferrer" key={project.id} data-reveal>
              <div className="project-meta"><span>{project.id}</span><p>{project.type}</p><b>LIVE SITE <Arrow /></b></div>
              <div className="project-shot">
                <img src={project.image} alt={`${project.title} website hero section`} />
                <span>LIVE HERO / {project.id}</span>
              </div>
              <div className="project-bottom">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <i><Arrow /></i>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="capabilities">
        <div className="section-index" data-reveal><span>03</span> / WHAT I DO</div>
        <div className="cap-head" data-reveal>
          <h2>BUILT FROM<br /><em>EVERY ANGLE.</em></h2>
          <p>Strategy, design and code working as one continuous system.</p>
        </div>
        <div className="cap-list">
          {capabilities.map(([id, title, copy]) => (
            <article key={id} data-reveal>
              <span>{id}</span><h3>{title}</h3><p>{copy}</p><b>+</b>
            </article>
          ))}
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-orbit" aria-hidden="true"><i /><i /><i /></div>
        <p className="contact-kicker" data-reveal>HAVE SOMETHING IN MIND?</p>
        <a className="contact-title" href="https://wa.me/923202729210" target="_blank" rel="noreferrer" data-reveal>
          LET’S MAKE<br /><em>IT REAL.</em><Arrow />
        </a>
        <div className="contact-meta" data-reveal>
          <div><span>WHATSAPP</span><a href="https://wa.me/923202729210" target="_blank" rel="noreferrer">+92 320 2729210 <Arrow /></a></div>
          <div><span>SOCIAL</span><a href="https://facebook.com/webuildly" target="_blank" rel="noreferrer">FACEBOOK / WEBUILDLY <Arrow /></a></div>
          <div><span>STUDIO</span><p>BUILDLY — PAKISTAN / WORLDWIDE</p></div>
        </div>
        <footer><span>© 2026 HASSAAN IQBAL</span><a href="#top">BACK TO TOP ↑</a><span>DESIGNED + BUILT SOLO</span></footer>
      </section>

      <div className={menuOpen ? "menu-overlay is-open" : "menu-overlay"} aria-hidden={!menuOpen}>
        <div className="menu-top"><span>H/I®</span><button onClick={() => setMenuOpen(false)}>Close ×</button></div>
        <nav aria-label="Mobile navigation">
          <a href="#work" onClick={() => setMenuOpen(false)}><span>01</span>Work</a>
          <a href="#about" onClick={() => setMenuOpen(false)}><span>02</span>About</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}><span>03</span>Contact</a>
        </nav>
        <p>SOLO DEVELOPER / BUILDLY</p>
      </div>
    </main>
  );
}

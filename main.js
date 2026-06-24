/* ============================================================
   main.js — Portfolio interactions & dynamic content
   ============================================================ */

/* ── Data ──────────────────────────────────────────────────── */

const projects = [
  {
    title: "Luminary CMS",
    tag: "Product Design · Full-stack",
    desc: "A headless CMS built for editorial teams — real-time collaboration and blazing delivery.",
    color1: "#e8e4f8", color2: "#d0c8f0",
    accent: "#7c5ff5",
    featured: true
  },
  {
    title: "Heron Finance",
    tag: "Web App · React",
    desc: "Investment dashboard with live market data and portfolio analytics.",
    color1: "#d8f0e8", color2: "#c0e8d4",
    accent: "#16a36a"
  },
  {
    title: "Pulse Studio",
    tag: "Branding · UI",
    desc: "Identity system and marketing site for a creative agency.",
    color1: "#f5e0e4", color2: "#edccd4",
    accent: "#c4314b"
  },
  {
    title: "Atlas Maps",
    tag: "Mobile · React Native",
    desc: "Collaborative trip planning app with offline-first architecture.",
    color1: "#dce8f8", color2: "#c8dcf4",
    accent: "#2D5BE3"
  },
  {
    title: "Vanta Design System",
    tag: "Design Systems · Storybook",
    desc: "Component library powering four products across a startup portfolio.",
    color1: "#ededf0", color2: "#e0e0e6",
    accent: "#1A1A2E"
  }
];

const skills = [
  { name: "React",   pct: 95 },

  { name: "Node.js / Express", pct: 85 },
  { name: "Tailwind CSS",      pct: 92 },
  { name: "PostgreSQL",        pct: 80 },

];

const marqueeItems = [
  "React",  "Next.js", "Node.js", 
  "Tailwind", "PostgreSQL",   "GraphQL",
];

/* ── Marquee ────────────────────────────────────────────────── */

function buildMarquee() {
  const track = document.getElementById('marqueeTrack');
  const doubled = [...marqueeItems, ...marqueeItems];

  doubled.forEach((item, i) => {
    const el = document.createElement('span');
    el.className = 'marquee-item';
    el.innerHTML = item + (i < doubled.length - 1 ? '<span class="marquee-dot">·</span>' : '');
    track.appendChild(el);
  });
}

/* ── Projects grid ──────────────────────────────────────────── */

function buildProjects() {
  const grid = document.getElementById('projectsGrid');

  projects.forEach(p => {
    const card = document.createElement('div');
    card.className = 'project-card' + (p.featured ? ' featured' : '');
    card.innerHTML = `
      <div class="project-bg" style="background:linear-gradient(135deg,${p.color1},${p.color2});">
        <svg style="position:absolute;inset:0;width:100%;height:100%;opacity:0.15;"
             viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
          <circle cx="600" cy="100" r="300" fill="${p.accent}" opacity="0.4"/>
          <circle cx="100" cy="500" r="200" fill="${p.accent}" opacity="0.2"/>
        </svg>
      </div>
      <div class="project-arrow">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M2 12L12 2M12 2H5M12 2v7"
                stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
      </div>
      <div class="project-content">
        <span class="project-tag">${p.tag}</span>
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.desc}</p>
      </div>
    `;
    grid.appendChild(card);
  });
}

/* ── Skills grid ────────────────────────────────────────────── */

function buildSkills() {
  const grid = document.getElementById('skillsGrid');

  skills.forEach(s => {
    const el = document.createElement('div');
    el.className = 'skill-item';
    el.dataset.pct = s.pct;
    el.innerHTML = `
      <div class="skill-name">${s.name}</div>
      <div class="skill-bar"><div class="skill-fill" style="width:0%"></div></div>
      <div class="skill-level mono">${s.pct}% proficiency</div>
    `;
    grid.appendChild(el);
  });
}

/* ── Hero animation ─────────────────────────────────────────── */

function buildHeroName() {
  const NAME = "Ely Gian";
  const nameEl = document.getElementById('heroName');

  NAME.split('').forEach(ch => {
    const span = document.createElement('span');
    span.className = 'letter';
    span.textContent = ch === ' ' ? '\u00a0' : ch;
    nameEl.appendChild(span);
  });

  // Blinking cursor on the last letter
  nameEl.querySelector('.letter:last-child').classList.add('cursor');
  return NAME;
}

function animateHero(nameLength) {
  // 1. Eyebrow fade in
  const eyebrow = document.getElementById('eyebrow');
  eyebrow.style.transition = 'opacity 0.6s';
  setTimeout(() => { eyebrow.style.opacity = '1'; }, 100);

  // 2. Staggered letter reveal
  document.querySelectorAll('#heroName .letter').forEach((l, i) => {
    setTimeout(() => {
      l.style.transition = 'opacity 0.5s, transform 0.5s';
      l.style.opacity   = '1';
      l.style.transform = 'translateY(0)';
    }, 300 + i * 55);
  });

  // 3. Role + CTA after letters finish
  const afterLetters = 300 + nameLength * 55 + 100;

  const role = document.getElementById('heroRole');
  setTimeout(() => {
    role.style.transition = 'opacity 0.7s, transform 0.7s';
    role.style.opacity    = '1';
    role.style.transform  = 'translateY(0)';
  }, afterLetters);

  const cta = document.getElementById('heroCta');
  setTimeout(() => {
    cta.style.transition = 'opacity 0.6s';
    cta.style.opacity    = '1';
  }, afterLetters + 200);
}

/* ── Nav scroll effect ──────────────────────────────────────── */

function initNav() {
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
}

/* ── Scroll-reveal & skill bar animations ───────────────────── */

function initScrollReveal() {
  // Generic reveal for .reveal elements
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // Skill bar fill — triggered once the skills section enters view
  const skillsSection = document.getElementById('skills');
  const skillObserver = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    document.querySelectorAll('.skill-item').forEach((item, i) => {
      setTimeout(() => {
        item.querySelector('.skill-fill').style.width = item.dataset.pct + '%';
      }, i * 80);
    });
    skillObserver.unobserve(skillsSection);
  }, { threshold: 0.15 });

  skillObserver.observe(skillsSection);
}

/* ── Init ───────────────────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {
  buildMarquee();
  buildProjects();
  buildSkills();

  const nameLength = buildHeroName();

  initNav();
  initScrollReveal();

  // Run hero animation after all assets load
  window.addEventListener('load', () => animateHero(nameLength));
}); 
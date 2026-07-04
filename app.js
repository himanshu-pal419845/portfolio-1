const root = document.documentElement;
const body = document.body;
const loader = document.getElementById("loader");
const loaderPercent = document.getElementById("loaderPercent");
const loaderFill = document.getElementById("loaderFill");
const themeToggle = document.getElementById("themeToggle");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
const siteHeader = document.getElementById("siteHeader");
const typedRole = document.getElementById("typedRole");
const backToTop = document.getElementById("backToTop");
const toast = document.getElementById("toast");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const roles = [
  "AI Engineer",
  "Cybersecurity Specialist",
  "Full Stack Developer",
  "Freelancer",
  "Generative AI Learner"
];

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function initLoader() {
  let progress = 0;
  const step = () => {
    progress += Math.floor(Math.random() * 9) + 5;
    if (progress > 100) progress = 100;
    loaderPercent.textContent = `${progress}%`;
    loaderFill.style.width = `${progress}%`;
    if (progress < 100) {
      setTimeout(step, reducedMotion ? 15 : 90);
    } else {
      setTimeout(() => {
        loader.classList.add("is-hidden");
        body.classList.remove("no-scroll");
      }, reducedMotion ? 40 : 520);
    }
  };
  body.classList.add("no-scroll");
  step();
}

function initTheme() {
  const saved = localStorage.getItem("hp-theme");
  if (saved) body.dataset.theme = saved;
  themeToggle.setAttribute("aria-label", body.dataset.theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  themeToggle.addEventListener("click", () => {
    body.dataset.theme = body.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("hp-theme", body.dataset.theme);
    themeToggle.setAttribute("aria-label", body.dataset.theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  });
}

function initNavigation() {
  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    navToggle.querySelector("use").setAttribute("href", open ? "#icon-close" : "#icon-menu");
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
      navLinks.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open menu");
      navToggle.querySelector("use").setAttribute("href", "#icon-menu");
    }
  });

  const links = [...document.querySelectorAll(".nav-links a")];
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const setActive = () => {
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 16);
    backToTop.classList.toggle("is-visible", window.scrollY > 520);
    let current = sections[0]?.id;
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= 150) current = section.id;
    }
    links.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${current}`));
  };

  window.addEventListener("scroll", setActive, { passive: true });
  setActive();

  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

function initTyping() {
  if (!typedRole || reducedMotion) return;
  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const tick = () => {
    const word = roles[roleIndex];
    typedRole.textContent = word.slice(0, charIndex);
    if (!deleting && charIndex < word.length) {
      charIndex += 1;
      setTimeout(tick, 70);
      return;
    }
    if (!deleting && charIndex === word.length) {
      deleting = true;
      setTimeout(tick, 1200);
      return;
    }
    if (deleting && charIndex > 0) {
      charIndex -= 1;
      setTimeout(tick, 36);
      return;
    }
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(tick, 220);
  };

  tick();
}

function initReveal() {
  const items = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      if (entry.target.classList.contains("skill-card")) {
        const amount = entry.target.dataset.progress || "70";
        entry.target.querySelector(".progress i").style.width = `${amount}%`;
      }
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.16 });
  items.forEach((item) => observer.observe(item));
}

function initCursor() {
  if (reducedMotion || window.matchMedia("(pointer: coarse)").matches) return;
  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");
  let x = window.innerWidth / 2;
  let y = window.innerHeight / 2;
  let rx = x;
  let ry = y;

  window.addEventListener("pointermove", (event) => {
    x = event.clientX;
    y = event.clientY;
    dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
  }, { passive: true });

  const animate = () => {
    rx += (x - rx) * 0.18;
    ry += (y - ry) * 0.18;
    ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
    requestAnimationFrame(animate);
  };
  animate();

  document.querySelectorAll("a, button, input, textarea, select").forEach((node) => {
    node.addEventListener("pointerenter", () => ring.classList.add("is-hover"));
    node.addEventListener("pointerleave", () => ring.classList.remove("is-hover"));
  });
}

function initParallax() {
  const stage = document.querySelector("[data-parallax]");
  if (!stage || reducedMotion) return;
  window.addEventListener("pointermove", (event) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const dx = (event.clientX - cx) / cx;
    const dy = (event.clientY - cy) / cy;
    stage.style.transform = `rotateY(${dx * 4}deg) rotateX(${-dy * 3}deg)`;
  }, { passive: true });
}

function initFilters() {
  const buttons = document.querySelectorAll(".filter-button");
  const cards = document.querySelectorAll(".project-card");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      const filter = button.dataset.filter;
      cards.forEach((card) => {
        const show = filter === "all" || card.dataset.category.includes(filter);
        card.classList.toggle("is-hidden", !show);
      });
    });
  });
}

function initFaq() {
  document.querySelectorAll(".faq-item button").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      const open = item.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(open));
    });
  });
}

function initForms() {
  const contactForm = document.getElementById("contactForm");
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const subject = encodeURIComponent(`Project inquiry from ${data.get("name")}`);
    const bodyText = encodeURIComponent(
      `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nProject type: ${data.get("projectType")}\n\n${data.get("message")}`
    );
    window.location.href = `mailto:himanshupal19845@gmail.com?subject=${subject}&body=${bodyText}`;
    showToast("Opening your email app with the message ready.");
  });

  const newsletter = document.getElementById("newsletterForm");
  newsletter.addEventListener("submit", (event) => {
    event.preventDefault();
    newsletter.reset();
    showToast("Newsletter email saved in this browser preview.");
  });

  document.getElementById("copyEmail").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("himanshupal19845@gmail.com");
      showToast("Email copied.");
    } catch {
      showToast("Email: himanshupal19845@gmail.com");
    }
  });
}

function initVisitorCounter() {
  const key = "hp-portfolio-visits";
  const count = Number(localStorage.getItem(key) || "0") + 1;
  localStorage.setItem(key, String(count));
  document.getElementById("visitorCount").textContent = String(count);
}

async function initRepos() {
  const grid = document.getElementById("repoGrid");
  try {
    const response = await fetch("https://api.github.com/users/himanshu-pal419845/repos?sort=updated&per_page=4", {
      headers: { Accept: "application/vnd.github+json" }
    });
    if (!response.ok) throw new Error("GitHub unavailable");
    const repos = await response.json();
    if (!repos.length) throw new Error("No public repositories");
    grid.innerHTML = repos.map((repo) => `
      <article class="repo-card reveal is-visible">
        <span>${repo.language || "Repository"}</span>
        <h3>${repo.name}</h3>
        <p>${repo.description || "Public project from Himanshu's GitHub workspace."}</p>
        <a href="${repo.html_url}" target="_blank" rel="noreferrer">View repository</a>
      </article>
    `).join("");
  } catch {
    grid.innerHTML = `
      <article class="repo-card"><span>GitHub</span><h3>AI Chatbot</h3><p>Assistant and prompt workflow concept.</p><a href="https://github.com/himanshu-pal419845" target="_blank" rel="noreferrer">Open profile</a></article>
      <article class="repo-card"><span>Security</span><h3>Cyber Dashboard</h3><p>Security monitoring dashboard concept.</p><a href="https://github.com/himanshu-pal419845" target="_blank" rel="noreferrer">Open profile</a></article>
      <article class="repo-card"><span>Web</span><h3>Portfolio Website</h3><p>Modern responsive portfolio build.</p><a href="https://github.com/himanshu-pal419845" target="_blank" rel="noreferrer">Open profile</a></article>
      <article class="repo-card"><span>Python</span><h3>Automation Tool</h3><p>Productivity scripts and workflow helpers.</p><a href="https://github.com/himanshu-pal419845" target="_blank" rel="noreferrer">Open profile</a></article>
    `;
  }
}

function initParticles() {
  const canvas = document.getElementById("particleCanvas");
  if (!canvas || reducedMotion) return;
  const ctx = canvas.getContext("2d");
  const particles = [];
  const count = 70;
  let width = 0;
  let height = 0;

  const resize = () => {
    width = canvas.width = window.innerWidth * window.devicePixelRatio;
    height = canvas.height = window.innerHeight * window.devicePixelRatio;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
  };

  const makeParticle = () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.35 * window.devicePixelRatio,
    vy: (Math.random() - 0.5) * 0.35 * window.devicePixelRatio,
    r: (Math.random() * 1.6 + 0.6) * window.devicePixelRatio,
    c: Math.random() > 0.7 ? "rgba(255,228,92,0.8)" : "rgba(0,229,255,0.75)"
  });

  resize();
  for (let i = 0; i < count; i += 1) particles.push(makeParticle());

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((p, index) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;
      ctx.beginPath();
      ctx.fillStyle = p.c;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      for (let j = index + 1; j < particles.length; j += 1) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120 * window.devicePixelRatio) {
          ctx.strokeStyle = `rgba(0,229,255,${0.12 - dist / (1200 * window.devicePixelRatio)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }
    });
    requestAnimationFrame(draw);
  };

  window.addEventListener("resize", resize, { passive: true });
  draw();
}

function initServiceWorker() {
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initLoader();
  initTheme();
  initNavigation();
  initTyping();
  initReveal();
  initCursor();
  initParallax();
  initFilters();
  initFaq();
  initForms();
  initVisitorCounter();
  initRepos();
  initParticles();
  initServiceWorker();
});

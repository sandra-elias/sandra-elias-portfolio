import { useState, useEffect, useRef } from "react";
import { FiMail, FiMoon, FiSun } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";

// Personal site — React single-file component.

const NAV = ["Home", "Experience", "Projects"];

function pathFor(item) {
  return item === "Home" ? "/" : `/${item.toLowerCase()}`;
}

// A route is { page, slug }: slug is set when viewing a single project.
function getRouteFromPath() {
  // Old #section links still work: rewrite them to the clean path.
  const hash = window.location.hash.slice(1).toLowerCase();
  if (hash) window.history.replaceState(null, "", hash === "home" ? "/" : `/${hash}`);

  const [first = "", second] = window.location.pathname
    .replace(/^\/|\/$/g, "")
    .toLowerCase()
    .split("/");
  const page = NAV.find((item) => item.toLowerCase() === first) ?? "Home";
  const slug =
    page === "Projects" && SITE.projects.some((p) => p.slug === second) ? second : null;
  return { page, slug };
}

const ICONS = {
  mail: <FiMail />,
  github: <FaGithub />,
  linkedin: <FaLinkedin />,
};

const SITE = {
  name: "Sandra Elias",
  intro: {
    before: "I'm a ",
    link: {
      label: "Management Engineering",
      href: "https://uwaterloo.ca/future-students/programs/management-engineering",
    },
    after:
      " student at the University of Waterloo interested in product, operations, & data.",
  },
  current: {
    before: "Previously a Technical Program Manager Intern at ",
    link: { label: "Tesla", href: "https://www.tesla.com/" },
    after: ", where I worked across product and fleet data for Semi Engineering.",
  },
  personal: {
    before:
      "Outside of school and work, I love trying new restaurants, grabbing matcha, staying active, and hanging out with my dog ",
    after: ".",
  },
  socials: [
    { label: "Email", href: "mailto:sm2elias@uwaterloo.ca", icon: "mail" },
    { label: "GitHub", href: "https://github.com/sandra-elias", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sandraelias", icon: "linkedin" },
  ],
  experience: [
    {
      company: "Tesla",
      companyUrl: "https://www.tesla.com/",
      logo: "/logos/tesla_logo.jpeg",
      role: "Technical Program Management Intern",
      dates: "Sep 2026 - Dec 2026",
      description: "Built demand models and KPI dashboards to plan Tesla Semi's service network.",
    },
    {
      company: "League",
      companyUrl: "https://league.com/",
      logo: "/logos/league_logo.jpeg",
      role: "Technical Project Management Intern",
      location: "Toronto, ON",
      dates: "Jan 2026 - Apr 2026",
      description: "Launched digital health programs reaching 200K+ users for Canada’s largest insurer.",
    },
    {
      company: "Eclipse Automation",
      companyUrl: "https://www.eclipseautomation.com/",
      logo: "/logos/eclipse_logo.jpeg",
      role: "Business Analyst Intern",
      location: "Cambridge, ON",
      dates: "May 2025 - Aug 2025",
      description: "Turned quote and client data into new sales opportunities for industrial automation.",
    },
  ],
  projects: [
    {
      slug: "forkcast",
      name: "Forkcast",
      summary:
        "A restaurant roulette web app for when nobody can decide what's for dinner.",
      links: [
        { label: "Live site", href: "https://forkcast-whats-for-dinner.vercel.app" },
        { label: "GitHub", href: "https://github.com/sandra-elias/forkcast" },
      ],
      // Screenshots in the app's light and dark themes. The gallery shows
      // the opposite of the portfolio's current theme so they stand out.
      images: {
        light: [
          { src: "/projects/forkcast/landing-light.png", alt: "Forkcast landing page, with a zip or postal code field and a Use my location button" },
          { src: "/projects/forkcast/map.jpg", alt: "Map of Toronto with the search radius drawn as a circle, a radius slider and a SPIN button" },
          { src: "/projects/forkcast/filters.jpg", alt: "Filters panel open, with an Open now switch and cuisines to exclude" },
          { src: "/projects/forkcast/result.jpg", alt: "Spin result card for Touhenboku Ramen, a Japanese restaurant, with distance, address, phone, website and a Get directions button" },
        ],
        dark: [
          { src: "/projects/forkcast/landing-dark.png", alt: "Forkcast landing page in dark mode, with a zip or postal code field and a Use my location button" },
          { src: "/projects/forkcast/map-dark.jpg", alt: "Dark mode map of Toronto with the search radius drawn as a circle, a radius slider and a SPIN button" },
          { src: "/projects/forkcast/filters-dark.jpg", alt: "Dark mode filters panel open, with an Open now switch and cuisines to exclude" },
          { src: "/projects/forkcast/result-dark.jpg", alt: "Dark mode spin result card for Sumaq Iraqi Charcoal Grill, with distance, address and a Get directions button" },
        ],
      },
      overview:
        "Enter a US zip code or Canadian postal code (or share your location), pick how far you’re willing to travel, and hit Spin. Forkcast picks a random nearby restaurant and gives you a Google Maps link to get there.",
      sections: [
        {
          title: "The problem",
          body: "Picking a place to eat with friends often takes longer than the meal. Everyone says “I don’t care, you pick,” then turns down every suggestion. Review apps don’t help, because they add hundreds of options to compare. People don’t need more choices. They need something to make the call.",
        },
        {
          title: "Who it’s for",
          items: [
            "Friends, roommates and families stuck on “where should we eat?”",
            "Anyone eating alone who’s tired of scrolling through reviews",
          ],
        },
        {
          title: "How it works",
          items: [
            "Type a zip or postal code, or use your location.",
            "A map shows your search radius. Adjust the distance, keep “Open now” on, and exclude cuisines you’re not in the mood for.",
            "Spin. Restaurant names cycle like a wheel and land on one, with its cuisine, distance, address and hours.",
            "Not feeling it? “Spin again” never repeats a restaurant.",
          ],
        },
        // Hidden for now. Uncomment to show the Decisions section again.
        // {
        //   title: "Decisions",
        //   items: [
        //     { lead: "One input box, no country picker.", text: "US and Canadian codes look different, so the app works out the country from the format. That’s one less step before the first spin." },
        //     { lead: "No ratings, on purpose.", text: "The goal is to stop comparing options, so I chose free open data over a paid source with ratings." },
        //     { lead: "Privacy by default.", text: "Your location is rounded to about 100 m before it leaves your device." },
        //   ],
        // },
      ],
    },
  ],
};

function Home() {
  return (
    <>
      <h1>
        {SITE.name}
        <span className="dot">.</span>
      </h1>

      <p>
        {SITE.intro.before}
        <a href={SITE.intro.link.href} target="_blank" rel="noopener noreferrer">
          {SITE.intro.link.label}
        </a>
        {SITE.intro.after}
      </p>

      <p>
        {SITE.current.before}
        <a href={SITE.current.link.href} target="_blank" rel="noopener noreferrer">
          {SITE.current.link.label}
        </a>
        {SITE.current.after}
      </p>

      <p>
        {SITE.personal.before}
        <span className="cooper">
          Cooper
          <img src="/logos/Cooper.png" alt="Cooper" />
        </span>
        {SITE.personal.after}
      </p>

      <h2>Contact</h2>
      <ul className="socials">
        {SITE.socials.map((s) => {
          const isMailto = s.href.startsWith("mailto:");
          return (
            <li key={s.label}>
              <a
                href={s.href}
                {...(!isMailto && { target: "_blank", rel: "noopener noreferrer" })}
              >
                <span className="icon" aria-hidden="true">
                  {ICONS[s.icon]}
                </span>
                {s.label}
              </a>
            </li>
          );
        })}
      </ul>
    </>
  );
}

function Experience() {
  return (
    <>
      <h1>
        Experience
        <span className="dot">.</span>
      </h1>

      <ul className="experience">
        {SITE.experience.map((e) => (
          <li key={e.company}>
            <img className="experience-logo" src={e.logo} alt={`${e.company} logo`} />
            <div className="experience-body">
              <div className="experience-row">
                <div className="experience-main">
                  <p className="experience-title">{e.role}</p>
                  <p className="experience-company">
                    {e.companyUrl ? (
                      <a href={e.companyUrl} target="_blank" rel="noopener noreferrer">
                        {e.company}
                      </a>
                    ) : (
                      e.company
                    )}
                  </p>
                </div>
                <div className="experience-meta">
                  <p>{e.dates}</p>
                </div>
              </div>
              <p className="experience-description">{e.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

function Projects({ onOpen }) {
  return (
    <>
      <h1>
        Projects
        <span className="dot">.</span>
      </h1>

      <ul className="projects">
        {SITE.projects.map((p) => (
          <li key={p.slug}>
            <a
              className="project-link"
              href={`/projects/${p.slug}`}
              onClick={(e) => onOpen(e, p.slug)}
            >
              <span className="project-name">{p.name}</span>
              <span className="project-summary">{p.summary}</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

function Gallery({ images }) {
  // Both sets have the same screens in the same order.
  const [current, setCurrent] = useState(0);
  const image = images[current];
  const next = () => setCurrent((i) => (i + 1) % images.length);

  return (
    <div className="gallery">
      <div className="gallery-frame">
        <div className="gallery-bar" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <button
          type="button"
          className="gallery-main"
          onClick={next}
          aria-label={`Screenshot ${current + 1} of ${images.length}. Show next screenshot`}
        >
          <img src={image.src} alt={image.alt} />
        </button>
      </div>

      <div className="gallery-thumbs">
        {images.map((img, i) => (
          <button
            key={i}
            type="button"
            className="gallery-thumb"
            onClick={() => setCurrent(i)}
            aria-label={`Show screenshot ${i + 1}`}
            aria-current={i === current ? "true" : undefined}
          >
            <img src={img.src} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  );
}

function ProjectDetail({ project, onBack, isDark }) {
  return (
    <article className="project">
      <a className="back" href="/projects" onClick={onBack}>
        ← All projects
      </a>

      <h1>{project.name}</h1>
      <p>{project.summary}</p>

      <ul className="project-links">
        {project.links.map((l) => (
          <li key={l.label}>
            <a href={l.href} target="_blank" rel="noopener noreferrer">
              {l.label} ↗
            </a>
          </li>
        ))}
      </ul>

      <p>{project.overview}</p>

      <Gallery images={isDark ? project.images.light : project.images.dark} />

      {project.sections.map((sec) => (
        <section key={sec.title}>
          <h2>{sec.title}</h2>
          {sec.body && <p>{sec.body}</p>}
          {sec.items && (
            <ul className="project-list">
              {sec.items.map((item) =>
                typeof item === "string" ? (
                  <li key={item}>{item}</li>
                ) : (
                  <li key={item.lead}>
                    <strong>{item.lead}</strong> {item.text}
                  </li>
                )
              )}
            </ul>
          )}
        </section>
      ))}
    </article>
  );
}

function Placeholder({ title }) {
  return (
    <>
      <h1>
        {title}
        <span className="dot">.</span>
      </h1>
      <p>Nothing here yet — this is where your {title.toLowerCase()} will go.</p>
    </>
  );
}

const FLOATER_COLORS = ["211, 60, 102", "255, 122, 165", "236, 90, 140"];
const FLOATER_REACH = 130; // how close the cursor gets before they move, px
const FLOATER_PUSH = 70; // furthest a floater is nudged, px
const TEXT_HALF = 300; // half the text column's width
const TEXT_FADE = 110; // px over which floaters brighten beside the text
const TEXT_DIM = 0.45; // how strong floaters are behind the text, 0 to 1

// A round speck of light with a blurry edge.
function makeSpeck(rgb) {
  const speck = document.createElement("canvas");
  speck.width = speck.height = 128;
  const ctx = speck.getContext("2d");
  const fade = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  fade.addColorStop(0, `rgba(${rgb}, 1)`);
  fade.addColorStop(0.3, `rgba(${rgb}, 0.65)`);
  fade.addColorStop(0.65, `rgba(${rgb}, 0.18)`);
  fade.addColorStop(1, `rgba(${rgb}, 0)`);
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, 128, 128);
  return speck;
}

// Soft specks of pink light that drift up the page and ease away from the
// cursor. They dim behind the text so it stays easy to read.
function Floaters() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const specks = FLOATER_COLORS.map(makeSpeck);
    const cursor = { x: 0, y: 0, on: false };
    let w = window.innerWidth;
    let h = window.innerHeight;
    let time = 0;
    let last = 0;
    let frame = 0;

    const count = w < 800 ? 20 : 64;
    const floaters = Array.from({ length: count }, (_, i) => {
      // Mostly small specks, with a few large faint ones that look further away.
      const size = Math.random() ** 2.2;
      return {
        // Golden ratio steps spread them evenly without looking like a grid.
        across: (i * 0.618 + Math.random() * 0.12) % 1,
        y: ((i + Math.random()) / count) * h,
        r: 5 + size * 30,
        alpha: 0.6 - size * 0.38,
        rise: 5 + Math.random() * 9,
        phase: Math.random() * Math.PI * 2,
        speck: specks[i % specks.length],
        nudgeX: 0,
        nudgeY: 0,
      };
    });

    const place = (f) => ({
      x: f.across * w + Math.sin(time * 0.25 + f.phase) * 22,
      y: f.y + Math.sin(time * 0.33 + f.phase * 2) * 10,
    });

    const step = (dt) => {
      time += dt;
      const ease = 1 - Math.exp(-2.2 * dt);
      for (const f of floaters) {
        f.y -= f.rise * dt;
        // Start again below the page once it is well out of sight.
        if (f.y < -FLOATER_PUSH - 50) f.y = h + 50;

        const { x, y } = place(f);
        const ox = x - cursor.x;
        const oy = y - cursor.y;
        const dist = Math.hypot(ox, oy) || 1;
        const push = cursor.on
          ? Math.exp(-((dist / FLOATER_REACH) ** 2)) *
            FLOATER_PUSH *
            Math.min(dist / 30, 1)
          : 0;
        f.nudgeX += ((ox / dist) * push - f.nudgeX) * ease;
        f.nudgeY += ((oy / dist) * push - f.nudgeY) * ease;
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const f of floaters) {
        const spot = place(f);
        const x = spot.x + f.nudgeX;
        const y = spot.y + f.nudgeY;
        const beside = (Math.abs(x - w / 2) - f.r - TEXT_HALF) / TEXT_FADE;
        const visible = TEXT_DIM + (1 - TEXT_DIM) * Math.min(Math.max(beside, 0), 1);
        const twinkle = 0.8 + 0.2 * Math.sin(time * 0.6 + f.phase * 3);
        ctx.globalAlpha = visible * twinkle * f.alpha;
        ctx.drawImage(f.speck, x - f.r, y - f.r, f.r * 2, f.r * 2);
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now) => {
      step(Math.min(Math.max(now - last, 0) / 1000, 0.05));
      last = now;
      draw();
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (still.matches) {
        draw();
        return;
      }
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const scaleY = window.innerHeight / h;
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (const f of floaters) f.y *= scaleY;
      draw();
    };

    const handleMove = (e) => {
      cursor.x = e.clientX;
      cursor.y = e.clientY;
      cursor.on = true;
    };
    const handleLeave = () => {
      cursor.on = false;
    };
    const handleUp = (e) => {
      if (e.pointerType === "touch") handleLeave();
    };

    resize();
    start();
    const root = document.documentElement;
    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
    window.addEventListener("pointercancel", handleLeave);
    root.addEventListener("pointerleave", handleLeave);
    window.addEventListener("resize", resize);
    still.addEventListener("change", start);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
      window.removeEventListener("pointercancel", handleLeave);
      root.removeEventListener("pointerleave", handleLeave);
      window.removeEventListener("resize", resize);
      still.removeEventListener("change", start);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={ref} className="floaters" aria-hidden="true" />;
}

export default function App() {
  const [route, setRoute] = useState(getRouteFromPath);
  const { page, slug } = route;
  const project = slug ? SITE.projects.find((p) => p.slug === slug) : null;
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.body.style.background = isDark ? "#121212" : "#fff";
  }, [isDark]);

  // Follow system theme changes until the visitor picks one with the toggle.
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (e) => {
      if (!localStorage.getItem("theme")) setIsDark(e.matches);
    };
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  const toggleTheme = () => {
    setIsDark((d) => {
      localStorage.setItem("theme", d ? "light" : "dark");
      return !d;
    });
  };

  useEffect(() => {
    const handlePopState = () => setRoute(getRouteFromPath());
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const go = (e, next) => {
    // Let cmd/ctrl-click open the page in a new tab as usual.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    const path = next.slug ? `/projects/${next.slug}` : pathFor(next.page);
    if (path !== window.location.pathname) window.history.pushState(null, "", path);
    setRoute(next);
    window.scrollTo(0, 0);
  };
  const navigate = (e, item) => go(e, { page: item, slug: null });

  return (
    <div className={`site${isDark ? " dark" : ""}`}>
      <style>{css}</style>
      <Floaters />
      <button
        type="button"
        className="theme-toggle"
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        onClick={toggleTheme}
      >
        {isDark ? <FiSun /> : <FiMoon />}
      </button>

      <div className="wrap">
        <nav>
          {NAV.map((item) => (
            <a
              key={item}
              href={pathFor(item)}
              onClick={(e) => navigate(e, item)}
              aria-current={page === item ? "page" : undefined}
            >
              {item}
            </a>
          ))}
        </nav>

        {page === "Home" ? (
          <Home />
        ) : page === "Experience" ? (
          <Experience />
        ) : page === "Projects" && project ? (
          <ProjectDetail
            project={project}
            onBack={(e) => navigate(e, "Projects")}
            isDark={isDark}
          />
        ) : page === "Projects" ? (
          <Projects onOpen={(e, s) => go(e, { page: "Projects", slug: s })} />
        ) : (
          <Placeholder title={page} />
        )}
      </div>
    </div>
  );
}

const css = `
  html, body, #root {
    margin: 0;
    min-height: 100%;
  }

  .site {
    --ink: #171717;
    --muted: #565656;
    --accent: #d33c66;      /* reddish pink */
    --accent-dk: #ac2a4f;
    --measure: 38rem;
    --serif: "Gelasio", Georgia, "Iowan Old Style", "Palatino Linotype", "Times New Roman", serif;
    --sans: system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;

    font-family: var(--sans);
    color: var(--muted);
    background: #fff;
    line-height: 1.6;
    font-size: 17px;
    -webkit-font-smoothing: antialiased;
    min-height: 100vh;
    transition: background-color .15s ease, color .15s ease;
  }
  .site * { box-sizing: border-box; }

  .site.dark {
    --ink: #f2f2f2;
    --muted: #a3a3a3;
    background: #121212;
  }

  .site .floaters {
    opacity: 0.75;
    position: fixed;
    inset: 0;
    z-index: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }

  .site .wrap {
    position: relative;
    z-index: 1;
    max-width: var(--measure);
    margin: 0 auto;
    padding: 3rem 1.5rem 5rem;
  }

  .site nav {
    display: flex;
    flex-wrap: wrap;
    gap: 1.4rem;
    margin-bottom: 3.25rem;
  }
  .site nav a {
    font-size: 0.72rem;
    letter-spacing: 0.13em;
    text-transform: uppercase;
    color: var(--muted);
    text-decoration: none;
    padding-bottom: 2px;
    border-bottom: 1.5px solid transparent;
    cursor: pointer;
    transition: color .15s ease, border-color .15s ease;
  }
  .site nav a:hover { color: var(--ink); }
  .site nav a[aria-current="page"] {
    color: var(--accent);
    border-bottom-color: var(--accent);
  }

  .site .theme-toggle {
    position: fixed;
    top: 1.75rem;
    right: 1.75rem;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    padding: 0;
    background: none;
    border: none;
    color: var(--muted);
    cursor: pointer;
    z-index: 10;
    transition: color .15s ease;
  }
  .site .theme-toggle:hover { color: var(--ink); }
  .site .theme-toggle svg { width: 100%; height: 100%; }

  .site h1 {
    font-family: var(--serif);
    font-size: 2rem;
    font-weight: 600;
    letter-spacing: -0.015em;
    line-height: 1.1;
    color: var(--ink);
    margin: 0 0 1.9rem;
  }
  .site h1 .dot { color: var(--accent); }

  .site h2 {
    font-family: var(--sans);
    font-size: 1rem;
    font-weight: 400;
    color: var(--ink);
    margin: 3rem 0 1.1rem;
  }

  .site p { margin: 0 0 1.3rem; text-wrap: pretty; }
  .site p:last-of-type { margin-bottom: 0; }

  .site a {
    color: var(--accent);
    text-decoration: none;
    border-bottom: 1px solid transparent;
    transition: border-color .15s ease, color .15s ease;
  }
  .site a:hover {
    color: var(--accent-dk);
    border-bottom-color: var(--accent-dk);
  }

  .site ul.socials { list-style: none; padding: 0; margin: 0; }
  .site ul.socials li {
    display: flex;
    align-items: center;
    gap: 0.7rem;
    margin: 0.6rem 0;
  }
  .site ul.socials li::before {
    content: "";
    flex: 0 0 auto;
    width: 14px;
    height: 1px;
    background: var(--accent);
  }
  .site ul.socials a {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
  }
  .site ul.socials .icon {
    display: inline-flex;
    flex: 0 0 auto;
    width: 16px;
    height: 16px;
  }
  .site ul.socials .icon svg {
    width: 100%;
    height: 100%;
  }
  .site ul.socials a { border-bottom: 1px solid transparent; }
  .site ul.socials a:hover { border-bottom-color: var(--accent-dk); }

  .site a:focus-visible,
  .site button:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
    border-radius: 2px;
  }

  .site .cooper {
    position: relative;
    color: var(--accent);
    cursor: default;
    border-bottom: 1px solid transparent;
    transition: border-color 0.15s ease;
  }
  .site .cooper:hover {
    border-bottom-color: var(--accent-dk);
  }
  .site .cooper img {
    position: absolute;
    left: 100%;
    top: 50%;
    width: 110px;
    height: 110px;
    margin-left: 50px;
    object-fit: cover;
    border-radius: 18px;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transform: translateY(calc(-50% - 4px)) translateX(6px) scale(0.96);
    transition: opacity 0.15s ease, transform 0.15s ease;
    z-index: 20;
  }
  .site .cooper:hover img {
    opacity: 1;
    visibility: visible;
    transform: translateY(calc(-50% - 4px)) translateX(0) scale(1);
  }

  .site ul.experience { list-style: none; padding: 0; margin: 0; }
  .site ul.experience li {
    display: flex;
    align-items: center;
    gap: 1rem;
  }
  .site ul.experience li + li { margin-top: 2.4rem; }
  .site .experience-body {
    flex: 1 1 auto;
    min-width: 0;
  }

  .site .experience-row {
    display: flex;
    align-items: flex-start;
    gap: 1rem;
  }
  .site .experience-logo {
    width: 60px;
    height: 60px;
    border-radius: 12px;
    object-fit: cover;
    flex: 0 0 auto;
  }
  .site .experience-main {
    flex: 1 1 auto;
    min-width: 0;
    padding-top: 0.15rem;
    align-self: baseline;
  }
  .site .experience-title {
    margin: 0;
    color: var(--ink);
    font-weight: 600;
    font-size: 1.08rem;
    line-height: 1.3;
  }
  .site .experience-company {
    margin: 0.3rem 0 0;
    color: var(--muted);
    font-size: 0.92rem;
    line-height: 1.3;
  }
  .site .experience-description {
    margin: 0.55rem 0 0;
    line-height: 1.5;
  }
  .site .experience-meta {
    flex: 0 0 auto;
    align-self: baseline;
    text-align: right;
    color: var(--muted);
    font-size: 0.85rem;
  }
  .site .experience-meta p { margin: 0; }
  .site .experience-meta p + p { margin-top: 0.15rem; }

  /* Projects list */
  .site ul.projects { list-style: none; padding: 0; margin: 0; }
  .site ul.projects li + li { margin-top: 1.8rem; }
  .site a.project-link {
    display: block;
    border-bottom: none;
  }
  .site .project-name {
    display: inline-block;
    color: var(--accent);
    font-weight: 400;
    line-height: 1.3;
    border-bottom: 1px solid transparent;
    transition: border-color .15s ease, color .15s ease;
  }
  .site a.project-link:hover .project-name {
    color: var(--accent-dk);
    border-bottom-color: var(--accent-dk);
  }
  .site .project-summary {
    display: block;
    margin-top: 0.3rem;
    color: var(--muted);
    text-wrap: pretty; /* same line breaks as the summary on the project page */
  }

  /* Project detail */
  .site .back {
    display: inline-block;
    margin-bottom: 1.4rem;
  }
  .site .project h1 {
    font-family: var(--sans);
    /* Lines the summary up with where it sits on the Projects list */
    margin-bottom: calc(0.9rem - 2.6px);
  }
  .site .project h2 {
    font-size: 1.05rem;
    font-weight: 600;
  }
  .site ul.project-links {
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    gap: 1.2rem;
    padding: 0;
    margin: 0 0 1.9rem;
  }
  /* Screenshot gallery: one big shot in a browser frame, thumbnails below */
  .site .gallery {
    --frame-bg: #f7f7f7;
    --frame-line: #ececec;
    --bar-bg: #2a2a2a;
    margin: 2rem 0 0.5rem;
  }
  .site.dark .gallery {
    --frame-bg: #1d1d1d;
    --frame-line: #2c2c2c;
    --bar-bg: #2c2c2c;
  }
  .site .gallery-frame {
    padding: 1.25rem;
    background: var(--frame-bg);
    border: 1px solid var(--frame-line);
    border-radius: 6px;
  }
  .site .gallery-bar {
    display: flex;
    gap: 6px;
    padding: 9px 12px;
    background: var(--bar-bg);
    border-radius: 6px 6px 0 0;
  }
  .site .gallery-bar span {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.35);
  }
  .site .gallery-main {
    display: block;
    width: 100%;
    padding: 0;
    border: none;
    background: none;
    cursor: pointer;
  }
  .site .gallery-main img {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 10;
    object-fit: cover;
    object-position: top;
    border-radius: 0 0 6px 6px;
  }
  .site .gallery-thumbs {
    display: flex;
    gap: 0.75rem;
    margin-top: 0.9rem;
    overflow-x: auto;
    padding: 3px;
  }
  .site .gallery-thumb {
    flex: 1 1 0;
    min-width: 84px;
    padding: 0;
    border: 2px solid transparent;
    border-radius: 8px;
    background: none;
    cursor: pointer;
    opacity: 0.5;
    transition: opacity .15s ease, border-color .15s ease;
  }
  .site .gallery-thumb:hover { opacity: 0.85; }
  .site .gallery-thumb[aria-current="true"] {
    opacity: 1;
    border-color: var(--accent);
  }
  .site .gallery-thumb img {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 10;
    object-fit: cover;
    object-position: top;
    border-radius: 6px;
  }
  .site ul.project-list {
    margin: 0;
    padding-left: 1.1rem;
  }
  .site ul.project-list li { margin: 0.45rem 0; line-height: 1.55; }
  .site ul.project-list li::marker { color: var(--accent); }
  .site ul.project-list strong { color: inherit; font-weight: 400; }

  @media (prefers-reduced-motion: reduce) {
    .site * { transition: none !important; }
  }
  @media (max-width: 480px) {
    .site h1 { font-size: 1.75rem; }
    .site nav { gap: 1.1rem; }

    /* Stack dates under the company so the title gets the full width. */
    .site .experience-row {
      flex-direction: column;
      gap: 0.3rem;
    }
    .site .experience-meta {
      align-self: auto;
      text-align: left;
    }
  }
`;

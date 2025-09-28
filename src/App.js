import { useEffect, useState } from "react";
import styles from "./App.module.css";
import {schemaData} from "./Schema";

const getInitialTheme = () => {
  // Check localStorage
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) return savedTheme;

  // Else fallback to system preference
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  return prefersDark ? "dark" : "light";
};

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Toggle Function
  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  return (
    <>
      {/* Inject Schema */}
      <script type="application/ld+json">{JSON.stringify(schemaData)}</script>

      <div className={styles.container}>
        {/* Theme Toggle */}
        <button className={styles.themeToggle} onClick={toggleTheme}>
          {theme === "light" ? "🌙" : "☀️"}
        </button>

        {/* Hero Section */}
        <header className={styles.hero}>
          <h1>Anis Charolia</h1>
          <h2>Senior Frontend Developer</h2>
          <p>Building efficient, scalable, and elegant web solutions.</p>
          <a href="mailto:aneeshyderr@gmail.com" className={styles.cta}>
            Contact Me
          </a>
        </header>

        {/* About Section */}
        <section className={styles.section}>
          <h3>About Me</h3>
          <p>
            Passionate developer with 7 years of experience in frontend and
            backend development. Skilled in Wordpress and React.
          </p>
        </section>

        {/* Skills Section */}
        <section className={styles.section}>
          <h3>Skills</h3>
          <h4 className={styles.muteHeading}>Frontend & Web Standards</h4>
          <ul className={styles.tags}>
            <li>Semantic HTML5</li>
            <li>CSS3 / Flexbox / Grid</li>
            <li>Responsive Design</li>
            <li>Accessibility (a11y)</li>
          </ul>
          <h4 className={styles.muteHeading}>JavaScript & Frameworks</h4>
          <ul className={styles.tags}>
            <li>JavaScript (ES6+)</li>
            <li>React.js</li>
            <li>Next.js</li>
            <li>API Integration / REST</li>
          </ul>
          <h4 className={styles.muteHeading}>WordPress & Gutenberg</h4>
          <ul className={styles.tags}>
            <li>Gutenberg Block Development</li>
            <li>WordPress Theme Customization</li>
            <li>Custom Post Types & ACF</li>
            <li>PHP</li>
          </ul>
          <h4 className={styles.muteHeading}>Tools & Workflow</h4>
          <ul className={styles.tags}>
            <li>Git / GitHub</li>
            <li>Web Performance Optimization</li>
            <li>SEO-Friendly Development</li>
          </ul>
        </section>

        {/* Experience Section */}
        <section className={styles.section}>
          <h3>Experience</h3>
          <ul className={styles.timeline}>
            <li>
              <h4>Sr. Frontend Developer — Multidots</h4>
              <span>2022 - present</span>
              <p>
                Working with wordpress VIP clients like Rollingstone, Variety,
                Billboard and many more.
              </p>
            </li>
            <li>
              <h4>Frontend Developer — Multidots</h4>
              <span>2019 - 2022</span>
              <p>Collobrated with other agencies and provided web solutions.</p>
            </li>
            <li>
              <h4>Jr. Frontend Developer — Multidots</h4>
              <span>2018 - 2019</span>
              <p>Worked with enterprise clients to maintain their websites.</p>
            </li>
          </ul>
        </section>

        {/* Projects Section */}
        <section className={styles.section}>
          <h3>Projects</h3>
          <div className={styles.projects}>
            <div className={styles.card}>
              <h4>
                <a
                  className={styles.headingLink}
                  href="https://downloadshiabooks.com/"
                  target="_blank"
                >
                  Downloadshiabooks
                </a>
              </h4>
              <p>
                A wordpress website which lets user search books and download
                PDFs. 116k active users and 2.4M event counts per year.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <footer id="contact" className={styles.section}>
          <h3>Contact</h3>
          <p>
            <a href="mailto:aneeshyderr@gmail.com">Email</a>
          </p>
          <p>
            <a href="www.linkedin.com/in/anis-charolia">
              LinkedIn
              <svg
                height="12"
                width="12"
                fill="currentColor"
                data-astro-cid-j7pv25f6=""
              >
                {" "}
                <use
                  href="#icon-external"
                  fill="currentColor"
                  data-astro-cid-j7pv25f6=""
                ></use>{" "}
              </svg>
            </a>
          </p>
        </footer>
      </div>
    </>
  );
}

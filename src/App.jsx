import { useEffect, useState } from 'react';
import AOS from 'aos';

const resumeUrl = `${import.meta.env.BASE_URL}Dhanasri-Mylapilli-Resume.pdf`;
const scriptURL = 'https://script.google.com/macros/s/AKfycbwftAFsD6jakbm2NH_R34R_LVpZl8MVz6O6RK9YcZlhj4QsrLk1y7S_W6pBjZKmZ4Hy/exec';

const experience = [
  {
    role: 'Front-End Developer',
    company: 'Mylas Technologies',
    period: 'Oct 2026 — Present',
    current: true,
    description: 'Building and maintaining mobile experiences with React Native while contributing to web application development with React.js.',
    highlights: [
      'Create reusable components, screens, and navigation flows for mobile applications.',
      'Integrate REST APIs and manage dynamic data across application features.',
      'Improve UI, debug issues, and optimize application performance.'
    ]
  },
  {
    role: 'Junior Trainee',
    company: 'Mylas Technologies',
    period: 'Sep 2025 — Sep 2026',
    description: 'Developed responsive web and mobile applications as part of a collaborative product team.',
    highlights: [
      'Built reusable React.js components and responsive React Native screens.',
      'Integrated REST APIs and supported dynamic data binding.',
      'Tested, debugged, and refined interfaces for a reliable user experience.'
    ]
  }
];

const projects = [
  {
    title: 'Shopping Web Application',
    category: 'development',
    type: 'Web application',
    image: `${import.meta.env.BASE_URL}images/react1.jpg`,
    description: 'A responsive shopping experience built with React.js, reusable components, and interactive product views.',
    details: 'Designed and developed a structured shopping interface with product displays, navigation, and state-driven UI updates. Built with reusable React components to keep the experience consistent and easy to extend.',
    tags: ['React.js', 'JavaScript', 'HTML', 'CSS'],
    link: 'https://dhanasri0119.github.io/e-commerce-store/',
    featured: true
  },
  {
    title: 'Credit Card Application System',
    category: 'development',
    type: 'Full-stack application',
    image: `${import.meta.env.BASE_URL}images/bootstrap2.png`,
    description: 'An academic application for managing online credit card submissions and tracking their status.',
    details: 'Focused on applicant management, application status tracking, and responsive interfaces. The project combines a Django backend with a Bootstrap-based UI and SQLite storage.',
    tags: ['Python', 'Django', 'Bootstrap', 'SQLite'],
    featured: true
  },
  {
    title: 'Spotify UI / Case Study',
    category: 'design',
    type: 'Product design',
    image: `${import.meta.env.BASE_URL}images/figma3.jpg`,
    description: 'A music app case study exploring clear navigation, visual consistency, and user-friendly flows.',
    details: 'Explored the Spotify experience through interface design and a case study, with a focus on approachable layouts, information hierarchy, and responsive product thinking.',
    tags: ['Figma', 'UI/UX', 'Prototyping'],
    link: `${import.meta.env.BASE_URL}Figma/spotify%20case%20study.pdf`,
    featured: true
  },
  {
    title: 'Designer World',
    category: 'development',
    type: 'Responsive website',
    image: `${import.meta.env.BASE_URL}images/html1.jpg`,
    description: 'A responsive website project built with HTML and CSS.',
    details: 'A front-end practice project focused on a clean page structure and responsive styling.',
    tags: ['HTML', 'CSS'],
    link: 'https://dhanasri0119.github.io/designer/'
  },
  {
    title: 'Rapido App Prototype',
    category: 'design',
    type: 'Mobile prototype',
    image: `${import.meta.env.BASE_URL}images/figma2.jpg`,
    description: 'A mobile experience prototype designed around a simple booking flow.',
    details: 'A Figma prototype exploring a mobile ride-booking experience, with clear steps and intuitive screen-to-screen navigation.',
    tags: ['Figma', 'Mobile UI', 'Prototyping'],
    link: 'https://www.figma.com/proto/xSIrhNURgi1xgCyyj20MX2/Rapido?node-id=2-2&starting-point-node-id=2%3A2&t=mwpgoao8m41nSE1O-1'
  },
  {
    title: 'Travel Flyer',
    category: 'design',
    type: 'Visual design',
    image: `${import.meta.env.BASE_URL}images/photoshop.jpg`,
    description: 'A promotional travel flyer designed with Adobe Photoshop.',
    details: 'A visual design exercise focused on balancing a strong travel image, typography, and clear promotional content.',
    tags: ['Photoshop', 'Visual design'],
    link: `${import.meta.env.BASE_URL}photoshop/flyer%20travel.png`
  }
];

const skillGroups = [
  { title: 'Web development', icon: 'fa-code', skills: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap'] },
  { title: 'Mobile development', icon: 'fa-mobile-screen-button', skills: ['React Native CLI', 'React Navigation', 'Responsive UI'] },
  { title: 'Data & state', icon: 'fa-arrows-rotate', skills: ['REST APIs', 'Fetch API', 'Redux Toolkit', 'RTK Query', 'Dynamic data'] },
  { title: 'Tools & quality', icon: 'fa-screwdriver-wrench', skills: ['Git', 'GitHub', 'VS Code', 'Swagger', 'Debugging', 'Performance'] }
];

function ArrowIcon({ diagonal = false }) {
  return <i className={`fa-solid ${diagonal ? 'fa-arrow-up-right-from-square' : 'fa-arrow-right'}`} aria-hidden="true" />;
}

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [formStatus, setFormStatus] = useState({ type: '', message: '' });
  const [sending, setSending] = useState(false);
  const visibleProjects = projects.filter((project) => filter === 'all' || project.category === filter);

  useEffect(() => {
    AOS.init({ once: true, duration: 700, offset: 60 });
    const sectionIds = ['home', 'about', 'experience', 'work', 'skills', 'contact'];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [selectedProject]);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
      document.documentElement.style.setProperty('--scroll-progress', `${progress}%`);
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  useEffect(() => {
    AOS.refresh();
  }, [filter]);

  const submitForm = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setSending(true);
    setFormStatus({ type: '', message: '' });
    try {
      const response = await fetch(scriptURL, { method: 'POST', body: new FormData(form) });
      if (!response.ok) throw new Error('The message could not be sent. Please try again.');
      form.reset();
      setFormStatus({ type: 'success', message: 'Thanks for reaching out — your message has been sent.' });
    } catch (error) {
      setFormStatus({ type: 'error', message: error.message || 'Something went wrong. Please email me instead.' });
    } finally {
      setSending(false);
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <header className="site-header">
        <div className="nav-shell">
          <a className="brand" href="#home" onClick={closeMenu} aria-label="Dhana, home">
            <span className="brand-mark">D<span>.</span></span>
            <span className="brand-name">Dhana Mylapilli<small>FRONT-END DEVELOPER</small></span>
          </a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            <i className={`fa-solid ${menuOpen ? 'fa-xmark' : 'fa-bars'}`} />
          </button>
          <nav className={`site-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
            {[['about', 'About'], ['experience', 'Experience'], ['work', 'Projects'], ['skills', 'Toolkit'], ['contact', 'Contact']].map(([id, label]) => (
              <a key={id} href={`#${id}`} className={activeSection === id ? 'is-active' : ''} onClick={closeMenu}>{label}</a>
            ))}
            <a className="nav-resume" href={resumeUrl} target="_blank" rel="noreferrer">Resume <ArrowIcon diagonal /></a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero-section section-wrap" id="home">
          <div className="hero-copy" data-aos="fade-up">
            <div className="availability"><span className="availability-dot" /> OPEN TO GREAT OPPORTUNITIES</div>
            <p className="eyebrow">HELLO, I’M</p>
            <h1>Dhana<br /><span className="hero-outline">Mylapilli.</span></h1>
            <p className="hero-role">Front-End Developer <span>/</span> React.js <span>/</span> React Native</p>
            <p className="hero-intro">I build responsive web and mobile experiences with thoughtful interfaces, reusable components, and reliable API integrations.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore my work <ArrowIcon /></a>
              <a className="button button-secondary" href={resumeUrl} target="_blank" rel="noreferrer"><i className="fa-regular fa-file-lines" /> View resume</a>
            </div>
            <div className="hero-links">
              <a href="mailto:dhanasri0119@gmail.com"><i className="fa-regular fa-envelope" /> dhanasri0119@gmail.com</a>
              <a href="https://www.linkedin.com/in/dhanasri818" target="_blank" rel="noreferrer"><i className="fa-brands fa-linkedin-in" /> LinkedIn</a>
              <span><i className="fa-solid fa-location-dot" /> Visakhapatnam, India</span>
            </div>
          </div>
          <div className="hero-visual" data-aos="fade-left" data-aos-delay="150">
            <div className="hero-grid" />
            <div className="portrait-frame">
              <img src={`${import.meta.env.BASE_URL}images/dhanasri.jpeg`} alt="Dhana Mylapilli" />
              <div className="portrait-caption"><span>BUILDING FOR PEOPLE</span><i className="fa-solid fa-arrow-down" /></div>
            </div>
            <div className="floating-card floating-card-top"><span className="floating-icon"><i className="fa-brands fa-react" /></span><span>React<br /><small>Web + Mobile</small></span></div>
            <div className="floating-card floating-card-bottom"><span className="status-ring"><i className="fa-solid fa-check" /></span><span>UI that feels<br /><small>as good as it works</small></span></div>
            <span className="visual-index">01 — 06</span>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><i className="fa-solid fa-arrow-down" /></a>
        </section>

        <section className="intro-section section-wrap" id="about">
          <div className="section-label" data-aos="fade-up"><span>01</span> A LITTLE ABOUT ME</div>
          <div className="intro-grid">
            <h2 data-aos="fade-up">Thoughtful code.<br /><span>Human-first design.</span></h2>
            <div className="intro-copy" data-aos="fade-up" data-aos-delay="100">
              <p>I’m a front-end developer working across web and mobile, turning ideas into responsive, easy-to-use digital products. At Mylas Technologies, I build with React.js and React Native, create reusable UI, and connect experiences to real-world data through REST APIs.</p>
              <p>I care about the details behind a great experience: clear interaction, thoughtful performance, and interfaces that work beautifully across screens.</p>
              <a className="text-link" href="#experience">More about my journey <ArrowIcon /></a>
            </div>
          </div>
          <div className="metrics-row" data-aos="fade-up">
            <div><strong>React</strong><span>WEB DEVELOPMENT</span></div>
            <div><strong>Native</strong><span>MOBILE EXPERIENCES</span></div>
            <div><strong>REST</strong><span>API INTEGRATION</span></div>
            <div><strong>UI/UX</strong><span>DESIGN MINDED</span></div>
          </div>
        </section>

        <section className="experience-section section-wrap" id="experience">
          <div className="section-label" data-aos="fade-up"><span>02</span> EXPERIENCE</div>
          <div className="section-heading-row" data-aos="fade-up">
            <h2>Where I’ve been<br /><span>making an impact.</span></h2>
            <p>Growing through hands-on product work, collaboration, and a steady focus on better user experiences.</p>
          </div>
          <div className="timeline">
            {experience.map((item, index) => (
              <article className="timeline-item" key={item.role} data-aos="fade-up">
                <div className="timeline-marker"><span /></div>
                <div className="timeline-period">{item.period}{item.current && <span className="current-pill">CURRENT</span>}</div>
                <div className="timeline-content">
                  <p className="timeline-company">{item.company}</p>
                  <h3>{item.role}</h3>
                  <p className="timeline-description">{item.description}</p>
                  <ul>{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
                </div>
                <span className="timeline-index">0{index + 1}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="work-section section-wrap" id="work">
          <div className="section-label" data-aos="fade-up"><span>03</span> SELECTED WORK</div>
          <div className="section-heading-row work-heading" data-aos="fade-up">
            <h2>Ideas made<br /><span>interactive.</span></h2>
            <p>A few projects that reflect how I think about building useful products and creating clear, engaging interfaces.</p>
          </div>
          <div className="project-toolbar">
            <div className="filter-tabs" role="group" aria-label="Filter projects">
              {[['all', 'All work'], ['development', 'Development'], ['design', 'UI / UX']].map(([value, label]) => (
                <button key={value} type="button" className={filter === value ? 'selected' : ''} aria-pressed={filter === value} onClick={() => setFilter(value)}>{label}</button>
              ))}
            </div>
            <span className="project-count">{String(visibleProjects.length).padStart(2, '0')} PROJECTS</span>
          </div>
          <div className="project-grid">
            {visibleProjects.map((project, index) => (
              <button className={`project-card ${project.featured ? 'project-featured' : ''}`} type="button" key={project.title} onClick={() => setSelectedProject(project)} data-aos="fade-up" data-aos-delay={(index % 2) * 100} aria-label={`View details for ${project.title}`}>
                <span className="project-image-wrap"><img src={project.image} alt="" loading="lazy" /><span className="project-open"><ArrowIcon diagonal /></span></span>
                <span className="project-meta"><span>{project.type}</span><span>{project.category === 'design' ? 'DESIGN' : 'DEVELOPMENT'}</span></span>
                <span className="project-title">{project.title}</span>
                <span className="project-description">{project.description}</span>
                <span className="project-tags">{project.tags.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="toolkit-section section-wrap" id="skills">
          <div className="section-label" data-aos="fade-up"><span>04</span> MY TOOLKIT</div>
          <div className="section-heading-row" data-aos="fade-up">
            <h2>The tools behind<br /><span>the experience.</span></h2>
            <p>A practical toolkit for building, connecting, and refining web and mobile products.</p>
          </div>
          <div className="toolkit-grid">
            {skillGroups.map((group, index) => (
              <article className="toolkit-card" key={group.title} data-aos="fade-up" data-aos-delay={(index % 2) * 80}>
                <div className="toolkit-card-heading"><span><i className={`fa-solid ${group.icon}`} /></span><h3>{group.title}</h3></div>
                <div className="skill-list">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </article>
            ))}
          </div>
          <div className="learning-strip" data-aos="fade-up"><i className="fa-solid fa-graduation-cap" /><div><strong>Always learning</strong><span>UI/UX Design · MERN Full Stack · UI/UX for Beginners</span></div><i className="fa-solid fa-arrow-right" /></div>
        </section>

        <section className="education-section section-wrap" id="education">
          <div className="section-label" data-aos="fade-up"><span>05</span> EDUCATION</div>
          <div className="education-grid" data-aos="fade-up">
            <h2>Grounded in<br /><span>curiosity.</span></h2>
            <div className="education-list">
              <article><span>2022 — 2024</span><div><h3>Master of Computer Applications</h3><p>Srinivasa Institute of Management Studies, Andhra University</p></div><i className="fa-solid fa-arrow-up-right-from-square" /></article>
              <article><span>2019 — 2022</span><div><h3>Bachelor of Science</h3><p>Srinivasa Institute of Management Studies, Andhra University</p></div><i className="fa-solid fa-arrow-up-right-from-square" /></article>
            </div>
          </div>
          <div className="certification-line"><span>CERTIFICATIONS</span><p>Tech Mahindra SMART Academy <i /> NXTWAVE <i /> Simplilearn</p></div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-top">
            <div className="section-label" data-aos="fade-up"><span>06</span> LET’S CONNECT</div>
            <h2 data-aos="fade-up">Have something<br />good in <span>mind?</span></h2>
            <div className="contact-details" data-aos="fade-up">
              <a href="mailto:dhanasri0119@gmail.com">dhanasri0119@gmail.com <ArrowIcon diagonal /></a>
              <a href="tel:9000281498">+91 90002 81498 <ArrowIcon diagonal /></a>
              <a href="https://www.linkedin.com/in/dhanasri818" target="_blank" rel="noreferrer">LinkedIn profile <ArrowIcon diagonal /></a>
            </div>
          </div>
          <form className="contact-form" onSubmit={submitForm}>
            <div className="form-heading"><span>OR SEND A QUICK NOTE</span><i className="fa-regular fa-paper-plane" /></div>
            <div className="form-fields">
              <label>Your name<input type="text" name="Name" placeholder="How should I address you?" required /></label>
              <label>Email address<input type="email" name="Email" placeholder="you@example.com" required /></label>
              <label className="form-full">What’s on your mind?<textarea name="Message" placeholder="A little about your project or idea..." rows="3" required /></label>
            </div>
            <div className="form-footer"><button className="button button-primary" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send message'} <ArrowIcon /></button>{formStatus.message && <p className={`form-status ${formStatus.type}`} role="status">{formStatus.message}</p>}</div>
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand" href="#home"><span className="brand-mark">D<span>.</span></span><span className="brand-name">Dhana Mylapilli<small>FRONT-END DEVELOPER</small></span></a>
        <p>Designed with intention. Built with React.</p>
        <span>© {new Date().getFullYear()} Dhana Mylapilli</span>
      </footer>

      <a className="back-to-top" href="#home" aria-label="Back to top"><i className="fa-solid fa-arrow-up" /></a>

      {selectedProject && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedProject(null); }}>
          <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <button type="button" className="modal-close" aria-label="Close project details" onClick={() => setSelectedProject(null)}><i className="fa-solid fa-xmark" /></button>
            <img className="modal-image" src={selectedProject.image} alt="" />
            <div className="modal-content">
              <p className="modal-kicker">{selectedProject.type} <span>·</span> {selectedProject.category === 'design' ? 'UI / UX' : 'DEVELOPMENT'}</p>
              <h2 id="modal-title">{selectedProject.title}</h2>
              <p className="modal-description">{selectedProject.details}</p>
              <div className="project-tags modal-tags">{selectedProject.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              {selectedProject.link && <a className="button button-primary modal-link" href={selectedProject.link} target="_blank" rel="noreferrer">Open project <ArrowIcon diagonal /></a>}
            </div>
          </section>
        </div>
      )}
    </>
  );
}

export default App;

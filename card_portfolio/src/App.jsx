import { useEffect, useState } from 'react';
import './App.css';

// Update these details as your links change. Email and portfolio are optional.
const profile = {
  name: 'Kumkum',
  phone: '9560213665',
  email: 'kumkum19305@gmail.com',
  portfolio: 'https://portfolio-virid-seven-45.vercel.app/',
  linkedin: 'https://www.linkedin.com/in/kumkum-kumkum/',
  github: 'https://github.com/Kumkum41963',
  resume: 'https://drive.google.com/file/d/1EHIlvH77bT-veAebism8uxlyk7uaMDlb/view?usp=sharing',
  college: 'https://www.igdtuw.ac.in/'
};

function Icon({ name, size = 22 }) {
  const paths = {
    bolt: <path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z"/>,
    info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9h.01"/></>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/></>,
    moon: <path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z"/>,
    linkedin: <><path d="M5 9v10M5 5v.1M10 19V9m0 4c0-5 8-5 8 0v6"/><rect x="2" y="2" width="20" height="20" rx="3"/></>,
    github: <><path d="M9 19c-4 1-4-2-6-2m12 5v-4c0-1-.3-2-1-2 4-.5 6-2 6-6 0-2-1-3-2-4 0-1 0-2-.5-3-2 0-3 1-4 2a13 13 0 0 0-5 0C7 4 6 3 4 3c-.5 1-.5 2 0 3-1 1-2 2-2 4 0 4 2 5.5 6 6-.7.6-1 1-1 3v3"/></>,
    file: <><path d="M6 3h8l5 5v13H6zM14 3v6h5M9 13h7m-7 4h7"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
    arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
    phone: <path d="M5 3l4 1 1 5-3 2c2 3 3 4 6 6l2-3 5 1 1 4c-1 3-5 3-9 1C6 17 3 12 3 7c0-2 0-3 2-4Z"/>
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function KumLogo() {
  return <span className="logo" tabIndex="0" aria-label="Kumkum"><span>(KUM)<sup>2</sup></span><span className="logo-name">Kumkum</span></span>;
}

function Avatar({ theme, toggleTheme }) {
  const [contact, setContact] = useState(false);
  return <div className="avatar-wrap">
    <div className="avatar">
      <img src={`/avatar-${theme}.png`} alt="Illustrated avatar of Kumkum" />
    </div>
    <div className="phone-control">
      <button className="avatar-control phone-toggle" onClick={() => setContact(!contact)} aria-expanded={contact} aria-label="Show phone number">
        <Icon name="phone" size={18}/>
      </button>
      <a className={contact ? 'contact' : 'phone-hover'} href={`tel:${profile.phone}`}>{profile.phone}</a>
    </div>
    <button className="avatar-control theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} title="Toggle theme">
      <Icon name="bolt" size={19}/>
    </button>
  </div>;
}

function InfoButton() {
  const [open, setOpen] = useState(false);
  return <div className="info-wrap">
    <button className="info-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Profile information"><Icon name="info"/></button>
    {open && <div className="info-panel">
      <strong>Profile information</strong>
      {profile.portfolio && <a href={profile.portfolio} target="_blank" rel="noreferrer">Visit portfolio for more details ↗</a>}
      <button onClick={() => setOpen(false)}>Close</button>
    </div>}
  </div>;
}

function SocialIcons() {
  const links = [
    ['LinkedIn', 'linkedin', profile.linkedin],
    ['GitHub', 'github', profile.github],
    ['Resume', 'file', profile.resume],
    ...(profile.email ? [['Mail', 'mail', `mailto:${profile.email}`]] : [])
  ];
  return <nav className="socials" aria-label="Social links">
    {links.map(([label, icon, url]) => <a key={label} href={url} target={url.startsWith('https:') ? '_blank' : undefined} rel="noreferrer">
      <span className="social-icon"><Icon name={icon}/></span><span>{label}</span>
    </a>)}
  </nav>;
}

function ProfileHeader({ theme, toggleTheme }) {
  return <header>
    <div className="topbar"><KumLogo/><InfoButton/></div>
    <Avatar theme={theme} toggleTheme={toggleTheme}/>
    <h1>{profile.name}</h1>
    <p className="headline">Software Engineer | Full Stack | Agentic AI</p>
    <p className="college">ECE’27 · <a href={profile.college} target="_blank" rel="noreferrer">IGDTUW</a></p>
    <SocialIcons/>
  </header>;
}

function About() {
  return <section className="details">
    <h2>About me</h2>
    <p>ECE by degree, developer by curiosity, bringing the best of both worlds.</p>
    <p>I turn tears into code and ideas into things people can see, use, and interact with.</p>
    <p>Usually debugging something or questioning absolutely everything. 😭</p>
    <p>I am able to own problems end-to-end and intersect multiple disciplines seamlessly.</p>
  </section>;
}

function Experience() {
  return <section className="details experience">
    <h2>Experience</h2>
    <div className="experience-company">
      <span className="ti-mark" aria-label="Texas Instruments">ti</span>
      <div>
        <h3>Texas Instruments</h3>
        <p className="role">Data and Platforms Engineering Intern</p>
        <p className="date">May 2026 – Jul 2026 · Bangalore, India</p>
      </div>
    </div>
    <ul>
      <li>Built a 3-node MongoDB replica set on Kubernetes with Helm and ArgoCD.</li>
      <li>Automated Trino authorization tests, reducing manual validation by 80%.</li>
      <li>Unified Ranger audit logs with Prometheus, Grafana, and Solr for faster troubleshooting.</li>
    </ul>
  </section>;
}

function ProfileCard() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('profile-theme') === 'light' ? 'light' : 'dark'; }
    catch { return 'dark'; }
  });
  const [back, setBack] = useState(false);
  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');
  useEffect(() => {
    try { localStorage.setItem('profile-theme', theme); } catch { /* Storage may be unavailable. */ }
  }, [theme]);
  return <main className={`page ${theme}`}>
    <article className={`card${back ? ' is-flipped' : ''}`}>
      <div className="card-inner">
        <section className="card-face card-front" inert={back}>
          <ProfileHeader theme={theme} toggleTheme={toggleTheme}/>
          <div className="face"><About/></div>
          <button className="flip" onClick={() => setBack(true)}>
            Experience <span><Icon name="arrow" size={18}/></span>
          </button>
          <footer>Built with creativity &amp; water <span>(no caffeine)</span></footer>
        </section>
        <section className="card-face card-back" inert={!back}>
          <ProfileHeader theme={theme} toggleTheme={toggleTheme}/>
          <div className="face"><Experience/></div>
          <button className="flip" onClick={() => setBack(false)}>
            Back to profile <span className="reverse"><Icon name="arrow" size={18}/></span>
          </button>
          <footer>Built with creativity &amp; water <span>(no caffeine)</span></footer>
        </section>
      </div>
    </article>
  </main>;
}

export default ProfileCard;

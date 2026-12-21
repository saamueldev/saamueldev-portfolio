import { useEffect, useState } from 'react';
import { FaDatabase, FaDesktop, FaServer, FaWhatsapp } from 'react-icons/fa';
import {
  CheckIcon,
  CloseIcon,
  CopyIcon,
  DownloadIcon,
  ExternalIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MenuIcon,
  MoonIcon,
  SunIcon,
} from './components/Icons';
import { SkillLogo } from './components/SkillLogo';
import {
  profile,
  projectsList,
  skillCategories,
  translations,
} from './data/portfolio';
import './App.css';

function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark';
  const saved = window.localStorage.getItem('portfolio-theme');
  if (saved === 'light' || saved === 'dark') return saved;
  return 'dark';
}

function getInitialLanguage() {
  if (typeof window === 'undefined') return 'pt';
  return window.localStorage.getItem('portfolio-language') === 'en' ? 'en' : 'pt';
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [lang, setLang] = useState(getInitialLanguage);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [skillTab, setSkillTab] = useState('all');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const t = translations[lang];

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('lang', lang === 'pt' ? 'pt-BR' : 'en');
    window.localStorage.setItem('portfolio-theme', theme);
    window.localStorage.setItem('portfolio-language', lang);
    document.title = lang === 'pt' ? 'Samuel Rocha | Portfólio' : 'Samuel Rocha | Portfolio';
  }, [theme, lang]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  useEffect(() => {
    const ids = ['hero', 'sobre', 'projetos', 'skills', 'timeline', 'contato'];
    let frame = 0;
    const updateActiveSection = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        let active = ids[0];
        ids.forEach((id) => {
          const section = document.getElementById(id);
          if (section && section.getBoundingClientRect().top <= 150) active = id;
        });
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
          active = ids[ids.length - 1];
        }
        setActiveSection(active);

        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)) : 0;
        setScrollProgress(progress);
      });
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const displayedSkills =
    skillTab === 'all'
      ? skillCategories.flatMap((cat) => cat.items)
      : (skillCategories.find((cat) => cat.id === skillTab)?.items ?? []);

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    setMenuOpen(false);
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  /* Gráfico do GitHub temporariamente comentado até manter frequência constante de commits:
  const chartColor = theme === 'dark' ? 'A855F7' : '7C3AED';
  const chartUrl = `https://ghchart.rshah.org/${chartColor}/${profile.githubUser}`;
  */

  return (
    <div className="portfolio-shell">
      <header className="site-header">
        <div className="container header-inner">
          <a href="#hero" className="brand-name" onClick={(e) => handleNavClick(e, 'hero')}>
            {profile.displayName}
          </a>

          <nav
            id="primary-navigation"
            className={`nav-links ${menuOpen ? 'open' : ''}`}
            aria-label={lang === 'pt' ? 'Navegação principal' : 'Main navigation'}
          >
            {t.nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={activeSection === item.id ? 'location' : undefined}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              >
                <span className="nav-text">{item.label}</span>
                <span className="active-underline" aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <div className="lang-switch" role="group" aria-label={lang === 'pt' ? 'Idioma' : 'Language'}>
              <button
                type="button"
                onClick={() => setLang('pt')}
                aria-pressed={lang === 'pt'}
                className={`lang-btn ${lang === 'pt' ? 'active' : ''}`}
              >
                PT
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
              className="theme-toggle"
              aria-label={
                theme === 'light'
                  ? lang === 'pt'
                    ? 'Ativar modo noturno'
                    : 'Enable dark mode'
                  : lang === 'pt'
                    ? 'Ativar modo claro'
                    : 'Enable light mode'
              }
              title={
                theme === 'light'
                  ? lang === 'pt'
                    ? 'Modo noturno'
                    : 'Dark mode'
                  : lang === 'pt'
                    ? 'Modo claro'
                    : 'Light mode'
              }
            >
              {theme === 'light' ? <MoonIcon /> : <SunIcon />}
            </button>

            <button
              type="button"
              className="menu-toggle"
              aria-label={
                menuOpen
                  ? lang === 'pt'
                    ? 'Fechar menu'
                    : 'Close menu'
                  : lang === 'pt'
                    ? 'Abrir menu'
                    : 'Open menu'
              }
              aria-expanded={menuOpen}
              aria-controls="primary-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        <div className="scroll-progress-track" aria-hidden="true">
          <div className="scroll-progress-fill" style={{ width: `${scrollProgress}%` }} />
        </div>
      </header>

      <a className="skip-link" href="#main-content">
        {lang === 'pt' ? 'Pular para o conteúdo' : 'Skip to content'}
      </a>

      <main id="main-content" className="container main-content" tabIndex="-1">
        <section id="hero" className="hero-section">
          <div className="hero-copy">
            <div className="hero-intro">
              <div className="hero-identity">
                <h1 className="hero-title">
                  {profile.firstName} <span>{profile.lastName}</span>
                </h1>

                <div className="hero-role-row">
                  <p className="hero-role-line">
                    {t.hero.rolePrefix} <strong>{t.hero.roleHighlight}</strong>
                  </p>
                </div>
              </div>
            </div>

            <p className="hero-summary">{t.hero.summary}</p>

            <div className="hero-dock">
              <a
                href={profile.resumeUrl}
                download={profile.resumeFileName}
                className="btn btn-primary"
              >
                <DownloadIcon />
                <span>{t.hero.ctaResume}</span>
              </a>

              <a href="#projetos" className="btn btn-secondary" onClick={(e) => handleNavClick(e, 'projetos')}>
                <span>{t.hero.ctaProjects}</span>
              </a>

              <div className="hero-socials" aria-label={lang === 'pt' ? 'Redes e contato' : 'Social and contact links'}>
                <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="hero-social-link" aria-label="LinkedIn" title="LinkedIn">
                  <LinkedInIcon size={20} />
                </a>
                <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="hero-social-link" aria-label="GitHub" title="GitHub">
                  <GitHubIcon size={21} />
                </a>
                <a href={gmailHref} target="_blank" rel="noreferrer" className="hero-social-link" aria-label="E-mail" title={profile.email}>
                  <MailIcon size={21} />
                </a>
                <a href={profile.phoneHref} target="_blank" rel="noreferrer" className="hero-social-link" aria-label="WhatsApp" title="WhatsApp">
                  <FaWhatsapp size={21} />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="sobre" className="section-block">
          <div className="section-heading-left">
            <h2 className="section-kicker-bar">{t.about.title}</h2>
            <p className="section-subtitle">{t.about.subtitle}</p>
          </div>

          <div className="about-editorial">
            <article className="about-story-card">
              <div className="about-paragraphs">
                <p className="about-lead">{t.about.lead}</p>
                {t.about.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="about-box-text">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="about-meta-line">{t.about.metaLine}</div>
            </article>

            <div className="about-pillars">
              {t.about.pillars.map((pillar) => {
                const PillarIcon =
                  pillar.id === 'frontend'
                    ? FaDesktop
                    : pillar.id === 'backend'
                      ? FaServer
                      : FaDatabase;
                return (
                  <article key={pillar.id} className="pillar-item pillar-card-stacked">
                    <div className="pillar-header-row">
                      <PillarIcon size={18} className="pillar-icon" aria-hidden="true" />
                      <h3 className="pillar-title">{pillar.title}</h3>
                    </div>
                    <p className="about-box-text">{pillar.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="projetos" className="section-block">
          <div className="section-heading-left">
            <h2 className="section-kicker-bar">
              {t.projects.titlePrefix} {t.projects.titleHighlight}
            </h2>
            <p className="section-subtitle">{t.projects.subtitle}</p>
          </div>

          <div className="projects-grid">
            {projectsList.map((project, index) => (
              <article key={project.title} className="project-card">
                <div className="project-preview-bar">
                  <div className="project-preview-heading">
                    <span className="project-index">0{index + 1}</span>
                    <span className="project-category">
                      {lang === 'pt' ? project.categoryPt : project.categoryEn}
                    </span>
                  </div>
                </div>

                {project.image && (
                  <div className="project-cover">
                    <img
                      src={project.image}
                      alt={`Prévia do projeto ${project.title}`}
                      className="project-cover-img"
                      loading="lazy"
                    />
                  </div>
                )}

                <div className="project-body">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">
                    {lang === 'pt' ? project.descPt : project.descEn}
                  </p>

                  <ul className="project-highlights">
                    {(lang === 'pt' ? project.highlightsPt : project.highlightsEn).map((item) => (
                      <li key={item} className="project-highlight-item">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="project-footer">
                  <ul className="tag-list">
                    {project.stack.map((tech) => (
                      <li key={tech} className="tech-tag">
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="project-links">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      <GitHubIcon size={14} />
                      <span>{t.projects.repoLabel}</span>
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project-link"
                      >
                        <ExternalIcon />
                        <span>{t.projects.liveLabel}</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Gráfico de contribuições do GitHub comentado temporariamente até manter frequência constante de commits:
          <div className="contrib-card">
            <div className="contrib-header">
              <h3 className="contrib-title">{t.projects.contributionsTitle}</h3>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="contrib-sub"
              >
                {t.projects.contributionsSub}
              </a>
            </div>
            <div className="contrib-chart-wrap">
              <img
                src={chartUrl}
                alt={lang === 'pt' ? `Gráfico de contribuições no GitHub de ${profile.githubUser}` : `GitHub contribution chart for ${profile.githubUser}`}
                className="contrib-chart"
                loading="lazy"
              />
            </div>
          </div>
          */}
        </section>

        <section id="skills" className="section-block">
          <div className="section-heading-left">
            <h2 className="section-kicker-bar">{t.skills.title}</h2>
            <p className="section-subtitle">{t.skills.subtitle}</p>
          </div>

          <div className="skills-tabs" role="tablist" aria-label={lang === 'pt' ? 'Categorias de tecnologias' : 'Technology categories'}>
            {t.skills.tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={skillTab === tab.id}
                onClick={() => setSkillTab(tab.id)}
                className={`skills-tab ${skillTab === tab.id ? 'active' : ''}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="skills-matrix-grid">
            {displayedSkills.map((skill) => (
              <article key={skill.name} className="skill-matrix-card">
                <div className="skill-matrix-top">
                  <span className="skill-code-badge">
                    <SkillLogo name={skill.name} />
                  </span>
                  <h3 className="skill-matrix-name">{skill.name}</h3>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="timeline" className="section-block">
          <div className="section-heading-left">
            <h2 className="section-kicker-bar">{t.timeline.title}</h2>
            <p className="section-subtitle">{t.timeline.subtitle}</p>
          </div>

          <div className="timeline-track">
            {t.timeline.items.map((item) => (
              <article key={item.title} className="timeline-item">
                <span className="timeline-period">{item.period}</span>
                <h3 className="timeline-title">{item.title}</h3>
                <p className="timeline-place">{item.place}</p>
                <p className="timeline-detail">{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contato" className="section-block">
          <div className="contact-hero-card">
            <span className="contact-version">{t.contact.badge}</span>
            <h2 className="section-title-lg">
              {t.contact.titlePrefix} <span>{t.contact.titleHighlight}</span>
            </h2>
            <p className="section-subtitle">{t.contact.subtitle}</p>

            <div className="contact-actions">
              <a
                href={profile.resumeUrl}
                download={profile.resumeFileName}
                className="btn btn-primary"
              >
                <DownloadIcon />
                <span>{t.contact.resumeBtn}</span>
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <LinkedInIcon />
                <span>LinkedIn</span>
              </a>

              <div className="email-action-group">
                <a href={gmailHref} target="_blank" rel="noreferrer" className="btn btn-secondary email-action-main">
                  <MailIcon />
                  <span>{t.contact.emailBtn}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn btn-secondary email-action-copy"
                  aria-label={copiedEmail ? t.contact.copiedBtn : t.contact.copyBtn}
                  title={copiedEmail ? t.contact.copiedBtn : t.contact.copyBtn}
                >
                  {copiedEmail ? <CheckIcon /> : <CopyIcon />}
                </button>
              </div>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <GitHubIcon />
                <span>GitHub</span>
              </a>

              <a
                href={profile.phoneHref}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <FaWhatsapp size={18} style={{ color: '#25D366' }} aria-hidden="true" />
                <span>{t.contact.whatsappBtn}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-bar">
          <span className="footer-copy">
            © {lang === 'pt' ? 'Todos os Direitos Reservados' : 'All Rights Reserved'} -{' '}
            {profile.fullName}.
          </span>

          <div className="footer-socials" aria-label={lang === 'pt' ? 'Links de contato' : 'Contact links'}>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="footer-social-link"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <LinkedInIcon size={17} />
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="footer-social-link"
              aria-label="GitHub"
              title="GitHub"
            >
              <GitHubIcon size={18} />
            </a>
            <a
              href={gmailHref}
              target="_blank"
              rel="noreferrer"
              className="footer-social-link"
              aria-label="E-mail"
              title={profile.email}
            >
              <MailIcon size={18} />
            </a>
            <a
              href={profile.phoneHref}
              target="_blank"
              rel="noreferrer"
              className="footer-social-link"
              aria-label="WhatsApp"
              title="WhatsApp"
            >
              <FaWhatsapp size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

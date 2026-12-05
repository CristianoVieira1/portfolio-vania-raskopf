"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { education, experiences, internship, profile, skills } from "@/data/profile";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "↓"}</span>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const update = () => {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(range > 0 ? window.scrollY / range : 0);
      setHasScrolled(window.scrollY > 24);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach(target => target.classList.add("is-visible"));
      return;
    }
    document.documentElement.classList.add("reveal-enabled");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
    targets.forEach(target => observer.observe(target));
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("reveal-enabled");
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="reading-progress" style={{ transform: `scaleX(${scrollProgress})` }} aria-hidden="true" />
      <header className={hasScrolled ? "site-header is-scrolled" : "site-header"}>
        <a className="wordmark" href="#inicio" onClick={closeMenu} aria-label="Vânia Raskopf, início">VR<span>.</span></a>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="site-navigation" onClick={() => setMenuOpen(!menuOpen)}>
          <span>{menuOpen ? "Fechar" : "Menu"}</span><i aria-hidden="true" className={menuOpen ? "menu-icon is-open" : "menu-icon"} />
        </button>
        <nav id="site-navigation" className={menuOpen ? "site-nav is-open" : "site-nav"} aria-label="Navegação principal">
          <a href="#sobre" onClick={closeMenu}>Sobre</a>
          <a href="#trajetoria" onClick={closeMenu}>Trajetória</a>
          <a href="#formacao" onClick={closeMenu}>Formação</a>
          <a href="#contato" className="nav-contact" onClick={closeMenu}>Contato <Arrow diagonal /></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="hero-grain" aria-hidden="true" />
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" />Vânia Raskopf · Enfermeira</p>
            <h1 id="hero-title">Conhecimento que cuida.<br /><em>Presença que acolhe.</em></h1>
            <p className="hero-intro">Sou <strong>{profile.name}</strong>, enfermeira graduada com 13 anos de experiência assistencial como técnica de enfermagem.</p>
            <div className="hero-actions">
              <a className="button button-light" href="#trajetoria">Conheça minha trajetória <Arrow diagonal /></a>
              <a className="text-link" href={`${basePath}/documents/vania-raskopf-curriculo.pdf`} download>Download do currículo <span aria-hidden="true">↓</span></a>
            </div>
            <p className="hero-location">Canela · Gramado · Serra Gaúcha <span>RS, Brasil</span></p>
          </div>
          <div className="hero-portrait-wrap">
            <div className="portrait-frame">
              <Image className="hero-portrait" src={`${basePath}/images/vania-raskopf.webp`} alt="Vânia Raskopf, enfermeira" width={898} height={1600} priority unoptimized sizes="(max-width: 760px) 82vw, 38vw" />
            </div>
            <div className="portrait-caption"><span>01 / 05</span><span>Enfermagem com experiência e propósito</span></div>
            <div className="portrait-seal" aria-hidden="true"><span>VR</span><small>cuidar · servir</small></div>
          </div>
          <a className="scroll-cue" href="#sobre"><span>Role para descobrir</span><i aria-hidden="true" /></a>
          <span className="hero-index" aria-hidden="true">PORTFÓLIO PROFISSIONAL · 2026</span>
        </section>

        <section className="credibility" aria-label="Resumo profissional">
          <div className="credibility-label">Uma trajetória construída<br />no cuidado diário</div>
          <div className="credibility-item"><strong>13<span>+</span></strong><span>anos na<br />enfermagem</span></div>
          <div className="credibility-item"><strong>2025</strong><span>graduação em<br />Enfermagem</span></div>
          <div className="credibility-item"><strong>04</strong><span>instituições<br />de saúde</span></div>
          <div className="credibility-note">Experiência em diferentes contextos assistenciais — da UTI à atenção ambulatorial.</div>
        </section>

        <section className="about section-pad" id="sobre">
          <div className="section-kicker" data-reveal><span>01</span><span>Sobre mim</span></div>
          <div className="about-layout" data-reveal>
            <h2>Uma nova etapa,<br /><em>com raízes profundas.</em></h2>
            <div className="about-body">
              <p className="about-lead">Minha história na enfermagem começou há 13 anos, ao lado de pacientes e equipes em ambientes hospitalares de alta complexidade.</p>
              <p>Ao longo desse percurso, atuei como técnica de enfermagem em instituições de referência, em áreas como UTI adulto e neonatal, centro obstétrico, bloco cirúrgico, vacinação, cardiologia e diagnóstico por imagem. Essa vivência ampliou meu olhar para as necessidades de cada pessoa e para a importância de um cuidado atento e seguro.</p>
              <p>Em 2025, concluí a graduação em Enfermagem. Agora, busco uma oportunidade como enfermeira para unir a formação acadêmica à experiência assistencial que construí na prática, com responsabilidade, colaboração e respeito à singularidade de cada paciente.</p>
              <a className="underlined-link" href="#contato">Vamos conversar <Arrow diagonal /></a>
            </div>
          </div>
        </section>

        <section className="experience section-pad" id="trajetoria">
          <div className="section-kicker section-kicker-light" data-reveal><span>02</span><span>Experiência profissional</span></div>
          <div className="section-heading-row" data-reveal><h2>Aprendizado em<br /><em>cada ambiente.</em></h2><p>Experiências distintas, um mesmo compromisso: cuidar com atenção, técnica e humanidade.</p></div>
          <div className="timeline">
            <article className="timeline-entry internship-entry" data-reveal>
              <div className="timeline-date">2024 — 2025</div><div className="timeline-marker" aria-hidden="true" />
              <div className="timeline-content"><p className="timeline-type">Estágio curricular · graduação</p><h3>{internship.organization}</h3><p className="role-line">{internship.role} <span>· {internship.location}</span></p><p className="setting">{internship.setting}</p><ul>{internship.highlights.map(item => <li key={item}>{item}</li>)}</ul></div>
            </article>
            {experiences.map((experience, index) => (
              <article className="timeline-entry" data-reveal key={experience.organization}>
                <div className="timeline-date">{experience.period}</div><div className="timeline-marker" aria-hidden="true" />
                <div className="timeline-content"><p className="timeline-type">Experiência profissional · técnica de enfermagem</p><h3>{experience.organization}</h3><p className="role-line">{experience.role} <span>· {experience.location}</span></p><p className="setting">{experience.setting}</p><ul>{experience.highlights.map(item => <li key={item}>{item}</li>)}</ul></div>
                <span className="experience-index" aria-hidden="true">0{index + 1}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="education section-pad" id="formacao">
          <div className="section-kicker" data-reveal><span>03</span><span>Formação</span></div>
          <div className="education-layout" data-reveal><div><h2>Base sólida.<br /><em>Olhar em evolução.</em></h2><p className="education-note">Formação contínua para qualificar o cuidado e ampliar possibilidades de atuação.</p></div>
            <div className="education-list">{education.map((item, index) => <article className="education-item" data-reveal key={item.title}><span className="education-number">0{index + 1}</span><div><p className="education-kind">{item.kind}</p><h3>{item.title}</h3><p>{item.institution}</p></div><span className={item.status === "Em andamento" ? "education-status ongoing" : "education-status"}>{item.status}</span></article>)}</div>
          </div>
        </section>

        <section className="skills section-pad" aria-labelledby="skills-title">
          <div className="section-kicker" data-reveal><span>04</span><span>Áreas de atuação e conhecimento</span></div>
          <div className="skills-heading" data-reveal><h2 id="skills-title">Experiência que<br /><em>se traduz em cuidado.</em></h2><p>Conhecimentos desenvolvidos na formação e na prática assistencial.</p></div>
          <div className="skill-columns">{skills.map((group, index) => <article className="skill-group" data-reveal key={group.title}><span className="skill-number">0{index + 1}</span><h3>{group.title}</h3><ul>{group.items.map(skill => <li key={skill}>{skill}</li>)}</ul></article>)}</div>
        </section>

        <section className="manifesto" aria-label="Filosofia do cuidado">
          <p className="eyebrow" data-reveal><span className="eyebrow-line" />A essência do cuidado</p>
          <blockquote data-reveal>“Cada paciente carrega uma história. A enfermagem é a oportunidade de fazer parte dela com conhecimento, responsabilidade e humanidade.”</blockquote>
          <div className="manifesto-rule" />
          <div className="manifesto-pillars"><span>Humanização</span><span>Ética</span><span>Excelência assistencial</span><span>Segurança do paciente</span><span>Aprendizado contínuo</span></div>
        </section>

        <section className="contact section-pad" id="contato">
          <div className="section-kicker" data-reveal><span>05</span><span>Contato & oportunidades</span></div>
          <div className="contact-layout" data-reveal><div><p className="eyebrow"><span className="eyebrow-line" />Disponível para novas oportunidades</p><h2>O próximo capítulo<br />pode começar <em>aqui.</em></h2><p className="contact-intro">Busco oportunidades como enfermeira em hospitais, clínicas e serviços de saúde em Canela, Gramado e na Serra Gaúcha.</p><a className="button button-dark" href={`mailto:${profile.email}`}>Vamos conversar <Arrow diagonal /></a></div>
            <div className="contact-details"><a href={`mailto:${profile.email}`}><span>E-mail</span>{profile.email}<Arrow diagonal /></a><a href={profile.phoneHref} target="_blank" rel="noreferrer"><span>WhatsApp</span>{profile.phone}<Arrow diagonal /></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><span>LinkedIn</span>Perfil profissional<Arrow diagonal /></a><div className="contact-availability"><span>Localização</span>{profile.location}<small>{profile.availability}</small></div><a className="resume-link" href={`${basePath}/documents/vania-raskopf-curriculo.pdf`} download><span>Currículo em PDF</span>Baixar currículo <span aria-hidden="true">↓</span></a></div>
          </div>
        </section>
      </main>
      <footer className="site-footer"><a className="wordmark" href="#inicio">VR<span>.</span></a><p>Vânia Raskopf <span>·</span> Enfermeira</p><a href="#inicio">Voltar ao início ↑</a><small>© 2026 · Feito com cuidado.</small></footer>
    </>
  );
}

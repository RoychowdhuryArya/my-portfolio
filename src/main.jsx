import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import './style.css';

const projects = [
  { n: '01', title: 'Codebase Guardian', tag: 'PYTHON / AI TOOLING', copy: 'An AI-powered coding assistant that analyzes git pushes for breaking changes, principle violations, and fix suggestions.', color: 'lime', url: 'https://github.com/RoychowdhuryArya/codebase-guardian' },
  { n: '02', title: 'Quizmaniac BEings', tag: 'HTML / COMMUNITY', copy: 'A website built for the Quizmaniac BEings community at IIEST Shibpur — making curiosity feel like a team sport.', color: 'orange', url: 'https://github.com/RoychowdhuryArya/QMB_website' },
  { n: '03', title: 'Weather App', tag: 'JAVASCRIPT / WEB', copy: 'A focused, practical web app that turns live weather data into a simple everyday interface.', color: 'blue', url: 'https://github.com/RoychowdhuryArya/WeatherApp' }
];

function App() {
  return <div className="site-shell">
    <nav><a className="logo" href="#top">AR<span>✳</span></a><div className="nav-links"><a href="#about">about</a><a href="#work">work</a><a href="#contact">contact</a></div><a className="pill small" href="#contact">say hello <ArrowUpRight size={14}/></a></nav>
    <main id="top">
      <section className="hero"><div className="eyebrow"><span className="dot"/> available for interesting problems</div><h1>Hi, I’m <em>Arya.</em><br/>I make things<br/><span className="outline">on the internet.</span></h1><p className="intro">A fourth-year IT student at IIEST Shibpur, collecting questions, writing code, and trying to leave every interface a little more human.</p><div className="hero-actions"><a className="pill" href="#work">see my work <ArrowUpRight size={16}/></a><a className="text-link" href="#about">more about me <span>↓</span></a></div><div className="scribble">✦ currently learning<br/><b>how the pieces fit</b></div></section>
      <section className="ticker"><div>CURIOUS BY DEFAULT <span>✳</span> BUILT WITH INTENT <span>✳</span> BASED IN KOLKATA <span>✳</span> CURIOUS BY DEFAULT <span>✳</span> BUILT WITH INTENT</div></section>
      <section className="about section" id="about"><div className="section-label">( 01 — about )</div><div className="about-grid"><h2>Still figuring it out.<br/><em>That’s the fun part.</em></h2><div className="about-copy"><p>I’m Arya Roychowdhury, an IT undergrad at the Indian Institute of Engineering Science and Technology, Shibpur (2023–27). I like the space where solid engineering meets a good instinct for detail.</p><p>My recent work has moved between an AI-powered code review tool, a community website for Quizmaniac BEings, and a hands-on internship at Wells Fargo. I’ve also explored research at IISER Kolkata — different rooms, same habit: learn fast, make something useful.</p><div className="facts"><span><b>01</b> Kolkata, India</span><span><b>02</b> IT · batch of 2027</span><span><b>03</b> Wells Fargo intern</span><span><b>04</b> DUGC representative</span></div></div></div></section>
      <section className="work section" id="work"><div className="section-label">( 02 — selected work )</div><div className="work-head"><h2>Things I’d like<br/><em>to make real.</em></h2><span className="mini-note">three slots, infinite<br/>possibilities <span>↗</span></span></div><div className="cards">{projects.map(p=><a href={p.url} target="_blank" rel="noreferrer" className={`card ${p.color}`} key={p.n}><div className="card-top"><span>{p.n}</span><ArrowUpRight size={18}/></div><div><div className="card-tag">{p.tag}</div><h3>{p.title}</h3><p>{p.copy}</p></div><div className="card-foot">VIEW ON GITHUB <span>↗</span></div></a>)}</div></section>
      <section className="contact section" id="contact"><div className="contact-mark"><Sparkles size={24}/></div><div><div className="section-label">( 03 — contact )</div><h2>Have a good<br/><em>one?</em></h2><p>Drop me a line. I’m always up for a thoughtful conversation, a tricky problem, or a link to something cool.</p><div className="contact-links"><a className="mail-link" href="mailto:roychowdhury.arya@gmail.com">roychowdhury.arya.official@gmail.com <ArrowUpRight size={18}/></a><a className="mail-link" href="tel:+918777708431">8777708431 <ArrowUpRight size={18}/></a></div></div></section>
    </main>
    <footer><span>© 2026 ARYA ROYCHOWDHURY</span><div><a href="https://www.linkedin.com/in/arya-roychowdhury-9a839728a/" target="_blank">linkedin ↗</a><a href="#">github ↗</a><a href="#top">back to top ↑</a></div></footer>
  </div>
}
createRoot(document.getElementById('root')).render(<App />);

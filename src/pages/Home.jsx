import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, ArrowUpRight, Check, Copy, Github, Menu, Moon, Sun, X } from 'lucide-react';
import MaintenanceControlModal from '../motionlab/MaintenanceControlModal';
import { IDENTITY as me } from '../motionlab/data';
import { projects } from '../data/portfolio';
import ProjectPage from './ProjectPage';
import Services from '../components/Services';
import FAQ from '../components/FAQ';
import InquiryForm, { feedback } from '../components/InquiryForm';
import WhatsAppChat from '../components/WhatsAppChat';
import { Recommendations } from '../components/Evidence';
import { engagement } from '../services/analytics';
import EngineeringStack from '../components/EngineeringStack';
import ProjectDemos from '../components/ProjectDemos';
import { EngineeringNotes, ProjectLink, ProjectOverlays, SelectedWork } from '../components/ProjectShowcase';

function ThemeSwitch() {
    const [theme, setTheme] = useState(() => document.documentElement.dataset.theme);
    const next = theme === 'dark' ? 'light' : 'dark';
    const label = 'Switch to ' + next + ' mode';

    useEffect(() => {
        const system = window.matchMedia('(prefers-color-scheme: dark)');
        const sync = () => {
            let saved;
            try { saved = localStorage.getItem('siluna-theme'); } catch { return; }
            setTheme(saved === 'dark' || saved === 'light' ? saved : system.matches ? 'dark' : 'light');
        };
        system.addEventListener('change', sync);
        window.addEventListener('storage', sync);
        return () => {
            system.removeEventListener('change', sync);
            window.removeEventListener('storage', sync);
        };
    }, []);
    useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
    function toggle() {
        setTheme(next);
        try { localStorage.setItem('siluna-theme', next); } catch { /* Session only. */ }
    }
    return <button className="theme-switch" type="button" aria-label={label} title={label} onClick={toggle}>
        {next === 'dark' ? <Moon size={19}/> : <Sun size={20}/>}
    </button>;
}

function Navigation() {
    const [open, setOpen] = useState(false);
    return <nav className="site-nav" aria-label="Main" onKeyDown={e => { if (e.key === 'Escape') setOpen(false); }}
        onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
        <div className="wrap nav-content">
            <a className="brand" href="/#top" onClick={() => setOpen(false)}>
                <span className="avatar"><img src="/work/preview/avatar.webp" width="160" height="89" alt=""/></span>Siluna Dangalla
            </a>
            <button className="mobile-menu" aria-label="Navigation menu" aria-expanded={open}
                aria-controls="nav-items" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
            <div className="nav-items" id="nav-items" data-open={open} onClick={() => setOpen(false)}>
                <a href="/#work">Work</a>
                <a href="/#services">Services</a>
                <a href="/#demos">Demos</a>
                <a href="/#about">About</a>
                <a href="/#faq">FAQ</a>
            </div>
            <div className="nav-actions">
                <a className="github" href={me.github} aria-label="GitHub profile"><Github size={20}/></a>
                <ThemeSwitch/>
                <a className="btn dark" href="#contact" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight/></a>
            </div>
        </div>
    </nav>;
}

function Contact({ project, topic, setTopic }) {
    const [status, setStatus] = useState('');
    useEffect(() => {
        if (!status) return;
        const timer = setTimeout(() => setStatus(''), 3000);
        return () => clearTimeout(timer);
    }, [status]);
    async function copyEmail() {
        try {
            await navigator.clipboard.writeText(me.email);
            setStatus('Copied');
            engagement('Email copied');
        } catch {
            setStatus('Select the address to copy it manually.');
        }
    }
    return <footer id="contact">
        <div className="wrap">
            <div className="contact-layout">
                <div className="contact-intro">
                    <h2>Let’s talk<span>.</span></h2>
                    <p>Have a project in mind or a role on your team?</p>
                    <div className="email-row">
                        <a href={'mailto:' + me.email}>{me.email} <ArrowUpRight/></a>
                        <button onClick={copyEmail} aria-label="Copy email address">{status === 'Copied' ? <Check/> : <Copy/>}</button>
                        <span role="status">{status}</span>
                    </div>
                    <WhatsAppChat/>
                </div>
                <InquiryForm project={project} topic={topic} setTopic={setTopic}/>
            </div>
            <div className="footer-links">
                <img width="32" height="32" src="/sd.svg" alt="Siluna Dangalla"/>
                <a href={me.linkedin}>LinkedIn <ArrowUpRight/></a>
                <a href={me.github}>GitHub <ArrowUpRight/></a>
                <a href={me.cv} download>Download résumé <ArrowDown/></a>
                <a href="#top">Back to top <ArrowUp/></a>
            </div>
            <div className="footer-meta">
                <span>© {new Date().getFullYear()} Siluna Dangalla. All rights reserved.</span>
                <span>Colombo, Sri Lanka</span>
            </div>
        </div>
    </footer>;
}

export default function Home({project}) {
    const [topic, setTopic] = useState('Project inquiry');
    const [active, setActive] = useState(0);
    const explore = index => {
        setActive(index);
        const section = document.getElementById('services');
        section.querySelectorAll('.service-list button')[index].focus({ preventScroll: true });
        section.scrollIntoView();
    };
    const [adminOpen, setAdminOpen] = useState(() => {
        if (typeof window === 'undefined') return false;
        return window.location.search.includes('admin=1') || window.location.hash.includes('admin');
    });

    useEffect(() => {
        const openAdmin = () => setAdminOpen(true);
        const onKey = (e) => {
            if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'm') {
                e.preventDefault();
                setAdminOpen((v) => !v);
            }
        };
        window.addEventListener('siluna:open-maintenance-admin', openAdmin);
        window.addEventListener('keydown', onKey);
        return () => {
            window.removeEventListener('siluna:open-maintenance-admin', openAdmin);
            window.removeEventListener('keydown', onKey);
        };
    }, []);

    return <>
        <div className="portfolio" id="top">
            <a className="skip-link" href="#main">Skip to content</a>
            <Navigation/>
            {project ? <ProjectPage project={project}/> : <main className="wrap" id="main" tabIndex={-1}>
                <header className="hero">
                    <div className="intro">
                        <a className="availability" href="#contact"><i/>Available for work</a>
                        <h1>Software<br/>Engineer<span>.</span></h1>
                        <p>I build apps from the interface to the backend, plus native software for Linux. I also created <ProjectLink project={projects.find(p => p.id === 'archtitan')}>ArchTitan OS</ProjectLink>, a Linux distribution.</p>
                        <div className="hero-actions">
                            <a className="btn primary" href="#work">View work <ArrowDown/></a>
                            <a className="btn secondary" href={me.cv} target="_blank" rel="noreferrer">Résumé <ArrowUpRight/></a>
                        </div>
                    </div>
                    <EngineeringStack onExplore={explore}/>
                </header>
                <SelectedWork/>
                <Services active={active} setActive={setActive} onInquire={setTopic}/>
                <ProjectDemos/>
                <EngineeringNotes/>
                <section id="about" className="block-section">
                    <img src="/work/siluna.webp" width="1050" height="591" loading="lazy" alt="Siluna Dangalla"/>
                    <div>
                        <h2>About me</h2>
                        <p>I’m Siluna Nusal Dangalla, a software engineer based in Colombo, Sri Lanka.</p>
                        <p>My favorite projects start with a small frustration. Sending files from my phone to my Mac led me to write two native apps. Wanting more control over my development machine led me to build ArchTitan OS.</p>
                        <p>I like being able to follow a problem all the way from a button on a screen to the service, network, or operating system behind it.</p>
                        <a className="arrow-link" href={me.cv}>View résumé <ArrowUpRight/></a>
                    </div>
                </section>
                <Recommendations onFeedback={() => setTopic(feedback)}/>
                <FAQ onInquire={setTopic}/>
            </main>}
            <Contact project={project} topic={topic} setTopic={setTopic}/>
            {!project && <ProjectOverlays/>}
        </div>
        <MaintenanceControlModal isOpen={adminOpen} onClose={() => setAdminOpen(false)} />
    </>;
}

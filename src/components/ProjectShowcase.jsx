import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Search, X } from 'lucide-react';
import { disciplines, projects, selectedWork, sourceUrl } from '../data/portfolio';

export function ProjectLink({ project, fromArchive = false, ...props }) {
    return <Link to={'/project/' + project.id} state={{ overlay: true, fromArchive }} {...props}/>;
}

function CoreArt() {
    return <svg className="core-art" viewBox="0 0 600 380" aria-hidden="true">
        <defs>
            <linearGradient id="wave" x1="0" y1="0" x2="1" y2="0">
                <stop stopColor="#2734dd"/><stop offset=".48" stopColor="#a89dff"/>
                <stop offset=".7" stopColor="#67e6ff"/><stop offset="1" stopColor="#2654de"/>
            </linearGradient>
        </defs>
        <g stroke="url(#wave)" fill="none" strokeWidth="1.3">
            {Array.from({length: 55}, (_,i) => {
                const t = i / 54;
                return <path key={i} d={`M-10 195 C130 ${245-110*t} 165 ${-160+665*t} 315 ${170+t*55} S480 ${133+240*t} 610 180`}/>;
            })}
        </g>
        <text x="300" y="213" fill="white" textAnchor="middle" fontSize="72" fontWeight="600" letterSpacing="-5">CoreAI</text>
    </svg>;
}

function Cover({project}) {
    return <div className={'project-cover ' + project.id} aria-hidden="true">
        {project.id === 'coreai' ? <CoreArt/> :
            <div className="device">
                {project.id === 'aerolang' && <div className="browser-bar"><i/><i/><i/></div>}
                <img src={project.images[0][0]} alt="" loading="lazy"/>
            </div>}
    </div>;
}

export function SelectedWork() {
    return <section id="work" className="block-section">
        <div className="section-heading">
            <h2>Selected work</h2>
            <Link className="arrow-link" to="/projects" state={{overlay:true}}>All projects ({projects.length}) <ArrowUpRight/></Link>
        </div>
        <div className="project-grid">
            {selectedWork.map(project => <ProjectLink className="project-card" key={project.id} project={project}>
                <Cover project={project}/>
                <div className="project-info">
                    <span className="micro">{project.category}</span>
                    <h3>{project.title} <ArrowUpRight/></h3>
                    <p>{project.subtitle}</p>
                </div>
            </ProjectLink>)}
        </div>
    </section>;
}

function CaseStudy({project}) {
    return <article className="case-study">
        <span className="micro">{project.category || project.areas.join(' / ')} &nbsp;·&nbsp; {project.year}</span>
        <h2 id="case-title">{project.title}</h2>
        <p>{project.description}</p>
        <div className="case-links">
            {project.website && <a className="btn primary" href={project.website} target="_blank" rel="noreferrer">Live site <ArrowUpRight/></a>}
            {project.repos.map(([label, repo]) => <a key={repo} className="btn secondary" href={sourceUrl(repo)} target="_blank" rel="noreferrer">
                <Github/>{label}
            </a>)}
        </div>
        {project.images && <div className={'screens ' + project.id}>
            {project.images.map(([src,alt]) => <a key={src} href={src} target="_blank" rel="noreferrer">
                <img src={src} alt={alt}/>
            </a>)}
        </div>}
        {project.sections?.map(([heading,body]) => <div key={heading}><h3>{heading}</h3><p>{body}</p></div>)}
        <h3>Built with</h3>
        <p>{project.stack.join(' · ')}</p>
    </article>;
}

function Archive() {
    const [query, setQuery] = useState('');
    const [area, setArea] = useState('All');
    const results = projects.filter(p => (area === 'All' || p.areas.includes(area)) &&
        [p.title, p.subtitle, ...p.stack, ...p.areas].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
    return <div className="archive">
        <h2 id="overlay-title">All projects</h2>
        <label className="project-search">
            <Search size={19}/>
            <input type="search" placeholder="Search by project or technology" aria-label="Search by project or technology"
                value={query} onChange={e => setQuery(e.target.value)}/>
        </label>
        <div className="filters" role="group" aria-label="Filter by expertise">
            {['All', ...disciplines.map(item => item.label)].map(name =>
                <button key={name} aria-pressed={area === name} onClick={() => setArea(name)}>{name}</button>)}
        </div>
        <div aria-live="polite" className="micro">{results.length} {results.length === 1 ? 'project' : 'projects'}</div>
        {results.map(p => <ProjectLink project={p} fromArchive key={p.id} className="project-row">
            <div><h3>{p.title}</h3><p>{p.subtitle}</p></div><ArrowUpRight/>
        </ProjectLink>)}
        {results.length === 0 && <button className="arrow-link" onClick={() => {setArea('All'); setQuery('');}}>Reset filters <ArrowRight/></button>}
    </div>;
}

function Overlay({children, close, back, titleId}) {
    const ref = useRef(null);
    useEffect(() => {
        const el = ref.current;
        el.showModal();
        return () => el.close();
    }, []);
    return <dialog ref={ref} className="project-dialog" aria-labelledby={titleId}
        onCancel={event => { event.preventDefault(); close(); }}
        onClick={event => { if (event.target === ref.current) close(); }}>
        <div className="overlay-inner">
            <div className="overlay-bar">
                {back && <button className="arrow-link" onClick={back}><ArrowLeft/>All projects</button>}
                <button aria-label="Close" className="dismiss" onClick={close}><X size={20}/></button>
            </div>
            {children}
        </div>
    </dialog>;
}

export function ProjectOverlays() {
    const { pathname, state } = useLocation();
    const navigate = useNavigate();
    const project = projects.find(p => '/project/' + p.id === pathname);
    const fromArchive = project && state?.fromArchive;
    const close = () => state?.overlay ? navigate(-1) : navigate('/', {replace:true});
    return <>
        {(pathname === '/projects' || fromArchive) && <Overlay close={close} titleId="overlay-title"><Archive/></Overlay>}
        {project && <Overlay close={close} titleId="case-title" back={fromArchive ? close : null}>
            <CaseStudy project={project}/>
        </Overlay>}
    </>;
}

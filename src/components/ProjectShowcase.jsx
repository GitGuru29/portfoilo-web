import React, { useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Github, Search, X } from 'lucide-react';
import { disciplines, projectPath, projects, selectedWork, sourceUrl } from '../data/portfolio';
import { tours } from '../data/tours';
import { notes } from '../data/engineeringNotes';

export function ProjectLink({ project, ...props }) {
    return <a href={projectPath(project)} {...props}/>;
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
    const small = project.id === 'aerodrop';
    const desktopSize = project.spotlight ? 'min(45vw, 618px)' : 'min(25vw, 340px)';
    return <div className={'project-cover ' + project.id} aria-hidden="true">
        {project.id === 'coreai' ? <CoreArt/> :
            <div className="device">
                {project.id === 'aerolang' && <div className="browser-bar"><i/><i/><i/></div>}
                <img {...project.images[0]} alt="" loading="lazy" decoding="async"
                    sizes={small ? '(max-width:760px) 52vw, min(17vw, 240px)' : '(max-width:760px) 76vw, ' + desktopSize}/>
            </div>}
    </div>;
}

function WorkLinks({ project }) {
    return <div className="work-links">
        {tours[project.id]
            ? <a href={projectPath(project) + '#walkthrough'}>Watch walkthrough <ArrowUpRight size={15}/></a>
            : <a href={projectPath(project) + '#architecture'}>Explore architecture <ArrowUpRight size={15}/></a>}
        {project.website && <a href={project.website} target="_blank" rel="noreferrer">Live site <ArrowUpRight size={15}/></a>}
        {project.repos.map(([label, repo]) => <a key={repo} href={sourceUrl(repo)} target="_blank" rel="noreferrer">
            <Github size={15}/>{label}
        </a>)}
    </div>;
}

function Spotlight({ project }) {
    return <article className="work-item spotlight" data-project={project.id}>
        <Cover project={project}/>
        <div className="spotlight-copy">
            <div className="work-meta micro">Featured project <span className="project-status">{project.status}</span></div>
            <h3>{project.title}</h3>
            <p>{project.spotlight}</p>
            <ProjectLink project={project} className="project-card arrow-link" aria-label={'View case study for ' + project.title}>
                View case study <ArrowRight aria-hidden="true"/>
            </ProjectLink>
            <WorkLinks project={project}/>
        </div>
    </article>;
}

export function SelectedWork() {
    return <section id="work" className="block-section">
        <div className="section-heading">
            <h2>Selected work</h2>
            <Link className="arrow-link" to="/projects" state={{overlay:true}}>All projects ({projects.length}) <ArrowUpRight/></Link>
        </div>
        <div className="project-grid">
            {selectedWork.map(project => project.spotlight
                ? <Spotlight project={project} key={project.id}/>
                : <article key={project.id} data-project={project.id} className="work-item">
                    <ProjectLink className="project-card" project={project}>
                        <Cover project={project}/>
                        <div className="project-info">
                            <div className="work-meta micro">{project.category} <span className="project-status">{project.status}</span></div>
                            <h3>{project.title} <ArrowUpRight/></h3>
                            <p>{project.subtitle}</p>
                        </div>
                    </ProjectLink>
                    <WorkLinks project={project}/>
                </article>)}
        </div>
    </section>;
}

function Archive() {
    const [params, update] = useSearchParams();
    const { state } = useLocation();
    const query = params.get('q') || '';
    const area = params.get('area') || 'All';
    const filter = (q, group) => {
        const next = new URLSearchParams();
        if (q) next.set('q', q);
        if (group !== 'All') next.set('area', group);
        update(next, { replace:true, state });
    };
    const results = projects.filter(p => (area === 'All' || p.areas.includes(area)) &&
        [p.title, p.subtitle, ...p.stack, ...p.areas].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
    return <div className="archive">
        <h2 id="overlay-title">All projects</h2>
        <label className="project-search">
            <Search size={19}/>
            <input type="search" placeholder="Search by project or technology" aria-label="Search by project or technology"
                value={query} onChange={e => filter(e.target.value, area)}/>
        </label>
        <div className="filters" role="group" aria-label="Filter by expertise">
            {['All', ...disciplines.map(item => item.label)].map(name =>
                <button key={name} aria-pressed={area === name} onClick={() => filter(query, name)}>{name}</button>)}
        </div>
        <div aria-live="polite" className="micro">{results.length} {results.length === 1 ? 'project' : 'projects'}</div>
        {results.map(p => <ProjectLink project={p} key={p.id} className="project-row">
            <div>
                <h3>{p.title} <span className="project-status micro">{p.status}</span></h3>
                <p>{p.subtitle}</p>
            </div>
            <ArrowUpRight/>
        </ProjectLink>)}
        {results.length === 0 && <button className="arrow-link" onClick={() => filter('', 'All')}>Reset filters <ArrowRight/></button>}
    </div>;
}

function Overlay({children, close, titleId}) {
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
                <button aria-label="Close" className="dismiss" onClick={close}><X size={20}/></button>
            </div>
            {children}
        </div>
    </dialog>;
}

export function EngineeringNotes() {
    return <section id="notes" className="block-section">
        <h2>Engineering notes</h2>
        {notes.map(note => <Link key={note.id} to={'/notes/' + note.id} state={{ overlay:true }} className="project-row">
            <div><span className="micro">{note.topic}</span><h3>{note.title}</h3></div>
            <ArrowUpRight/>
        </Link>)}
    </section>;
}

function Note({note}) {
    const project = projects.find(p => p.id === note.id);
    return <article className="case-study">
        <span className="micro">{note.topic} · {project.title}</span>
        <h2 id="note-title">{note.title}</h2>
        <p>{note.intro}</p>
        {note.sections.map(([title, body]) => <div key={title}><h3>{title}</h3><p>{body}</p></div>)}
        <div className="case-links">
            <ProjectLink project={project} className="btn primary">View project <ArrowRight/></ProjectLink>
            <a className="btn secondary" href={sourceUrl(project.repos[0][1])} target="_blank" rel="noreferrer"><Github/>Source code</a>
        </div>
    </article>;
}

export function ProjectOverlays() {
    const { pathname, state } = useLocation();
    const navigate = useNavigate();
    const note = notes.find(n => '/notes/' + n.id === pathname);
    const close = () => state?.overlay ? navigate(-1) : navigate('/', {replace:true});
    return <>
        {note && <Overlay close={close} titleId="note-title"><Note note={note}/></Overlay>}
        {pathname === '/projects' && <Overlay close={close} titleId="overlay-title"><Archive/></Overlay>}
    </>;
}

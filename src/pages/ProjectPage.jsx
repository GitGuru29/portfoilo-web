import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Github, Link as LinkIcon } from 'lucide-react';
import { projectPath, projects, sourceUrl } from '../data/portfolio.js';
import { ProjectEvidence } from '../components/Evidence.jsx';
import { tours } from '../data/tours.js';
import Architecture from '../components/Architecture.jsx';

function ShareProject({project}) {
    const [state, setState] = useState('');
    useEffect(() => {
        if (state !== 'Copied') return;
        const timeout = setTimeout(() => setState(''), 2500);
        return () => clearTimeout(timeout);
    }, [state]);
    async function copy() {
        const url = new URL(projectPath(project), window.location.origin).href;
        try {
            await navigator.clipboard.writeText(url);
            setState('Copied');
        } catch {
            setState(url);
        }
    }
    return <div className="share-project">
        <button className="arrow-link" onClick={copy} aria-live="polite">
            {state === 'Copied' ? <><Check/>Copied</> : <><LinkIcon/>Copy link</>}
        </button>
        {state.startsWith('http') && <input aria-label="Project link" value={state} readOnly onFocus={e => e.target.select()}/>}
    </div>;
}

function Walkthrough({project, tour}) {
    return <figure className="walkthrough" id="walkthrough">
        <video data-project={project.id} controls playsInline preload="none" poster={'/tours/' + project.id + '.webp'}
            aria-label={project.title + ' walkthrough'} aria-describedby="tour-caption"
            width="1440" height="810" src={'/tours/' + project.id + '.mp4'}/>
        <figcaption id="tour-caption">
            <span>{tour.label} · {tour.seconds}s · On-screen instructions</span>
            <details>
                <summary>Read walkthrough</summary>
                <ol>{tour.steps.map(step => <li key={step}>{step}</li>)}</ol>
            </details>
        </figcaption>
    </figure>;
}

export default function ProjectPage({project}) {
    const tour = tours[project.id];
    const related = projects.find(item => item.id !== project.id && item.areas.some(area => project.areas.includes(area)));
    return <main className="project-page wrap" id="main" tabIndex={-1}>
        <div className="project-tools">
            <a className="arrow-link" href="/#/projects"><ArrowLeft/>All projects</a>
            <ShareProject project={project}/>
        </div>
        <header className="project-intro">
            <div className="work-meta micro">
                {project.category || project.areas.join(' / ')} · {project.year}
                <span className="project-status">{project.status}</span>
            </div>
            <h1>{project.title}</h1>
            <p>{project.subtitle}</p>
            <div className="case-links">
                {project.demo && <a className="btn primary" href={'/#/demo-' + project.id}>Try the demo <ArrowRight/></a>}
                {project.website && <a className="btn primary" href={project.website} target="_blank" rel="noreferrer">Live site <ArrowUpRight/></a>}
                {project.repos.map(([label, repo]) => <a key={repo} className="btn secondary" href={sourceUrl(repo)} target="_blank" rel="noreferrer">
                    <Github/>{label}
                </a>)}
            </div>
        </header>
        {project.outcome && <div className="project-outcome">
            <span className="micro">What this enables</span>
            <p>{project.outcome}</p>
        </div>}
        {tour && <Walkthrough project={project} tour={tour}/>}
        <ProjectEvidence project={project}/>
        <Architecture project={project}/>
        <div className="project-body">
            <aside>
                <h2>Built with</h2>
                <ul>{project.stack.map(tech => <li key={tech}>{tech}</li>)}</ul>
            </aside>
            <article>
                <h2>What I built</h2>
                <p>{project.description}</p>
                {project.sections?.map(([heading,body]) => <div key={heading}><h2>{heading}</h2><p>{body}</p></div>)}
                {project.images && <div className={'screens ' + project.id}>
                    {project.images.map(image => <a key={image.src} href={image.src} target="_blank" rel="noreferrer">
                        <img {...image} loading="lazy" decoding="async"
                            sizes={project.images.length > 1 ? '(max-width:760px) 89vw, min(30vw, 350px)' : '(max-width:760px) 89vw, min(60vw, 710px)'}/>
                    </a>)}
                </div>}
                <a className="arrow-link project-inquiry" href="#contact">Discuss a similar project <ArrowUpRight/></a>
            </article>
        </div>
        {related && <a className="related-project" href={projectPath(related)}>
            <div><span className="micro">Related project</span><h2>{related.title}</h2></div>
            <ArrowRight size={32}/>
        </a>}
    </main>;
}

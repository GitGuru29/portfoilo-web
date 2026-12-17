import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Check, RotateCcw, Users } from 'lucide-react';
import { projectPath, projects } from '../data/portfolio';
import { ProjectLink } from './ProjectShowcase';
import TitanShareDemo from './TitanShareDemo';

// Synthetic examples only. No contact data is collected, stored or sent to a server.
const examples = [
    { name: 'Sam', number: '071 000 0001' },
    { name: 'Sam', number: '+94 71 000 0001' },
    { name: 'Lina', number: '077 000 0002' },
];
const canonical = number => number.replaceAll(' ', '').replace(/^0/, '+94');
function RegistrationDemo() {
    const [choice, choose] = useState(0);
    const [entries, setEntries] = useState([]);
    const [feedback, setFeedback] = useState('');
    const sample = examples[choice];
    function register() {
        const number = canonical(sample.number);
        if (entries.some(entry => entry.number === number)) {
            setFeedback('Already registered. That contact is on the list.');
            return;
        }
        setEntries([...entries, {name:sample.name, number}]);
        setFeedback(choice < 2 ? 'Registered. Try the other format for Sam.' : 'Lina is now on the teacher’s list.');
    }
    return <div className="registration-demo">
        <div className="signup">
            <strong>Parent view</strong>
            <label>Sample registration
                <select value={choice} onChange={event => {choose(Number(event.target.value)); setFeedback('');}}>
                    {examples.map(({name,number},i) => <option value={i} key={number}>{name} · {number}</option>)}
                </select>
            </label>
            <button className="btn primary" onClick={register}>Register student</button>
            <span role="status">{feedback}</span>
        </div>
        <div className="roster">
            <div className="remote-title"><Users size={18}/> Teacher view ({entries.length})
                <button onClick={() => {setEntries([]); choose(0); setFeedback('');}} aria-label="Reset class demo"><RotateCcw size={16}/></button>
            </div>
            {entries.length === 0 && <p>New registrations will appear here.</p>}
            {entries.map(entry => <div key={entry.number} className="demo-record"><Check size={16}/>{entry.name}<span>{entry.number}</span></div>)}
        </div>
    </div>;
}

const demos = [
    { id: 'titanshare', label: 'TitanShare', title: 'Control Linux from Android',
        text: 'Try the trackpad, type a note, or send a photo to the desktop. The real app pairs over Wi-Fi. This simulation runs entirely in your browser.',
        Component: TitanShareDemo },
    { id: 'registration', label: 'Class registration', title: 'One sign-up, two views',
        text: 'Register Sam with a local number, then try the international version. Both map to the same record. The actual app keeps the teacher’s list private. This demo shows both sides using sample data.',
        Component: RegistrationDemo },
];

export default function ProjectDemos() {
    const { pathname } = useLocation();
    const navigate = useNavigate();
    const [index, select] = useState(0);
    useEffect(() => {
        const next = demos.findIndex(d => pathname === '/demo-' + d.id);
        if (next === -1) return;
        select(next);
        const frame = requestAnimationFrame(() => document.getElementById('demos')?.scrollIntoView());
        return () => cancelAnimationFrame(frame);
    }, [pathname]);
    const { id, title, text, Component } = demos[index];
    const project = projects.find(p => p.id === id);
    return <section className="block-section" id="demos">
        <div className="section-heading">
            <h2>Interactive demos</h2>
            <div className="demo-switch" role="group" aria-label="Choose a demo">
                {demos.map(({label},i) => <button key={label} aria-pressed={index===i} onClick={() => navigate('/demo-' + demos[i].id, {replace:true})}>{label}</button>)}
            </div>
        </div>
        <div className="demo-stage" data-demo={id}>
            <Component/>
        </div>
        <div className="demo-caption">
            <div>
                <span className="micro">Browser simulation</span>
                <h3>{title}</h3>
                <p>{text}</p>
            </div>
            <div className="demo-links">
                <ProjectLink project={project} className="arrow-link">About {project.title}<ArrowUpRight/></ProjectLink>
                <a href={projectPath(project) + '#walkthrough'} className="arrow-link">Watch walkthrough <ArrowUpRight/></a>
            </div>
        </div>
    </section>;
}

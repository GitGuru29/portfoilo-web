import React from 'react';
import { ArrowUpRight, ArrowRight, AppWindow, Smartphone, Database, Cpu, BrainCircuit } from 'lucide-react';
import { projects } from '../data/portfolio';
import { ProjectLink } from './ProjectShowcase';

export const services = [
    {
        name: 'Websites & business apps', icon: AppWindow,
        title: 'Give customers a simpler way to sign up.',
        offer: 'I build responsive websites, booking flows, and private dashboards. Your customers can complete a task on their phone while your team manages the records in one place.',
        example: 'Parents register for a class in two fields. Teachers get a private roster that catches duplicate phone numbers.',
        project: 'registration',
    },
    {
        name: 'Mobile & desktop apps', icon: Smartphone,
        title: 'Make two devices work together.',
        offer: 'I build Android and desktop apps that can discover nearby devices, share files, and control hardware. I handle both the user interface and the connection between devices.',
        example: 'An Android phone pairs with a Linux computer and becomes its keyboard, trackpad, and file sender.',
        project: 'titanshare',
    },
    {
        name: 'Backend APIs & cloud services', icon: Database,
        title: 'Connect your app to the data it needs.',
        offer: 'I build APIs, connect databases and cloud services, and set up authentication. I can also integrate a new app with an existing backend.',
        example: 'A mobile storefront connects its product catalog to REST APIs and Firebase so shoppers can browse from their phones.',
        project: 'belidi',
    },
    {
        name: 'Linux systems & developer tools', icon: Cpu,
        title: 'Build a workstation around your workflow.',
        offer: 'I develop custom Linux environments, background services, and tools for development teams. I can automate setup and updates or help manage resource use during heavy builds.',
        example: 'A Linux distribution with its own desktop controls, resource manager, and a way to roll back updates.',
        project: 'archtitan',
    },
    {
        name: 'AI integration & automation', icon: BrainCircuit,
        title: 'Put a local model to work on your own hardware.',
        offer: 'I connect AI models to existing apps and workflows. I can set up a local service for document summaries, code analysis, or chat and build an interface for your team.',
        example: 'A SwiftUI client streams answers from a Python API on a Linux machine running Ollama.',
        project: 'coreai',
    },
];

const processSteps = [
    ['Discovery', 'We talk through who will use the product and what they need to do.'],
    ['Planning', 'We agree on the first release, the budget and the milestones.'],
    ['Development', 'I build one working feature at a time and share it for feedback.'],
    ['Testing', 'I check the main tasks and edge cases on the devices you use.'],
    ['Deployment', 'I help launch the product and show your team how to run it.'],
];

function Process() {
    return <div className="process" id="process">
        <h3 id="process-heading">How I work</h3>
        <ol aria-labelledby="process-heading">
            {processSteps.map(([title, description], index) => <li key={title}>
                <span className="micro" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <h4>{title}</h4>
                <p>{description}</p>
            </li>)}
        </ol>
    </div>;
}

export default function Services({ active, setActive, onInquire }) {
    const service = services[active];
    const project = projects.find(p => p.id === service.project);
    return <section id="services" className="block-section services">
        <h2>What I can build for you</h2>
        <div className="services-layout">
            <div className="service-list" role="group" aria-label="Services">
                {services.map(({ name, icon: Icon }, i) =>
                    <button key={name} aria-pressed={active === i} aria-controls="service-detail" onClick={() => setActive(i)}>
                        <Icon aria-hidden="true"/>{name}<ArrowRight aria-hidden="true"/>
                    </button>
                )}
            </div>
            <div id="service-detail" aria-live="polite">
                <div key={service.project}>
                    <h3>{service.title}</h3>
                    <p>{service.offer}</p>
                    <ProjectLink project={project} className="proof-link">
                        <strong>{project.title} <ArrowUpRight size={18}/></strong>
                        <span>{service.example}</span>
                    </ProjectLink>
                    <a className="btn primary" href="#contact" onClick={() => onInquire(service.name)}>Discuss your project <ArrowUpRight/></a>
                </div>
            </div>
        </div>
        <Process/>
    </section>;
}

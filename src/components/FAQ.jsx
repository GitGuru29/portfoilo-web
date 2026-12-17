import React from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';

const questions = [
    {
        question: 'What kinds of projects do you take on?',
        answer: 'I build websites, business apps, mobile and desktop software, APIs and local AI tools. I also work on Linux systems and developer tools, including my own distribution, ArchTitan OS.',
        action: 'See selected work',
        href: '#work',
    },
    {
        question: 'Can you take a project from design to launch?',
        answer: 'Yes. I can map out the user flow, design the screens, build the app and backend, then test and deploy them. If you already have designs or an engineering team, I can pick up the parts you need.',
        action: 'See how I work',
        href: '#process',
    },
    {
        question: 'Can you improve an existing app?',
        answer: 'Yes. Tell me where people get stuck or what you’d like to change. If a sign-up fails on mobile, for example, I can trace the problem from the form to the database and suggest a fix.',
    },
    {
        question: 'How do you estimate cost and timing?',
        answer: 'I look at the features you need, the platforms you want to support and the systems the app has to connect to. Share your must-haves and any deadline so we can agree on a realistic first release.',
        action: 'Discuss a project',
        topic: 'Project inquiry',
    },
    {
        question: 'Do you work with international teams?',
        answer: 'I’m based in Colombo, Sri Lanka (UTC+5:30), and open to remote work. Send your time zone and the hours you need to overlap so we can check whether our schedules fit.',
    },
    {
        question: 'What support is available after launch?',
        answer: 'We can plan for fixes, maintenance or new features before launch. Ongoing support depends on the scope and my availability, so we’ll agree on what’s covered and for how long.',
    },
    {
        question: 'Are you open to full-time roles?',
        answer: 'I’m open to discussing software engineering roles. Share the job description, team location and preferred start date, and I’ll confirm my availability.',
        action: 'Discuss a role',
        topic: 'Hiring or collaboration',
    },
];

export default function FAQ({ onInquire }) {
    return <section id="faq" className="block-section faq" aria-labelledby="faq-heading">
        <div>
            <h2 id="faq-heading">Frequently asked questions</h2>
            <a className="arrow-link" href="#contact" onClick={() => onInquire('Project inquiry')}>
                Ask another question <ArrowUpRight aria-hidden="true"/>
            </a>
        </div>
        <div className="faq-list">
            {questions.map(({ question, answer, action, topic, href }) =>
                <details key={question} name="portfolio-faq">
                    <summary>{question}<Plus aria-hidden="true"/></summary>
                    <div className="faq-answer">
                        <p>{answer}</p>
                        {action && <a className="arrow-link" href={href || '#contact'} onClick={() => topic && onInquire(topic)}>
                            {action} <ArrowUpRight aria-hidden="true"/>
                        </a>}
                    </div>
                </details>
            )}
        </div>
    </section>;
}

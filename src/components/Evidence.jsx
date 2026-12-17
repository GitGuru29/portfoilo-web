import React from 'react';
import { ArrowUpRight } from 'lucide-react';

// Only publish attributed excerpts approved for the portfolio. Keep the original role.
const recommendations = [{
    quote: 'I have been consistently impressed by his technical curiosity, independent thinking, and persistence in addressing challenging engineering problems.',
    name: 'Kavinda Tharindu',
    role: 'Final-year project co-supervisor, SLTC',
    source: 'https://github.com/GitGuru29/portfoilo-web/issues/3',
}];

export function Recommendations({ onFeedback }) {
    return <section className="recommendations block-section" aria-label="Recommendations">
        {recommendations.map(item => <figure key={item.source}>
            <figcaption>
                <div className="micro">Recommendation</div>
                <a href={item.source} className="arrow-link" target="_blank" rel="noreferrer">
                    {item.name} <ArrowUpRight aria-hidden="true"/>
                </a>
                <p>{item.role}</p>
                <a href="#contact" className="feedback-link" onClick={onFeedback}>Share feedback <ArrowUpRight size={15}/></a>
            </figcaption>
            <blockquote cite={item.source}>“{item.quote}”</blockquote>
        </figure>)}
    </section>;
}

// Dated observations. The sample per run is [mobile LCP in milliseconds, blocking time in milliseconds].
const websiteRuns = {
    archtitan: [[930, 39], [915.578, 9], [927.008, 16]],
    aerolang: [[1348.092, 21], [1349.01, 17], [1347.794, 17.5]],
};
const median = values => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];

export function ProjectEvidence({ project }) {
    const runs = websiteRuns[project.id];
    if (!runs && project.id !== 'neonmonitor') return null;
    return <section className="evidence" aria-label="Project measurements">
        {runs ? <>
            <div>
                <h2>Website performance</h2>
                <p>Median of three cold loads of the <a href={project.website}>project homepage</a> in Lighthouse 13.9.0 with simulated mobile throttling, 17 Dec 2026.</p>
            </div>
            <dl>
                <div><dt>Largest contentful paint</dt><dd>{(median(runs.map(([lcp]) => lcp)) / 1000).toFixed(2)} s</dd></div>
                <div><dt>Total blocking time</dt><dd>{median(runs.map(([, tbt]) => tbt))} ms</dd></div>
            </dl>
        </> : <>
            <div>
                <h2>Release downloads</h2>
                <p>GitHub recorded seven asset downloads for <a href="https://github.com/GitGuru29/NeonMonitor/releases/tag/v1.0.0">version 1.0.0</a> as of 17 Dec 2026. One person can download more than once.</p>
            </div>
            <dl>
                <div><dt>Linux archive</dt><dd>6</dd></div>
                <div><dt>Debian package</dt><dd>1</dd></div>
            </dl>
        </>}
    </section>;
}

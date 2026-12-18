import { inject, track } from '@vercel/analytics';
import { IDENTITY } from '../motionlab/data.js';
import { projects, projectPath } from '../data/portfolio.js';

let enabled = false;
const projectAt = path => projects.find(project => projectPath(project) === path)?.id;

// Only fixed event names and known public slugs may leave the page.
export function engagement(name, id) {
    if (!enabled) return;
    const project = id || projectAt(location.pathname);
    try {
        track(name, projects.some(p => p.id === project) ? { project } : undefined);
    } catch { /* Tracking must never interrupt an inquiry or navigation. */ }
}

export function startAnalytics() {
    if (enabled || !import.meta.env.PROD || location.protocol !== 'https:' ||
        navigator.globalPrivacyControl || navigator.doNotTrack === '1' ||
        new URLSearchParams(location.search).has('admin') || location.hash.includes('admin')) return;
    enabled = true;
    inject({
        mode: 'production',
        beforeSend(event) {
            // Never include archive search terms, fragments, or unknown routes.
            const url = new URL(event.url, location.origin);
            if (url.pathname !== '/' && !projectAt(url.pathname)) return null;
            return { ...event, url: url.origin + url.pathname };
        },
    });

    const demos = new Set();
    document.addEventListener('click', event => {
        const stage = event.target.closest('.demo-stage');
        if (stage && !demos.has(stage.dataset.demo) && event.target.closest('button, select, input')) {
            demos.add(stage.dataset.demo);
            engagement('Demo used', stage.dataset.demo);
        }
        if (event.target.closest('.share-project button')) engagement('Share link clicked');
        if (event.target.closest('.architecture button')) engagement('Architecture explored');
        const link = event.target.closest('a[href]');
        if (!link) return;
        const project = link.closest('[data-project]')?.dataset.project;
        if (link.pathname === IDENTITY.cv) engagement(link.hasAttribute('download') ? 'Resume download clicked' : 'Resume opened');
        else if (link.protocol === 'mailto:') engagement('Email clicked');
        else if (link.href === IDENTITY.whatsapp) engagement('WhatsApp clicked');
        else if (link.hash === '#contact') engagement('Contact clicked');
        else if (link.origin === location.origin && projectAt(link.pathname)) engagement('Project opened', projectAt(link.pathname));
        else if (link.hostname === 'github.com') engagement('GitHub clicked', project);
        else if (link.href === IDENTITY.linkedin) engagement('LinkedIn clicked');
        else if (projects.some(p => p.website === link.href)) engagement('Live site clicked', project);
    }, true);
    document.addEventListener('playing', event => {
        const video = event.target;
        if (video.matches?.('.walkthrough video') && !video.dataset.counted) {
            video.dataset.counted = 'true';
            engagement('Walkthrough played', video.dataset.project);
        }
    }, true);
}

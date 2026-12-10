import React, { useEffect, useState } from 'react';
import { Chrome } from '../motionlab/primitives';
import MaintenanceControlModal from '../motionlab/MaintenanceControlModal';
import {
    Contact,
    Credentials,
    Craft,
    FeaturedWork,
    Footer,
    Hero,
    Portrait,
    Profile,
    ProjectIndex,
    Research,
    Resume,
    Timeline,
} from '../motionlab/sections';

/**
 * SILUNA NUSAL — a single scroll narrative, organised as:
 * opening → profile → portrait → work → index → craft → record → contact.
 */
export default function Home() {
    const [activeChapter, setActiveChapter] = useState('top');
    const [adminOpen, setAdminOpen] = useState(() => {
        if (typeof window === 'undefined') return false;
        return window.location.search.includes('admin=1') || window.location.hash.includes('admin');
    });

    useEffect(() => {
        const sections = document.querySelectorAll('[data-chapter]');
        const observer = new IntersectionObserver(
            (entries) => {
                const hit = entries.find((entry) => entry.isIntersecting);
                if (hit) setActiveChapter(hit.target.dataset.chapter);
            },
            { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
        );
        sections.forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, []);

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

    return (
        <>
            <Chrome activeChapter={activeChapter} />

            <main className="ml-main">
                <Hero />
                <Profile />
                <Portrait />
                <FeaturedWork />
                <ProjectIndex />
                <Craft />
                <Timeline />
                <Research />
                <Credentials />
                <Resume />
                <Contact />
            </main>

            <Footer />

            <MaintenanceControlModal isOpen={adminOpen} onClose={() => setAdminOpen(false)} />
        </>
    );
}

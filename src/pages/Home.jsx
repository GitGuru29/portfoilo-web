import React, { useEffect, useState } from 'react';
import { Chrome } from '../motionlab/primitives';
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
        </>
    );
}

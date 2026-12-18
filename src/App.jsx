import React, { useEffect } from 'react';
import { HashRouter, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Preloader from './components/Preloader';
import Home from './pages/Home';
// import { MaintenanceBanner } from './motionlab/primitives';
import { legacyProjectIds, projectPath, projects } from './data/portfolio';

function Portfolio() {
    const { pathname: hashPath } = useLocation();
    const id = window.location.pathname.match(/^\/projects\/([^/]+)\/?$/)?.[1];
    const project = projects.find(p => p.id === id);
    useEffect(() => {
        const oldId = hashPath.match(/^\/project\/([^/]+)$/)?.[1];
        const oldProject = projects.find(p => p.id === (legacyProjectIds.get(oldId) ?? oldId));
        if (oldProject) {
            window.location.replace(projectPath(oldProject));
            return;
        }
        // Cross-page anchors can resolve before React and the maintenance bar are ready.
        const anchor = hashPath.slice(1);
        const target = document.getElementById(anchor === 'expertise' ? 'services' : anchor);
        if (!target) return;
        const frame = requestAnimationFrame(() => target.scrollIntoView());
        return () => cancelAnimationFrame(frame);
    }, [hashPath]);
    return <Home project={project}/>;
}

export default function App() {
    return (
        <HashRouter>
            <MotionConfig reducedMotion="user">
                {/* <MaintenanceBanner /> */}
                <Preloader/>
                <Portfolio />
            </MotionConfig>
        </HashRouter>
    );
}

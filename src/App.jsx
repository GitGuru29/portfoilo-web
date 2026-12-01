import React from 'react';
import { HashRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Home from './pages/Home';

/**
 * SILUNA NUSAL — a single, uninterrupted scroll experience.
 * MotionConfig honours the visitor's reduced-motion preference globally.
 */
export default function App() {
    return (
        <HashRouter>
            <MotionConfig reducedMotion="user">
                <Home />
            </MotionConfig>
        </HashRouter>
    );
}

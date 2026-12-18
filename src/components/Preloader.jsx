import React, { useEffect, useState } from 'react';
import './preloader.css';

function Hello() {
    return <svg className="welcome-ink" viewBox="0 0 284 118" fill="none" aria-hidden="true">
        <path pathLength="1" stroke="currentColor" strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round"
            d="M9 83 C41 64 80 13 61 12 C44 11 31 76 24 100
               C34 72 52 45 64 54 C76 63 46 100 68 100
               C90 100 136 54 114 53 C95 52 72 100 105 100
               C138 100 189 12 164 12 C146 12 115 100 147 100
               C173 100 229 12 204 12 C184 12 156 100 186 100
               C201 100 206 81 216 68 C225 56 237 51 244 55
               C225 46 202 83 217 97 C230 110 259 85 251 62
               C249 54 240 53 239 61 C238 72 259 79 275 64"/>
    </svg>;
}

// Milliseconds from first paint. A shared CSS timeline keeps the swaps together.
const greetings = [
    { lang: 'en', start: 0, word: <Hello/> },
    { lang: 'fr', start: 1040, word: 'Bonjour' },
    { lang: 'es', start: 1270, word: 'Hola' },
    { lang: 'it', start: 1460, word: 'Ciao' },
    { lang: 'ta', start: 1650, word: 'வணக்கம்' },
    { lang: 'si', start: 1920, word: 'ආයුබෝවන්' },
];
const revealAt = 2360;
const revealDuration = 650;

export default function Preloader() {
    const [visible, setVisible] = useState(() => document.documentElement.hasAttribute('data-welcome'));

    useEffect(() => {
        if (!visible) return;
        const dismiss = () => setVisible(false);
        const events = ['keydown', 'wheel', 'touchmove', 'hashchange', 'pagehide', 'focusin'];
        events.forEach(name => window.addEventListener(name, dismiss, { passive: true }));
        // A browser that cancels CSS animations must still uncover the page.
        const fallback = window.setTimeout(dismiss, revealAt + revealDuration + 200);
        return () => {
            window.clearTimeout(fallback);
            events.forEach(name => window.removeEventListener(name, dismiss));
            delete document.documentElement.dataset.welcome;
        };
    }, [visible]);

    if (!visible) return null;

    return <div className="welcome" aria-hidden="true"
        style={{ '--reveal-at': revealAt + 'ms', '--reveal-duration': revealDuration + 'ms' }}
        onClick={() => setVisible(false)}
        onAnimationEnd={event => {
            if (event.animationName === 'welcome-lift') setVisible(false);
        }}>
        <div className="welcome-words">
            {greetings.map(({ lang, start, word }, index) =>
                <span key={lang} lang={lang} style={{
                    animationDelay: start + 'ms',
                    animationDuration: ((greetings[index + 1]?.start ?? revealAt + revealDuration) - start) + 'ms',
                }}>{word}</span>
            )}
        </div>
    </div>;
}

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from './scrollToSection';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-triggered reveal for sections.
 * Elements animate in as they enter the viewport — once per element.
 * Supports directional reveals (up, left, right) and stagger.
 *
 * @param {object} opts
 * @param {string}  [opts.selector]   - Child selector. Defaults to container itself.
 * @param {number}  [opts.y]          - Start Y offset in px.
 * @param {number}  [opts.x]          - Start X offset in px.
 * @param {number}  [opts.scale]      - Start scale.
 * @param {number}  [opts.duration]   - Tween duration per element.
 * @param {number}  [opts.stagger]    - Delay between elements.
 * @param {number}  [opts.threshold]  - Fraction visible before triggering.
 * @param {string}  [opts.ease]       - GSAP ease string.
 * @param {boolean} [opts.scrub]      - Whether to tie to scroll position (scrub mode).
 */
export default function usePageReveal({
    selector,
    y = 40,
    x = 0,
    scale = 0.97,
    duration = 0.85,
    stagger = 0.10,
    threshold = 0.08,
    ease = 'power3.out',
    scrub = false,
} = {}) {
    const containerRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const targets = selector
            ? Array.from(container.querySelectorAll(selector))
            : [container];

        if (targets.length === 0) return;

        // Respect reduced motion — just show content immediately
        if (prefersReducedMotion()) {
            gsap.set(targets, { opacity: 1, y: 0, x: 0, scale: 1 });
            return;
        }

        // Set initial hidden state
        gsap.set(targets, { opacity: 0, y, x, scale, force3D: true });

        const cleanup = [];

        targets.forEach((el, i) => {
            if (el.dataset.pageRevealed) return;

            const delay = selector ? i * stagger : 0;

            if (scrub) {
                // Scrub mode — tied to scroll position
                const tween = gsap.fromTo(el,
                    { opacity: 0, y, x, scale, force3D: true },
                    {
                        opacity: 1, y: 0, x: 0, scale: 1,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: el,
                            start: 'top 90%',
                            end: 'top 50%',
                            scrub: 1.2,
                            once: true,
                        },
                    }
                );
                cleanup.push(tween);
            } else {
                // Snap-in mode — fires once when element enters viewport
                const tween = gsap.fromTo(el,
                    { opacity: 0, y, x, scale, force3D: true },
                    {
                        opacity: 1, y: 0, x: 0, scale: 1,
                        duration,
                        delay,
                        ease,
                        overwrite: true,
                        force3D: true,
                        scrollTrigger: {
                            trigger: el,
                            start: `top ${Math.round((1 - threshold) * 100)}%`,
                            once: true,
                            onEnter: () => { el.dataset.pageRevealed = 'true'; },
                        },
                    }
                );
                cleanup.push(tween);
            }
        });

        return () => {
            cleanup.forEach(t => t.kill?.());
            ScrollTrigger.getAll().forEach(st => st.kill());
        };
    }, [selector, y, x, scale, duration, stagger, threshold, ease, scrub]);

    return containerRef;
}

import React, { useCallback, useRef, useState } from 'react';
import {
    motion,
    AnimatePresence,
    useMotionValue,
    useMotionValueEvent,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
} from 'framer-motion';
import {
    IDENTITY,
    STATS,
    TECH_TICKER,
    PROJECTS,
    CATEGORIES,
    PILLARS,
    PROFICIENCY,
    BIO,
    PULL_QUOTE,
    MILESTONES,
    RESEARCH,
    BADGES,
    SOCIALS,
} from './data';
import { EASE, Reveal, MaskedLine, PatternGlyph, goTo } from './primitives';

const FEATURED = PROJECTS.filter((project) => project.featured);
const BRAND_FILTER = 'brightness(1.08) contrast(1.08) saturate(1.04)';

/* ─────────────────────────────────────────────────────────────
   00 — OPENING
   ───────────────────────────────────────────────────────────── */
export function Hero() {
    const ref = useRef(null);
    const reduceMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
    const gridY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
    const ghostY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
    const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '7%']);
    const photoScale = useTransform(scrollYProgress, [0, 1], [1.01, 1.07]);

    return (
        <section ref={ref} id="top" className="ml-hero" data-chapter="top">
            <motion.div className="ml-hero__grid" style={{ y: reduceMotion ? 0 : gridY }} aria-hidden="true" />
            <motion.div className="ml-hero__ghost ml-mono" style={{ y: reduceMotion ? 0 : ghostY }} aria-hidden="true">SN</motion.div>
            <div className="ml-hero__visual" aria-hidden="true">
                <motion.img
                    src="/assets/cinematic-shadows-portrait.png"
                    alt=""
                    style={{
                        y: reduceMotion ? 0 : photoY,
                        scale: reduceMotion ? 1 : photoScale,
                    }}
                />
                <span className="ml-hero__visual-tag ml-mono">FIG. 01 — PERSONAL BRAND</span>
            </div>

            <div className="ml-hero__inner">
                <motion.div
                    className="ml-hero__kicker ml-mono"
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7, delay: 0.05, ease: EASE }}
                >
                    <span className="ml-hero__kicker-line" />
                    {IDENTITY.kicker}&nbsp;&nbsp;/&nbsp;&nbsp;{IDENTITY.desk}
                </motion.div>

                <div className="ml-hero__title">
                    <MaskedLine className="ml-hero__line">Siluna</MaskedLine>
                    <MaskedLine className="ml-hero__line ml-hero__line--offset" delay={0.1} direction="right">
                        <em>Nusal.</em>
                    </MaskedLine>
                </div>

                <Reveal className="ml-hero__statement">
                    <span className="ml-mono">WHAT I DO</span>
                    <p>Engineering beyond the <em>surface.</em></p>
                </Reveal>

                <div className="ml-hero__foot">
                    <motion.p
                        className="ml-hero__lede"
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.75, delay: 0.34, ease: EASE }}
                    >
                        I'm Siluna, a final-year Software Engineering undergraduate at SLTC Research University. I build software across Linux systems, Android applications, web platforms and backend services. Systems engineering is where my curiosity naturally takes me, but I enjoy solving problems across the entire software stack.
                    </motion.p>

                    <motion.div
                        className="ml-hero__signals"
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.75, delay: 0.44, ease: EASE }}
                    >
                        <span className="ml-mono">A FEW PROJECTS</span>
                        <ul>
                            <li><span className="ml-mono">01</span><strong>ArchTitan OS</strong><em>Linux · C++20</em></li>
                            <li><span className="ml-mono">02</span><strong>AeroLang</strong><em>Compiler · LLVM</em></li>
                            <li><span className="ml-mono">03</span><strong>AegisLayer</strong><em>Android · Kotlin</em></li>
                        </ul>
                    </motion.div>

                    <motion.div
                        className="ml-hero__actions"
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.75, delay: 0.54, ease: EASE }}
                    >
                        <button className="ml-btn" onClick={() => goTo('work')} data-cursor>
                            <span>SEE MY WORK</span><span aria-hidden="true">↓</span>
                        </button>
                        <button className="ml-btn ml-btn--ghost" onClick={() => goTo('about')} data-cursor>
                            <span>ABOUT ME</span>
                        </button>
                        <a className="ml-btn ml-btn--ghost" href={IDENTITY.cv} download data-cursor>
                            <span>MY EXPERIENCE</span><span aria-hidden="true">↓</span>
                        </a>
                    </motion.div>

                    <motion.div
                        className="ml-hero__specs ml-mono"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.9, delay: 0.66, ease: EASE }}
                    >
                        <span>12+ PROJECTS</span>
                        <span>3+ YEARS BUILDING</span>
                        <span>C++ · KOTLIN · LINUX</span>
                        <span className="is-open">● AVAILABLE FOR INTERNSHIPS &amp; ENGINEERING ROLES</span>
                    </motion.div>
                </div>
            </div>

            <button className="ml-hero__cue ml-mono" onClick={() => goTo('about')} aria-label="Scroll to continue" data-cursor>
                <span className="ml-hero__cue-line" aria-hidden="true" />SCROLL
            </button>
        </section>
    );
}

/* ─────────────────────────────────────────────────────────────
   01 — PROFILE
   ───────────────────────────────────────────────────────────── */
export function Profile() {
    const flowRef = useRef(null);
    const reduceMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: flowRef, offset: ['start center', 'end center'] });
    const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

    return (
        <section id="about" className="ml-premise" data-chapter="about">
            <div className="ml-premise__sticky">
                <p className="ml-eyebrow">01 / PROFILE</p>
                <h2 className="ml-display">
                    Built close<br />to the <em>metal.</em>
                </h2>
                <div className="ml-premise__rule" />
                <p className="ml-premise__note ml-mono">
                    C/C++ · KOTLIN · LINUX · LLVM<br />BASED IN COLOMBO, SRI LANKA
                </p>
            </div>
            <div className="ml-premise__flow" ref={flowRef}>
                <div className="ml-premise__trace" aria-hidden="true">
                    <svg viewBox="0 0 40 1000" preserveAspectRatio="none">
                        <motion.path
                            d="M20 0 V170 H8 V350 H32 V530 H8 V710 H32 V1000"
                            fill="none"
                            stroke="var(--ml-gold)"
                            strokeWidth="1"
                            vectorEffect="non-scaling-stroke"
                            style={{ pathLength: reduceMotion ? 1 : pathLength }}
                        />
                    </svg>
                </div>
                {BIO.map((paragraph, index) => (
                    <Reveal className="ml-premise__block" key={paragraph.slice(0, 24)} delay={index * 0.04}>
                        <span className="ml-premise__num ml-mono">{String(index + 1).padStart(2, '0')} / 03</span>
                        <p>{paragraph}</p>
                    </Reveal>
                ))}
                <Reveal className="ml-premise__block ml-premise__block--quote">
                    <span className="ml-premise__num ml-mono">HOW I WORK</span>
                    <p>{PULL_QUOTE}</p>
                </Reveal>
                <Reveal className="ml-premise__block">
                    <div className="ml-premise__stats">
                        {STATS.map((stat) => (
                            <div className="ml-premise__stat" key={stat.label}>
                                <strong>{stat.value}</strong>
                                <span>{stat.label}</span>
                                <small className="ml-mono">{stat.sub}</small>
                            </div>
                        ))}
                    </div>
                </Reveal>
            </div>
        </section>
    );
}

/* ─────────────────────────────────────────────────────────────
   02 — PORTRAIT INTERLUDE : layered load, copy dissolve, drawn mark
   ───────────────────────────────────────────────────────────── */
function PortraitLetter({ char, index, progress, reduceMotion }) {
    const start = 0.6 + index * 0.075;
    const clip = useTransform(
        progress,
        [start, start + 0.06],
        ['inset(0 100% 0 0)', 'inset(0 0% 0 0)'],
    );
    const fill = useTransform(progress, [start + 0.03, start + 0.1], [0, 1]);
    const y = useTransform(progress, [start, start + 0.08], [18, 0]);

    return (
        <motion.span
            className="ml-sidan__letter"
            style={{
                clipPath: reduceMotion ? 'inset(0 0% 0 0)' : clip,
                y: reduceMotion ? 0 : y,
            }}
        >
            <span className="ml-sidan__stroke">{char}</span>
            <motion.span className="ml-sidan__fill" style={{ opacity: reduceMotion ? 1 : fill }}>{char}</motion.span>
        </motion.span>
    );
}

export function Portrait() {
    const ref = useRef(null);
    const reduceMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

    const clip = useTransform(
        scrollYProgress,
        [0.06, 0.34],
        ['inset(14% 16% 14% 16% round 2px)', 'inset(0% 0% 0% 0% round 0px)'],
    );
    const blurPx = useTransform(scrollYProgress, [0, 0.3], [18, 0]);
    const imageFilter = useTransform(blurPx, (v) => `blur(${v}px) ${BRAND_FILTER}`);
    const imageOpacity = useTransform(scrollYProgress, [0, 0.18], [0.3, 0.88]);
    const loaderOpacity = useTransform(scrollYProgress, [0, 0.12, 0.3], [1, 1, 0]);
    const scanY = useTransform(scrollYProgress, [0, 0.3], ['-100%', '400%']);
    const copyOpacity = useTransform(scrollYProgress, [0.22, 0.34, 0.5, 0.62], [0, 1, 1, 0]);
    const copyY = useTransform(scrollYProgress, [0.22, 0.34, 0.62], [28, 0, -18]);
    const dimOpacity = useTransform(scrollYProgress, [0.58, 0.82], [0, 0.52]);
    const sidanOpacity = useTransform(scrollYProgress, [0.56, 0.66, 1], [0, 1, 1]);
    const sidanY = useTransform(scrollYProgress, [0.56, 0.7], [30, 0]);

    return (
        <section ref={ref} className="ml-portrait" data-chapter="about">
            <div className="ml-portrait__stage">
                <motion.div
                    className="ml-portrait__media"
                    style={{ clipPath: reduceMotion ? 'inset(0% 0% 0% 0% round 0px)' : clip }}
                >
                    <motion.img
                        src="/assets/cinematic-shadows-portrait.png"
                        alt="Siluna Nusal"
                        loading="lazy"
                        style={{
                            filter: reduceMotion ? BRAND_FILTER : imageFilter,
                            opacity: reduceMotion ? 0.88 : imageOpacity,
                        }}
                    />
                    <motion.div
                        className="ml-portrait__loader"
                        style={{ opacity: reduceMotion ? 0 : loaderOpacity }}
                        aria-hidden="true"
                    >
                        <motion.span className="ml-portrait__scan-line" style={{ y: reduceMotion ? 0 : scanY }} />
                        <span className="ml-mono ml-portrait__loader-label">RESOLVING FIGURE · 01</span>
                        <span className="ml-mono ml-portrait__loader-state">SOURCE / PORTRAIT</span>
                    </motion.div>
                    <motion.div
                        className="ml-portrait__copy"
                        style={{ opacity: reduceMotion ? 0 : copyOpacity, y: reduceMotion ? 0 : copyY }}
                    >
                        <span className="ml-mono">THE PERSON BEHIND THE PROCESSES</span>
                        <p>Built to <em>last.</em></p>
                    </motion.div>
                    <motion.div
                        className="ml-portrait__dim"
                        style={{ opacity: reduceMotion ? 0.52 : dimOpacity }}
                        aria-hidden="true"
                    />
                    <motion.div
                        className="ml-sidan"
                        style={{ opacity: reduceMotion ? 1 : sidanOpacity, y: reduceMotion ? 0 : sidanY }}
                        aria-label="SIDAN"
                    >
                        <div className="ml-sidan__letters" aria-hidden="true">
                            {'SIDAN'.split('').map((char, index) => (
                                <PortraitLetter
                                    key={`${char}-${index}`}
                                    char={char}
                                    index={index}
                                    progress={scrollYProgress}
                                    reduceMotion={reduceMotion}
                                />
                            ))}
                        </div>
                        <span className="ml-mono ml-sidan__caption">SIGNATURE / SIDAN</span>
                    </motion.div>
                </motion.div>
                <div className="ml-portrait__caption ml-mono">
                    <span>SILUNA NUSAL · SOFTWARE ENGINEER</span><span>COLOMBO, SRI LANKA</span>
                </div>
            </div>
        </section>
    );
}

/* ─────────────────────────────────────────────────────────────
   03 — SELECTED WORK : 3D cinema deck, spring scrub & iris wipe
   ───────────────────────────────────────────────────────────── */

const SCENE_CHOREO = [
    {
        // Scene 01 starts locked-in cleanly when entering #work, then peels into depth
        opIn: [0, 0.24, 0.37],
        opOut: [1, 1, 0],
        yIn: [0, 0.24, 0.38],
        yOut: [0, 0, -56],
        scaleIn: [0, 0.24, 0.38],
        scaleOut: [1, 1, 0.9],
        rotIn: [0, 0.24, 0.38],
        rotOut: [0, 0, 5],
        dwell: [0, 0.34],
        snapTarget: 0.04,
        immediate: true,
    },
    {
        // Scene 02 glides up from depth, locks, then peels back
        opIn: [0.24, 0.36, 0.60, 0.72],
        opOut: [0, 1, 1, 0],
        yIn: [0.24, 0.38, 0.60, 0.73],
        yOut: [68, 0, 0, -56],
        scaleIn: [0.24, 0.38, 0.60, 0.73],
        scaleOut: [0.92, 1, 1, 0.9],
        rotIn: [0.24, 0.38, 0.60, 0.73],
        rotOut: [-6, 0, 0, 5],
        dwell: [0.34, 0.68],
        snapTarget: 0.49,
        immediate: false,
    },
    {
        // Scene 03 glides up from depth and stays locked cleanly through exit
        opIn: [0.60, 0.73, 1],
        opOut: [0, 1, 1],
        yIn: [0.60, 0.74, 1],
        yOut: [68, 0, 0],
        scaleIn: [0.60, 0.74, 1],
        scaleOut: [0.92, 1, 1],
        rotIn: [0.60, 0.74, 1],
        rotOut: [-6, 0, 0],
        dwell: [0.70, 1],
        snapTarget: 0.88,
        immediate: false,
    },
];

function WorkVisualViewport({ project, dwellProgress, reduceMotion }) {
    const frameRef = useRef(null);
    const mx = useMotionValue(0);
    const my = useMotionValue(0);
    const gx = useMotionValue(50);
    const gy = useMotionValue(50);

    const tiltX = useSpring(my, { stiffness: 180, damping: 22 });
    const tiltY = useSpring(mx, { stiffness: 180, damping: 22 });
    const glowX = useSpring(gx, { stiffness: 160, damping: 24 });
    const glowY = useSpring(gy, { stiffness: 160, damping: 24 });

    const imgScale = useTransform(dwellProgress, [0, 1], [1.1, 1.01]);
    const imgY = useTransform(dwellProgress, [0, 1], ['4%', '-4%']);
    const irisClip = useTransform(
        dwellProgress,
        [0, 0.25],
        ['inset(6% 6% 6% 6% round 2px)', 'inset(0% 0% 0% 0% round 0px)'],
    );
    const sheenX = useTransform(dwellProgress, [0, 0.45, 1], ['-120%', '140%', '140%']);

    const handleMove = useCallback(
        (e) => {
            if (reduceMotion || !frameRef.current) return;
            const rect = frameRef.current.getBoundingClientRect();
            const px = (e.clientX - rect.left) / rect.width;
            const py = (e.clientY - rect.top) / rect.height;
            mx.set((px - 0.5) * 9);
            my.set((0.5 - py) * 7);
            gx.set(px * 100);
            gy.set(py * 100);
        },
        [mx, my, gx, gy, reduceMotion],
    );

    const handleLeave = useCallback(() => {
        mx.set(0);
        my.set(0);
        gx.set(50);
        gy.set(50);
    }, [mx, my, gx, gy]);

    const spotlight = useTransform([glowX, glowY], ([x, y]) =>
        `radial-gradient(380px circle at ${x}% ${y}%, rgba(236, 212, 155, 0.16), transparent 65%)`,
    );

    return (
        <motion.div
            ref={frameRef}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
            className="ml-work__scene-visual"
            style={{
                rotateX: reduceMotion ? 0 : tiltX,
                rotateY: reduceMotion ? 0 : tiltY,
                transformStyle: 'preserve-3d',
            }}
        >
            {project.image && (
                <motion.div
                    className="ml-work__scene-image-wrap"
                    style={{
                        clipPath: reduceMotion ? 'inset(0% 0% 0% 0%)' : irisClip,
                    }}
                >
                    <motion.img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="ml-work__scene-img"
                        style={{
                            scale: reduceMotion ? 1 : imgScale,
                            y: reduceMotion ? 0 : imgY,
                        }}
                    />
                </motion.div>
            )}

            {/* Dynamic specular cursor spotlight */}
            <motion.div
                className="ml-work__spotlight"
                style={{ background: spotlight }}
                aria-hidden="true"
            />

            {/* Diagonal metallic sheen sweep */}
            <motion.div
                className="ml-work__sheen"
                style={{ x: reduceMotion ? '140%' : sheenX }}
                aria-hidden="true"
            />

            {/* Precision architectural viewfinder corners */}
            <span className="ml-work__corner ml-work__corner--tl" aria-hidden="true" />
            <span className="ml-work__corner ml-work__corner--tr" aria-hidden="true" />
            <span className="ml-work__corner ml-work__corner--bl" aria-hidden="true" />
            <span className="ml-work__corner ml-work__corner--br" aria-hidden="true" />

            <motion.span
                className="ml-work__boot-bar"
                style={{ scaleX: reduceMotion ? 1 : dwellProgress }}
                aria-hidden="true"
            />

            <div className="ml-work__scene-hud ml-mono">
                <span className="ml-work__scene-num">FIG. {project.n} // 03</span>
                <span className="ml-work__scene-plate">{project.category}</span>
            </div>
        </motion.div>
    );
}

function WorkSceneCard({ project, index, progress, reduceMotion }) {
    const choreo = SCENE_CHOREO[index];
    const opacity = useTransform(progress, choreo.opIn, choreo.opOut);
    const pointerEvents = useTransform(opacity, (v) => (v > 0.55 ? 'auto' : 'none'));
    const y = useTransform(progress, choreo.yIn, choreo.yOut);
    const scale = useTransform(progress, choreo.scaleIn, choreo.scaleOut);
    const rotateX = useTransform(progress, choreo.rotIn, choreo.rotOut);
    const zIndex = useTransform(opacity, (v) => (v > 0.45 ? 10 + index : 1));

    const dwellProgress = useTransform(progress, choreo.dwell, [0, 1]);

    // Card 01 enters crisp immediately; Cards 02 & 03 cascade sub-elements during transition
    const enterStart = choreo.immediate ? 0 : 0.08;
    const metricsOpacity = useTransform(
        dwellProgress,
        choreo.immediate ? [0, 0.01] : [enterStart, 0.36],
        choreo.immediate ? [1, 1] : [0, 1],
    );
    const metricsY = useTransform(
        dwellProgress,
        choreo.immediate ? [0, 0.01] : [enterStart, 0.36],
        choreo.immediate ? [0, 0] : [20, 0],
    );
    const stackOpacity = useTransform(
        dwellProgress,
        choreo.immediate ? [0, 0.01] : [0.22, 0.48],
        choreo.immediate ? [1, 1] : [0, 1],
    );
    const stackY = useTransform(
        dwellProgress,
        choreo.immediate ? [0, 0.01] : [0.22, 0.48],
        choreo.immediate ? [0, 0] : [14, 0],
    );
    const linksOpacity = useTransform(
        dwellProgress,
        choreo.immediate ? [0, 0.01] : [0.34, 0.56],
        choreo.immediate ? [1, 1] : [0, 1],
    );
    const ghostY = useTransform(dwellProgress, [0, 1], [12, -16]);

    return (
        <motion.article
            className="ml-work__scene"
            style={{
                opacity,
                y: reduceMotion ? 0 : y,
                scale: reduceMotion ? 1 : scale,
                rotateX: reduceMotion ? 0 : rotateX,
                pointerEvents,
                zIndex,
                transformPerspective: 1200,
                transformOrigin: 'center center',
            }}
        >
            {/* Top card progress border trace */}
            <motion.div
                className="ml-work__card-trace"
                style={{ scaleX: reduceMotion ? 1 : dwellProgress }}
                aria-hidden="true"
            />

            <WorkVisualViewport
                project={project}
                dwellProgress={dwellProgress}
                reduceMotion={reduceMotion}
            />

            <div className="ml-work__scene-copy">
                <motion.span
                    className="ml-work__ghost-num"
                    style={{ y: reduceMotion ? 0 : ghostY }}
                    aria-hidden="true"
                >
                    {project.n}
                </motion.span>

                <div className="ml-work-card__top ml-mono">
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                </div>

                <h3>{project.title}</h3>
                <p className="ml-work-card__sub">{project.subtitle}</p>
                <p className="ml-work-card__desc">{project.description}</p>

                <div className="ml-work-card__meta">
                    <span className="ml-mono">
                        <i className="ml-work-card__pulse" aria-hidden="true" />
                        {project.status}
                    </span>
                    <motion.div
                        className="ml-work-card__metrics"
                        style={{
                            opacity: reduceMotion ? 1 : metricsOpacity,
                            y: reduceMotion ? 0 : metricsY,
                        }}
                    >
                        {project.metrics.map(([label, value]) => (
                            <div key={label} className="ml-work-card__metric-row">
                                <strong>{value}</strong>
                                <small className="ml-mono">{label}</small>
                            </div>
                        ))}
                    </motion.div>
                </div>

                <motion.ul
                    className="ml-work-card__stack ml-mono"
                    style={{
                        opacity: reduceMotion ? 1 : stackOpacity,
                        y: reduceMotion ? 0 : stackY,
                    }}
                >
                    {project.stack.map((tool) => <li key={tool}>{tool}</li>)}
                </motion.ul>

                <motion.div
                    className="ml-work-card__links ml-mono"
                    style={{ opacity: reduceMotion ? 1 : linksOpacity }}
                >
                    {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer noopener" data-cursor>
                            <span>SOURCE CODE</span>
                            <span aria-hidden="true">↗</span>
                        </a>
                    )}
                    {project.link && (
                        <a href={project.link} target="_blank" rel="noreferrer noopener" data-cursor>
                            <span>LIVE SYSTEM</span>
                            <span aria-hidden="true">↗</span>
                        </a>
                    )}
                </motion.div>
            </div>
        </motion.article>
    );
}

function WorkChapterPill({ project, index, activeIndex, onSelect }) {
    const isActive = activeIndex === index;
    return (
        <button
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(index)}
            className={`ml-work__tab ${isActive ? 'is-active' : ''}`}
            data-cursor
        >
            <span className="ml-mono ml-work__tab-num">{project.n}</span>
            <span className="ml-work__tab-title">{project.title}</span>
            {isActive && (
                <motion.span
                    layoutId="mlWorkActiveBar"
                    className="ml-work__tab-bar"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                />
            )}
        </button>
    );
}

export function FeaturedWork() {
    const ref = useRef(null);
    const reduceMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
    const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.32 });
    const effectiveProgress = reduceMotion ? scrollYProgress : smoothProgress;

    const [activeIndex, setActiveIndex] = useState(0);

    useMotionValueEvent(scrollYProgress, 'change', (latest) => {
        const next = latest < 0.31 ? 0 : latest < 0.67 ? 1 : 2;
        if (next !== activeIndex) setActiveIndex(next);
    });

    const handleSelectChapter = useCallback((idx) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const sectionTop = window.scrollY + rect.top;
        const scrollableSpan = ref.current.offsetHeight - window.innerHeight;
        const targetY = sectionTop + scrollableSpan * SCENE_CHOREO[idx].snapTarget;
        window.scrollTo({ top: targetY, behavior: 'smooth' });
    }, []);

    return (
        <section id="work" ref={ref} className="ml-work" data-chapter="work">
            <div className="ml-work__sticky">
                <div className="ml-work__head">
                    <div>
                        <span className="ml-eyebrow">02 / SELECTED WORK</span>
                        <h2 className="ml-display">
                            <MaskedLine>Selected</MaskedLine>
                            <MaskedLine delay={0.08}><em>projects.</em></MaskedLine>
                        </h2>
                    </div>
                    <p>
                        A few of the projects I’ve spent the most time on: a Linux distro, a small compiled language,
                        and an Android service that runs in the background.
                    </p>
                </div>

                {/* Interactive scrubbed reel selector bar */}
                <div className="ml-work__reel-bar">
                    <div className="ml-work__tabs" role="tablist" aria-label="Featured systems">
                        {FEATURED.map((project, index) => (
                            <WorkChapterPill
                                key={project.id}
                                project={project}
                                index={index}
                                activeIndex={activeIndex}
                                onSelect={handleSelectChapter}
                            />
                        ))}
                    </div>
                    <div className="ml-work__rail-track" aria-hidden="true">
                        <motion.span
                            className="ml-work__rail-fill"
                            style={{ scaleX: effectiveProgress }}
                        />
                    </div>
                </div>

                <div className="ml-work__stage">
                    {FEATURED.map((project, index) => (
                        <WorkSceneCard
                            key={project.id}
                            project={project}
                            index={index}
                            progress={effectiveProgress}
                            reduceMotion={reduceMotion}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ─────────────────────────────────────────────────────────────
   04 — THE INDEX : the complete register
   ───────────────────────────────────────────────────────────── */
export function ProjectIndex() {
    const [group, setGroup] = useState('ALL');
    const shown = group === 'ALL' ? PROJECTS : PROJECTS.filter((project) => project.category === group);

    return (
        <section id="index" className="ml-index" data-chapter="index">
            <div className="ml-index__head">
                <div>
                    <span className="ml-eyebrow">03 / PROJECT INDEX</span>
                    <h2 className="ml-display">Other things <em>I’ve built.</em></h2>
                </div>
                <p>
                    A fuller list of my projects, from Linux tools to Android apps and experiments.
                    Use the filters to browse by area.
                </p>
            </div>

            <div className="ml-index__filters ml-mono" role="group" aria-label="Filter projects">
                {CATEGORIES.map((category) => (
                    <button
                        key={category}
                        className={group === category ? 'is-active' : ''}
                        onClick={() => setGroup(category)}
                        data-cursor
                    >
                        {category}
                        <span>{category === 'ALL' ? PROJECTS.length : PROJECTS.filter((project) => project.category === category).length}</span>
                    </button>
                ))}
            </div>

            <div className="ml-index__list">
                <AnimatePresence mode="popLayout">
                    {shown.map((project, index) => (
                        <motion.article
                            key={project.id}
                            layout
                            className="ml-row"
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.5, delay: (index % 5) * 0.03, ease: EASE }}
                            data-cursor
                        >
                            <span className="ml-row__n ml-mono">{project.n}</span>
                            <PatternGlyph kind={index % 4} />
                            <h3 className="ml-row__title">{project.title}</h3>
                            <p className="ml-row__desc">{project.subtitle}</p>
                            <span className="ml-row__tag ml-mono">{project.category}</span>
                        </motion.article>
                    ))}
                </AnimatePresence>
            </div>
            <p className="ml-index__foot ml-mono">12 PROJECTS · 4 AREAS · BUILT BY ME</p>
        </section>
    );
}

/* ─────────────────────────────────────────────────────────────
   05 — CRAFT : stacked cards + scrubbed proficiency
   ───────────────────────────────────────────────────────────── */
function PillarCard({ pillar, index, reduceMotion }) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    const y = useTransform(scrollYProgress, [0, 0.45, 1], [70, 0, -30]);
    const scale = useTransform(scrollYProgress, [0, 0.45, 1], [0.97, 1, 0.97]);

    return (
        <motion.article
            ref={ref}
            className="ml-pillar"
            style={{
                y: reduceMotion ? 0 : y,
                scale: reduceMotion ? 1 : scale,
                top: `calc(96px + ${index * 14}px)`,
                zIndex: index + 1,
            }}
        >
            <span className="ml-pillar__n ml-mono">{pillar.n} / 04</span>
            <h3>{pillar.title}</h3>
            <span className="ml-pillar__sub ml-mono">{pillar.sub}</span>
            <p>{pillar.summary}</p>
            <ul className="ml-pillar__specs ml-mono">
                {pillar.specs.map((spec) => <li key={spec}>{spec}</li>)}
            </ul>
        </motion.article>
    );
}

function ProfRow({ row }) {
    const [label, detail, level, state] = row;
    const ref = useRef(null);
    const reduceMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    const scaleX = useTransform(scrollYProgress, [0, 0.65], [0, 1]);
    const count = useTransform(scaleX, (v) => Math.round(v * level));
    const display = useTransform(count, (v) => `${v}%`);

    return (
        <div className="ml-prof__row" ref={ref}>
            <div className="ml-prof__label">
                <strong>{label}</strong>
                <span className="ml-mono">{detail}</span>
            </div>
            <div className="ml-prof__bar">
                <motion.span style={{ scaleX: reduceMotion ? 1 : scaleX, width: `${level}%` }} />
            </div>
            <span className="ml-prof__level ml-mono">
                <span>{state}</span>
                <motion.em>{reduceMotion ? `${level}%` : display}</motion.em>
            </span>
        </div>
    );
}

export function Craft() {
    const reduceMotion = useReducedMotion();

    return (
        <section id="craft" className="ml-craft" data-chapter="craft">
            <div className="ml-craft__head">
                <span className="ml-eyebrow">04 / SKILLS</span>
                <h2 className="ml-display">What I like <em>working on.</em></h2>
                <p>
                    These are the areas I keep coming back to—mostly low-level software, Android, and tooling.
                    I’m still learning, but I’ve built enough to be comfortable getting my hands dirty.
                </p>
            </div>

            <div className="ml-craft__grid">
                <div className="ml-craft__stack">
                    {PILLARS.map((pillar, index) => (
                        <PillarCard
                            key={pillar.n}
                            pillar={pillar}
                            index={index}
                            reduceMotion={reduceMotion}
                        />
                    ))}
                </div>

                <Reveal className="ml-prof">
                    <div className="ml-prof__top ml-mono">
                        <span>PROFICIENCY INDEX</span><span>08 / TRACKED</span>
                    </div>
                    <div className="ml-prof__rows">
                        {PROFICIENCY.map((row) => <ProfRow key={row[0]} row={row} />)}
                    </div>
                    <p className="ml-prof__note ml-mono">Rough self-assessment based on projects I’ve shipped.</p>
                </Reveal>
            </div>

            <Reveal className="ml-craft__tools">
                <span className="ml-mono ml-craft__stack-label">TOOLS IN ROTATION</span>
                <div className="ml-craft__chips ml-mono">
                    {TECH_TICKER.map((tool) => <span key={tool}>{tool}</span>)}
                </div>
            </Reveal>
        </section>
    );
}

/* ─────────────────────────────────────────────────────────────
   06 — RECORD
   ───────────────────────────────────────────────────────────── */
function TimelineItem({ item, index, progress, reduceMotion }) {
    const center = (index + 0.5) / MILESTONES.length;
    const markerScale = useTransform(progress, [center - 0.055, center, center + 0.055], [1, 1.5, 1]);
    const markerGlow = useTransform(
        progress,
        [center - 0.055, center, center + 0.055],
        ['0 0 0 rgba(201, 164, 92, 0)', '0 0 14px rgba(201, 164, 92, 0.75)', '0 0 0 rgba(201, 164, 92, 0)'],
    );

    return (
        <Reveal className="ml-timeline__item" delay={(index % 3) * 0.03}>
            <div className="ml-timeline__date ml-mono">
                <strong>{item.year}</strong><span>{item.q}</span>
            </div>
            <div className="ml-timeline__marker" aria-hidden="true">
                <motion.span style={{ scale: reduceMotion ? 1 : markerScale, boxShadow: reduceMotion ? 'none' : markerGlow }} />
            </div>
            <div className="ml-timeline__body">
                <div className="ml-timeline__top ml-mono">
                    <span className={item.active ? 'is-active' : ''}>{item.type}</span>
                    <span>{item.domain}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <div className="ml-timeline__tags ml-mono">
                    {item.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
            </div>
        </Reveal>
    );
}

export function Timeline() {
    const listRef = useRef(null);
    const reduceMotion = useReducedMotion();
    const [activeIndex, setActiveIndex] = useState(0);
    const { scrollYProgress } = useScroll({ target: listRef, offset: ['start center', 'end center'] });
    const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

    useMotionValueEvent(scrollYProgress, 'change', (v) => {
        setActiveIndex(Math.min(MILESTONES.length - 1, Math.max(0, Math.floor(v * MILESTONES.length))));
    });

    const active = MILESTONES[activeIndex];

    return (
        <section id="timeline" className="ml-timeline" data-chapter="timeline">
            <div className="ml-timeline__head">
                <span className="ml-eyebrow">05 / TIMELINE</span>
                <h2 className="ml-display">How I got <em>here.</em></h2>
                <p>A quick timeline of the projects, studies, and experiments that shaped how I build software.</p>
                <div className="ml-timeline__active ml-mono" aria-hidden="true">
                    <span>NOW READING</span>
                    <strong>{active.year}</strong>
                    <em>{active.q}</em>
                </div>
            </div>
            <div className="ml-timeline__list" ref={listRef}>
                <div className="ml-timeline__spine-layer" aria-hidden="true">
                    <div className="ml-timeline__spine">
                        <svg viewBox="0 0 10 1000" preserveAspectRatio="none">
                            <motion.line
                                x1="5" y1="0" x2="5" y2="1000"
                                stroke="var(--ml-gold)" strokeWidth="1" vectorEffect="non-scaling-stroke"
                                style={{ pathLength: reduceMotion ? 1 : pathLength }}
                            />
                        </svg>
                    </div>
                </div>
                {MILESTONES.map((item, index) => (
                    <TimelineItem
                        key={`${item.year}-${item.q}`}
                        item={item}
                        index={index}
                        progress={scrollYProgress}
                        reduceMotion={reduceMotion}
                    />
                ))}
            </div>
        </section>
    );
}

/* ─────────────────────────────────────────────────────────────
   07 — ON THE BENCH
   ───────────────────────────────────────────────────────────── */
function ResearchTask({ task, done, index, progress, reduceMotion }) {
    const opacity = useTransform(
        progress,
        [0.2 + index * 0.12, 0.36 + index * 0.12],
        [0.25, 1],
    );
    return (
        <motion.li className={done ? 'is-done' : ''} style={{ opacity: reduceMotion ? 1 : opacity }}>
            <span aria-hidden="true">{done ? '●' : '○'}</span>{task}
        </motion.li>
    );
}

function ResearchCard({ lab, index }) {
    const ref = useRef(null);
    const reduceMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    const bar = useTransform(scrollYProgress, [0.15, 0.75], [0, lab.progress / 100]);

    return (
        <motion.article
            ref={ref}
            className="ml-research__card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.7, delay: (index % 3) * 0.05, ease: EASE }}
        >
            <div className="ml-research__top ml-mono">
                <span>{lab.id}</span><span>{lab.type}</span>
            </div>
            <h3>{lab.title}</h3>
            <p>{lab.desc}</p>
            <div className="ml-research__meta ml-mono">
                <span>Ɑ {lab.branch}</span><span>{lab.commit} · {lab.target}</span>
            </div>
            <div className="ml-research__progress">
                <motion.span style={{ scaleX: reduceMotion ? lab.progress / 100 : bar }} />
            </div>
            <div className="ml-research__status ml-mono">
                <span>{lab.status}</span><span>{lab.progress}%</span>
            </div>
            <ul className="ml-research__tasks ml-mono">
                {lab.tasks.map((task, taskIndex) => (
                    <ResearchTask
                        key={task}
                        task={task}
                        done={taskIndex < Math.round((lab.progress / 100) * lab.tasks.length)}
                        index={taskIndex}
                        progress={scrollYProgress}
                        reduceMotion={reduceMotion}
                    />
                ))}
            </ul>
            <div className="ml-research__metric ml-mono">
                <span>{lab.metric[0]}</span><strong>{lab.metric[1]}</strong>
            </div>
        </motion.article>
    );
}

export function Research() {
    return (
        <section className="ml-research" data-chapter="timeline">
            <div className="ml-research__head">
                <span className="ml-eyebrow">06 / CURRENT WORK</span>
                <h2 className="ml-display">What I’m working <em>on now.</em></h2>
                <p>A few active projects and research areas. Some are still rough, but they’re where I’m spending my time.</p>
            </div>
            <div className="ml-research__grid">
                {RESEARCH.map((lab, index) => <ResearchCard key={lab.id} lab={lab} index={index} />)}
            </div>
        </section>
    );
}

/* ─────────────────────────────────────────────────────────────
   08 — CREDENTIALS
   ───────────────────────────────────────────────────────────── */
function BadgeStamp({ title, date, image, index }) {
    return (
        <motion.article
            className="ml-badge"
            initial={{ opacity: 0, y: 16, scale: 0.94, rotate: index % 2 ? 1.5 : -1.5 }}
            whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6, delay: (index % 5) * 0.04, ease: EASE }}
        >
            <motion.div
                className="ml-badge__frame"
                initial={{ filter: 'grayscale(1) sepia(0) opacity(0.35)' }}
                whileInView={{ filter: 'grayscale(0.7) sepia(0.25) opacity(0.85)' }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.8, delay: (index % 5) * 0.04, ease: EASE }}
            >
                <img src={image} alt="" loading="lazy" />
            </motion.div>
            <strong>{title}</strong>
            <span className="ml-mono">{date}</span>
        </motion.article>
    );
}

export function Credentials() {
    return (
        <section className="ml-badges" data-chapter="timeline">
            <div className="ml-badges__head">
                <span className="ml-eyebrow">07 / BADGES</span>
                <h2 className="ml-display">Courses and <em>badges.</em></h2>
            </div>
            <div className="ml-badges__grid">
                {BADGES.map(([title, date, image], index) => (
                    <BadgeStamp key={title} title={title} date={date} image={image} index={index} />
                ))}
            </div>
        </section>
    );
}

/* ─────────────────────────────────────────────────────────────
   09 — RESUME / CV
   ───────────────────────────────────────────────────────────── */
export function Resume() {
    return (
        <section id="resume" className="ml-badges ml-resume" data-chapter="contact">
            <div className="ml-badges__head">
                <span className="ml-eyebrow">08 / RESUME</span>
                <h2 className="ml-display">My experience, <em>at a glance.</em></h2>
                <p style={{ marginTop: '1rem', maxWidth: '36rem', color: 'var(--ml-muted, #a7a29a)', lineHeight: 1.7 }}>
                    A quick summary of my education, projects, and the tools I use most.
                </p>
            </div>
            <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <a className="ml-btn" href={IDENTITY.cv} download data-cursor>
                    <span>DOWNLOAD CV (PDF)</span><span aria-hidden="true">↓</span>
                </a>
                <span className="ml-mono" style={{ opacity: 0.7, fontSize: '0.78rem' }}>SILUNA_NUSAL_CV.PDF</span>
            </div>
        </section>
    );
}

/* ─────────────────────────────────────────────────────────────
   10 — CONTACT
   ───────────────────────────────────────────────────────────── */
export function Contact() {
    return (
        <section id="contact" className="ml-contact" data-chapter="contact">
            <div className="ml-contact__head">
                <span className="ml-eyebrow">09 / CONTACT</span>
                <h2 className="ml-display">Want to get in <em>touch?</em></h2>
                <p>
                    I'm currently open to software engineering internships, graduate opportunities and collaborative projects.
                </p>
                <p>
                    While systems engineering and Linux development are my primary interests, I'm equally open to mobile, backend, full-stack and other software engineering opportunities.
                </p>
                <p>
                    If you think my experience could be useful to your team, I'd love to connect.
                </p>
            </div>

            <motion.a
                className="ml-contact__email"
                href={`mailto:${IDENTITY.email}`}
                data-cursor
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.8, ease: EASE }}
            >
                <span>{IDENTITY.email}</span><span aria-hidden="true">↗</span>
                <motion.span
                    className="ml-contact__email-line"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 1, delay: 0.18, ease: EASE }}
                />
            </motion.a>

            <div className="ml-contact__grid">
                <div className="ml-contact__links">
                    <span className="ml-mono ml-contact__label">ELSEWHERE</span>
                    {SOCIALS.map(([label, href], index) => (
                        <motion.a
                            key={label}
                            href={href}
                            target={href.startsWith('http') ? '_blank' : undefined}
                            rel="noreferrer noopener"
                            data-cursor
                            initial={{ opacity: 0, x: -18 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.4 }}
                            transition={{ duration: 0.6, delay: index * 0.06, ease: EASE }}
                        >
                            <span>{label}</span><span aria-hidden="true">↗</span>
                        </motion.a>
                    ))}
                </div>
                <div className="ml-contact__details">
                    <span className="ml-mono ml-contact__label">DETAILS</span>
                    <p>{IDENTITY.location}</p>
                    <p className="ml-mono">{IDENTITY.status}</p>
                    <a className="ml-btn ml-contact__cta" href={IDENTITY.cv} download data-cursor>
                        <span>DOWNLOAD CV</span><span aria-hidden="true">↓</span>
                    </a>
                    <button className="ml-btn ml-btn--ghost ml-contact__cta" onClick={() => goTo('top')} data-cursor>
                        <span>BACK TO THE TOP</span><span aria-hidden="true">↑</span>
                    </button>
                </div>
            </div>
        </section>
    );
}

/* ─────────────────────────────────────────────────────────────
   FOOTER
   ───────────────────────────────────────────────────────────── */
export function Footer() {
    return (
        <footer className="ml-footer" data-chapter="contact">
            <div className="ml-footer__top">
                <div>
                    <span className="ml-eyebrow">THANKS FOR SCROLLING</span>
                    <p className="ml-footer__line">Built by hand. <em>Still learning.</em></p>
                </div>
                <button className="ml-footer__top-btn ml-mono" onClick={() => goTo('top')} data-cursor>
                    <span className="ml-footer__top-arrow" aria-hidden="true">↑</span> BACK TO TOP
                </button>
            </div>
            <div className="ml-footer__word" aria-hidden="true"><MaskedLine>SILUNA NUSAL</MaskedLine></div>
            <div className="ml-footer__base ml-mono">
                <span>© 2026 SILUNA NUSAL DANGALLA</span>
                <span>COLOMBO, SRI LANKA</span>
                <button
                    type="button"
                    className="ml-footer__admin ml-mono"
                    onClick={() => window.dispatchEvent(new CustomEvent('siluna:open-maintenance-admin'))}
                    data-cursor
                >
                    COLOMBO · ADMIN CONTROL ⚙
                </button>
            </div>
        </footer>
    );
}

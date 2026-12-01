import React, { useEffect, useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useStore from '../store/useStore';

export default function Preloader() {
    const unlockSystem = useStore((state) => state.unlockSystem);

    const [isExiting, setIsExiting] = useState(false);
    const [phase, setPhase] = useState(0); // 0=mount, 1=name, 2=line, 3=tagline
    const exitTimerRef = useRef(null);

    // Phase sequencing
    useEffect(() => {
        const t1 = setTimeout(() => setPhase(1), 100);
        const t2 = setTimeout(() => setPhase(2), 800);
        const t3 = setTimeout(() => setPhase(3), 1100);
        return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
    }, []);

    const triggerExit = useCallback(() => {
        if (isExiting) return;
        setIsExiting(true);
        setTimeout(unlockSystem, 650);
    }, [isExiting, unlockSystem]);

    useEffect(() => {
        exitTimerRef.current = setTimeout(triggerExit, 2600);
        const onInteract = () => triggerExit();
        window.addEventListener('click', onInteract, { once: true });
        window.addEventListener('keydown', onInteract, { once: true });
        window.addEventListener('wheel', onInteract, { once: true });
        window.addEventListener('touchstart', onInteract, { once: true });
        return () => {
            clearTimeout(exitTimerRef.current);
            window.removeEventListener('click', onInteract);
            window.removeEventListener('keydown', onInteract);
            window.removeEventListener('wheel', onInteract);
            window.removeEventListener('touchstart', onInteract);
        };
    }, [triggerExit]);

    const NAME = 'SILUNA';

    return (
        <AnimatePresence>
            {!isExiting && (
                <motion.div
                    key="preloader"
                    initial={{ opacity: 1 }}
                    exit={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 0 }}
                    transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
                    className="fixed inset-0 z-[999999] flex flex-col items-center justify-center select-none overflow-hidden"
                    style={{ background: '#050508' }}
                >
                    {/* Ambient radial glow */}
                    <div
                        aria-hidden
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            background: 'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(0,245,255,0.07) 0%, transparent 70%)',
                        }}
                    />

                    {/* Subtle grid */}
                    <div
                        aria-hidden
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            backgroundImage: 'linear-gradient(rgba(0,245,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,255,0.03) 1px, transparent 1px)',
                            backgroundSize: '48px 48px',
                        }}
                    />

                    {/* Core identity stack */}
                    <div className="relative flex flex-col items-center gap-6">

                        {/* Name — letter stagger reveal */}
                        <div
                            className="flex items-center gap-[0.04em] overflow-hidden py-2"
                            style={{
                                fontFamily: "'Orbitron', 'Syne', system-ui, sans-serif",
                                fontSize: 'clamp(2.8rem, 10vw, 6rem)',
                                fontWeight: 700,
                                letterSpacing: '0.18em',
                                color: '#e8edf8',
                            }}
                        >
                            {NAME.split('').map((char, i) => (
                                <motion.span
                                    key={i}
                                    initial={{ y: 60, opacity: 0 }}
                                    animate={phase >= 1 ? { y: 0, opacity: 1 } : {}}
                                    transition={{
                                        y: { duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
                                        opacity: { duration: 0.35, delay: i * 0.08 },
                                    }}
                                    className="inline-block"
                                >
                                    {char}
                                </motion.span>
                            ))}
                        </div>

                        {/* Plasma sweep line */}
                        <motion.div
                            initial={{ scaleX: 0, opacity: 0 }}
                            animate={phase >= 2 ? { scaleX: 1, opacity: 1 } : {}}
                            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                            style={{
                                transformOrigin: 'left center',
                                width: 'clamp(240px, 50vw, 480px)',
                                height: '1px',
                                background: 'linear-gradient(90deg, transparent 0%, #00f5ff 40%, #00f5ff 60%, transparent 100%)',
                                boxShadow: '0 0 16px rgba(0,245,255,0.6)',
                            }}
                        />

                        {/* Tagline */}
                        <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={phase >= 3 ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, ease: 'easeOut' }}
                            style={{
                                fontFamily: "'JetBrains Mono', monospace",
                                fontSize: 'clamp(9px, 1.2vw, 11px)',
                                letterSpacing: '0.32em',
                                textTransform: 'uppercase',
                                color: 'rgba(0, 245, 255, 0.65)',
                            }}
                        >
                            Systems Architect · Compiler Builder · Colombo
                        </motion.div>
                    </div>

                    {/* Skip pill */}
                    <motion.button
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.4, duration: 0.4 }}
                        onClick={triggerExit}
                        className="absolute bottom-10 px-4 py-1.5 border border-white/10 hover:border-cyan-400/40 text-[10px] font-mono tracking-widest uppercase text-white/30 hover:text-white/60 transition-all cursor-pointer"
                        style={{ background: 'rgba(0,245,255,0.03)' }}
                    >
                        Skip →
                    </motion.button>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

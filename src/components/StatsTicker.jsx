import React from 'react';
import { motion } from 'framer-motion';

const TECH_ITEMS = [
    'C++20 NATIVE',
    'KOTLIN COROUTINES',
    'ANDROID NDK / JNI',
    'LINUX KERNEL /PROC',
    'LLVM IR CODEGEN',
    'AOSP DAEMONS',
    'ZERO-DEP EMBEDDED ML',
    'KERNEL UINPUT',
    'WEBSOCKETS & RTP',
    'QUANTITATIVE PYSPARK',
    'ELF HEADER ANALYSIS',
    'DISTRIBUTED ARCHITECTURE',
    'DETERMINISTIC COMPILER',
    'POSIX THREADS & SHM',
];

// Replicate for seamless infinite marquee loop
const ROW_A = [...TECH_ITEMS, ...TECH_ITEMS, ...TECH_ITEMS];

export default function StatsTicker() {
    return (
        <div className="stats-ticker-wrapper">
            {/* Left + Right edge fades */}
            <div className="ticker-fade ticker-fade--left" />
            <div className="ticker-fade ticker-fade--right" />

            {/* Futuristic Infinite Telemetry Marquee */}
            <motion.div
                className="ticker-track"
                animate={{ x: ['0%', '-33.333%'] }}
                transition={{ duration: 40, ease: 'linear', repeat: Infinity }}
                style={{ width: 'max-content', willChange: 'transform' }}
            >
                {ROW_A.map((item, i) => (
                    <React.Fragment key={`ticker-item-${i}`}>
                        <span className="ticker-text-large">{item}</span>
                        <span className="ticker-separator">●</span>
                    </React.Fragment>
                ))}
            </motion.div>
        </div>
    );
}

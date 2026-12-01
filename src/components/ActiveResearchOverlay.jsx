import React from 'react';
import { GitBranch, Cpu, Activity, CheckCircle2, CircleDot, Circle } from 'lucide-react';
import usePageReveal from '../utils/usePageReveal';

export default function ActiveResearchOverlay() {
    const sectionRef = usePageReveal({ selector: '.research-card', y: 32, stagger: 0.12 });

    const ongoingProjects = [
        {
            id: 'LAB-01',
            title: 'AeroLang LLVM IR Backend & SSA Optimizer',
            type: 'COMPILER ENGINEERING',
            branch: 'wip/llvm-ir-generation',
            commit: 'a8f3d19',
            target: 'x86_64 · AArch64',
            description:
                'Rewriting the AeroLang compiler backend to lower typed AST nodes into Static Single Assignment (SSA) LLVM IR for aggressive dead-code elimination, loop unrolling, and cross-platform native machine code.',
            progress: 78,
            status: 'TESTING & BENCHMARKING',
            tasks: [
                { label: 'Lexical & Recursive-Descent AST Lowering', state: 'done' },
                { label: 'SSA Form & Dominance Frontier Construction', state: 'done' },
                { label: 'Linear-Scan Register Allocation & LLVM IR Pass', state: 'active' },
                { label: 'AArch64 / x86_64 Native Binary Emission', state: 'queued' },
            ],
            metricLabel: 'IR Lowering Overhead',
            metricValue: '< 1.4ms / 1K LOC',
        },
        {
            id: 'LAB-02',
            title: 'Final Year Thesis (FYP) — Deterministic IPC Core',
            type: 'SYSTEMS ARCHITECTURE',
            branch: 'feat/core-architecture',
            commit: 'c42e90b',
            target: 'Linux 6.x · C++20',
            description:
                'Architecting a high-throughput, low-latency distributed runtime for the final year undergraduate thesis. Focuses on arena-allocated memory pools, lock-free ring buffers, and deterministic wire protocols.',
            progress: 52,
            status: 'ACTIVE R&D',
            tasks: [
                { label: 'System Specification & Threat Model', state: 'done' },
                { label: 'Lock-Free Ring Buffer & Arena Allocator', state: 'done' },
                { label: 'Kernel Module & Zero-Copy Socket Transport', state: 'active' },
                { label: 'Multi-Node Latency & Fault-Injection Benchmarks', state: 'queued' },
            ],
            metricLabel: 'Target Tail Latency',
            metricValue: 'p99 < 250μs',
        },
        {
            id: 'LAB-03',
            title: 'Zero-Copy Cross-Device Bridge & Kernel Telemetry',
            type: 'ANDROID NDK & SECURITY',
            branch: 'exp/ebpf-ashmem-bridge',
            commit: '719b04c',
            target: 'Android 14+ · Linux',
            description:
                'Unifying AegisLayer behavioral inspection with ByBridge LAN framing via shared memory descriptors and low-overhead syscall telemetry hooks without frame drops or GC pressure.',
            progress: 64,
            status: 'PROTOTYPE VERIFICATION',
            tasks: [
                { label: 'Mutual TLS 1.3 & Ed25519 Device Pairing', state: 'done' },
                { label: 'JNI DirectByteBuffer Zero-Copy Pipeline', state: 'done' },
                { label: 'eBPF / Procfs Anomaly Scoring Heuristics', state: 'active' },
                { label: 'SELinux Policy & Background Battery Audit', state: 'queued' },
            ],
            metricLabel: 'Memory Footprint',
            metricValue: '< 9.2 MB RSS',
        },
    ];

    return (
        <section ref={sectionRef} className="relative z-10 flex flex-col gap-6">
            {/* Lab Summary Strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-3 rounded-xl border border-[rgba(0,245,255,0.12)] bg-[rgba(0,245,255,0.03)] font-mono text-[10px] uppercase tracking-[0.2em] text-graphite">
                <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] animate-pulse" />
                    <span className="font-bold text-[var(--color-ink)]">COLOMBO SYSTEMS LAB // WORKBENCH TELEMETRY</span>
                    <span className="hidden sm:inline text-graphite/40">|</span>
                    <span className="hidden sm:inline">3 ACTIVE TRACKS</span>
                </div>
                <div className="flex items-center gap-4">
                    <span>TOOLCHAIN: CLANG 18 / LLVM / NDK r26</span>
                    <span className="text-[var(--color-accent)] font-bold">STATUS: NOMINAL</span>
                </div>
            </div>

            {/* 3-Column Research Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full">
                {ongoingProjects.map((project) => (
                    <article
                        key={project.id}
                        data-cursor="Research Node"
                        className="research-card group p-6 md:p-7 rounded-2xl border border-[rgba(0,245,255,0.10)] flex flex-col hover:border-[rgba(0,245,255,0.35)] transition-all duration-300 bg-[rgba(10,11,15,0.60)] hover:bg-[rgba(10,11,15,0.90)] relative overflow-hidden backdrop-blur-md shadow-xl"
                    >
                        {/* Top Accent Line */}
                        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                        {/* Header Meta Row */}
                        <div className="flex items-center justify-between mb-4 pb-3 border-b border-[rgba(0,245,255,0.08)] gap-2">
                            <div className="flex items-center gap-2">
                                <span className="px-2.5 py-0.5 rounded bg-[rgba(0,245,255,0.08)] border border-[rgba(0,245,255,0.20)] text-[var(--color-accent)] font-mono text-[9px] font-bold tracking-[0.2em] uppercase">
                                    {project.id}
                                </span>
                                <span className="text-[10px] tracking-[0.16em] font-mono uppercase text-graphite font-semibold">
                                    {project.type}
                                </span>
                            </div>
                            <span className="text-[9px] tracking-[0.16em] font-mono font-bold uppercase px-2 py-0.5 rounded border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
                                {project.status}
                            </span>
                        </div>

                        {/* Title & Git Metadata */}
                        <div className="mb-5">
                            <h3
                                className="text-xl md:text-2xl font-bold text-[var(--color-ink)] leading-snug mb-3 group-hover:text-[var(--color-accent)] transition-colors"
                                style={{ fontFamily: "'Syne', sans-serif" }}
                            >
                                {project.title}
                            </h3>

                            <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono text-graphite mb-4">
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[rgba(0,245,255,0.04)] border border-[rgba(0,245,255,0.10)] text-[var(--color-ink)]">
                                    <GitBranch className="w-3 h-3 text-[var(--color-accent)]" />
                                    {project.branch}
                                </span>
                                <span className="px-2 py-0.5 rounded bg-[rgba(0,245,255,0.04)] border border-[rgba(0,245,255,0.10)]">
                                    @{project.commit}
                                </span>
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[rgba(0,245,255,0.04)] border border-[rgba(0,245,255,0.10)]">
                                    <Cpu className="w-3 h-3 text-[var(--color-accent)]" />
                                    {project.target}
                                </span>
                            </div>

                            <p className="text-xs md:text-sm text-graphite leading-relaxed font-sans">
                                {project.description}
                            </p>
                        </div>

                        {/* Milestone Checklist */}
                        <div className="mb-6 pt-4 border-t border-[rgba(0,245,255,0.08)] flex flex-col gap-2.5">
                            <div className="text-[9px] font-mono uppercase tracking-[0.22em] text-graphite mb-0.5">
                                Pipeline Milestones
                            </div>
                            {project.tasks.map((task, i) => (
                                <div
                                    key={i}
                                    className="flex items-start gap-2.5 text-xs font-mono leading-snug"
                                >
                                    {task.state === 'done' && (
                                        <CheckCircle2 className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0 mt-0.5" />
                                    )}
                                    {task.state === 'active' && (
                                        <CircleDot className="w-3.5 h-3.5 text-emerald-400 animate-pulse shrink-0 mt-0.5" />
                                    )}
                                    {task.state === 'queued' && (
                                        <Circle className="w-3.5 h-3.5 text-graphite/40 shrink-0 mt-0.5" />
                                    )}
                                    <span
                                        className={
                                            task.state === 'done'
                                                ? 'text-graphite line-through opacity-70'
                                                : task.state === 'active'
                                                ? 'text-[var(--color-ink)] font-bold'
                                                : 'text-graphite/60'
                                        }
                                    >
                                        {task.label}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* Bottom Telemetry & Progress Bar */}
                        <div className="mt-auto pt-4 border-t border-[rgba(0,245,255,0.08)] flex flex-col gap-2.5">
                            <div className="flex items-center justify-between text-[10px] font-mono">
                                <span className="text-graphite uppercase tracking-wider flex items-center gap-1.5">
                                    <Activity className="w-3 h-3 text-[var(--color-accent)]" />
                                    {project.metricLabel}:
                                </span>
                                <span className="font-bold text-[var(--color-ink)]">{project.metricValue}</span>
                            </div>

                            <div className="flex justify-between text-[10px] font-mono tracking-[0.2em] uppercase text-graphite">
                                <span>Track Completion</span>
                                <span className="font-bold text-[var(--color-accent)]">{project.progress}%</span>
                            </div>
                            <div className="w-full h-1.5 bg-[rgba(255,255,255,0.05)] rounded-full overflow-hidden">
                                <div
                                    className="h-full rounded-full transition-all duration-1000 ease-[0.16,1,0.3,1]"
                                    style={{
                                        width: `${project.progress}%`,
                                        background: 'linear-gradient(90deg, rgba(0,245,255,0.5) 0%, var(--color-accent) 100%)',
                                        boxShadow: '0 0 8px rgba(0,245,255,0.4)',
                                    }}
                                />
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

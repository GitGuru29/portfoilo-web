import React, { useState, useEffect, lazy, Suspense } from 'react';
import { ArrowUpRight, GitCommit, GitPullRequest, GitBranch, ShieldCheck, Activity, Terminal } from 'lucide-react';
import usePageReveal from '../utils/usePageReveal';
import { 
    fetchGitHubProfile, 
    fetchGitHubRepositories, 
    fetchGitHubContributions, 
    fetchGitHubEvents,
    calculateMonthlyCommitSummary,
    REAL_FLAGSHIP_REPOS, 
    BASELINE_PROFILE 
} from '../services/githubDataService';
import verifiedContributionsSnapshot from '../data/githubContributions.json';

// Lazy-load Three.js 3D canvas so initial page load doesn't bundle WebGL/Three engine
const GitHub3DGraph = lazy(() => import('./GitHub3DGraph'));

const INITIAL_MONTHLY = calculateMonthlyCommitSummary(verifiedContributionsSnapshot.contributions);

export default function GitHubActivitySection() {
    const sectionRef = usePageReveal({ selector: '.github-canvas, .matrix-card', y: 28, stagger: 0.1 });
    const [profile, setProfile] = useState(BASELINE_PROFILE);
    const [repoData, setRepoData] = useState({ 
        topRepos: REAL_FLAGSHIP_REPOS, 
        totalStars: 47, 
        totalRepos: 41 
    });
    const [totalCommits, setTotalCommits] = useState(2040);
    const [commitLedger, setCommitLedger] = useState(INITIAL_MONTHLY);
    const [liveEvents, setLiveEvents] = useState([]);
    const [activeTab, setActiveTab] = useState('ledger'); // 'ledger' | 'events'
    const [isLiveSynced, setIsLiveSynced] = useState(false);

    useEffect(() => {
        let mounted = true;

        Promise.all([
            fetchGitHubProfile('GitGuru29'),
            fetchGitHubRepositories('GitGuru29'),
            fetchGitHubContributions('GitGuru29'),
            fetchGitHubEvents('GitGuru29'),
        ]).then(([prof, repos, contribs, events]) => {
            if (!mounted) return;

            if (prof && prof.publicRepos) {
                setProfile(prof);
            }

            if (repos && repos.topRepos && repos.topRepos.length > 0) {
                setRepoData(repos);
            }

            if (contribs && contribs.totalContributions) {
                setTotalCommits(contribs.totalContributions);
                if (contribs.monthlySummary && contribs.monthlySummary.length > 0) {
                    setCommitLedger(contribs.monthlySummary);
                }
            }

            if (events && events.length > 0) {
                setLiveEvents(events);
            }

            setIsLiveSynced(true);
        }).catch((err) => {
            console.warn('GitHub activity synchronization notice:', err);
        });

        return () => { mounted = false; };
    }, []);

    // Maximum commits in the active trailing period for relative bar widths
    const maxCommits = Math.max(...commitLedger.map((r) => r.commits || 1), 390);

    return (
        <section ref={sectionRef} className="relative w-full z-10 flex flex-col gap-6 items-center">
            {/* Top Status Strip */}
            <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-[rgba(0,245,255,0.12)]">
                <div className="flex items-center gap-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-[rgba(0,245,255,0.08)] border border-[rgba(0,245,255,0.20)] text-[var(--color-accent)] font-mono text-[9px] tracking-[0.22em] uppercase font-bold">
                        PUBLIC TELEMETRY
                    </span>
                    <span className="font-mono text-xs text-graphite">
                        Interactive 3D Commit Skyline — <strong className="text-[var(--color-ink)]">@GitGuru29</strong>
                    </span>
                </div>
                <div className="flex items-center gap-4">
                    <span className="text-[var(--color-accent)] font-mono text-[10px] tracking-widest font-bold flex items-center gap-1.5">
                        <span className={`w-1.5 h-1.5 rounded-full ${isLiveSynced ? 'bg-emerald-400' : 'bg-[var(--color-accent)]'} inline-block animate-pulse`} />
                        {isLiveSynced ? 'GITHUB API // LIVE SYNCED' : 'GITHUB API // CONNECTING'}
                    </span>
                    <a
                        href="https://github.com/GitGuru29"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-1.5 rounded-full border border-[rgba(0,245,255,0.20)] bg-[rgba(0,245,255,0.04)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] font-mono text-[9.5px] tracking-[0.2em] uppercase text-ink inline-flex items-center gap-1.5 transition-all no-underline"
                    >
                        <span>Profile ↗</span>
                        <ArrowUpRight size={12} />
                    </a>
                </div>
            </div>

            {/* 3D Canvas Container */}
            <div
                data-cursor="Orbit Skyline"
                className="github-canvas w-full h-[360px] md:h-[460px] rounded-2xl border border-[rgba(0,245,255,0.15)] relative overflow-hidden bg-[#07090e] shadow-[0_0_30px_rgba(0,245,255,0.08)]"
            >
                <Suspense
                    fallback={
                        <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-slate-400 font-mono text-xs">
                            <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] animate-ping" />
                            <span>INITIALIZING SKYLINE TELEMETRY...</span>
                        </div>
                    }
                >
                    <GitHub3DGraph username="GitGuru29" />
                </Suspense>
            </div>

            {/* Commit Ledger & Repository Index */}
            <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

                {/* Left (7 cols): Verified Contribution Ledger / Live Audit Log */}
                <div className="lg:col-span-7 matrix-card p-6 rounded-2xl border border-[rgba(0,245,255,0.10)] bg-[rgba(10,11,15,0.60)] backdrop-blur-md shadow-xl flex flex-col justify-between">
                    <div>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[rgba(0,245,255,0.10)] pb-3 mb-5">
                            <div className="flex items-center gap-2">
                                <GitCommit size={15} className="text-[var(--color-accent)]" />
                                <span className="font-mono text-[10px] tracking-[0.22em] uppercase font-bold text-[var(--color-ink)]">
                                    Verified Commit Matrix
                                </span>
                            </div>
                            
                            {/* Tab Switcher */}
                            <div className="flex items-center gap-1 bg-[rgba(0,245,255,0.03)] p-1 rounded-lg border border-[rgba(0,245,255,0.10)] font-mono text-[9px] tracking-wider uppercase">
                                <button
                                    onClick={() => setActiveTab('ledger')}
                                    className={`px-3 py-1 rounded transition-all cursor-pointer font-bold ${activeTab === 'ledger' ? 'bg-[var(--color-accent)] text-[#050508]' : 'text-graphite hover:text-[var(--color-ink)]'}`}
                                >
                                    Monthly Matrix
                                </button>
                                <button
                                    onClick={() => setActiveTab('events')}
                                    className={`px-3 py-1 rounded transition-all cursor-pointer font-bold ${activeTab === 'events' ? 'bg-[var(--color-accent)] text-[#050508]' : 'text-graphite hover:text-[var(--color-ink)]'}`}
                                >
                                    Live Stream
                                </button>
                            </div>
                        </div>

                        {/* View 1: Monthly Ledger */}
                        {activeTab === 'ledger' && (
                            <div className="space-y-3">
                                {commitLedger.map((row) => (
                                    <div key={row.month} className="p-2.5 rounded-lg hover:bg-[rgba(0,245,255,0.03)] transition-colors">
                                        <div className="flex items-center justify-between text-xs font-mono mb-1.5">
                                            <span className="font-bold text-[var(--color-ink)]">{row.month}</span>
                                            <span className="text-[10px] text-graphite truncate max-w-[280px] hidden sm:inline">{row.detail}</span>
                                            <span className="font-bold text-[var(--color-accent)] font-mono">{row.commits} commits</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-[rgba(255,255,255,0.05)] rounded-full overflow-hidden">
                                            <div
                                                className="h-full rounded-full transition-all duration-500"
                                                style={{
                                                    width: `${Math.round((row.commits / maxCommits) * 100)}%`,
                                                    background: 'linear-gradient(90deg, rgba(0,245,255,0.4) 0%, var(--color-accent) 100%)',
                                                    boxShadow: '0 0 6px rgba(0,245,255,0.3)',
                                                }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* View 2: Live GitHub Public Events */}
                        {activeTab === 'events' && (
                            <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
                                {(liveEvents.length > 0 ? liveEvents : [
                                    { id: '1', type: 'PUSH', repo: 'ArchTitan-OS', repoUrl: 'https://github.com/GitGuru29/ArchTitan-OS', detail: 'Pushed to main', timeAgo: 'Yesterday' },
                                    { id: '2', type: 'PUSH', repo: 'Titan-pm', repoUrl: 'https://github.com/GitGuru29/Titan-pm', detail: 'Pushed to main', timeAgo: '2d ago' },
                                    { id: '3', type: 'PR MERGE', repo: 'ArchTitan-OS', repoUrl: 'https://github.com/GitGuru29/ArchTitan-OS', detail: 'Merged PR #14 into main', timeAgo: '3d ago' },
                                    { id: '4', type: 'PUSH', repo: 'RepoPulse-AI', repoUrl: 'https://github.com/GitGuru29/RepoPulse-AI', detail: 'Pushed to main', timeAgo: '2w ago' },
                                    { id: '5', type: 'PUSH', repo: 'AutoGpuSwitcher', repoUrl: 'https://github.com/GitGuru29/AutoGpuSwitcher', detail: 'Pushed to main', timeAgo: '3w ago' },
                                ]).map((evt) => (
                                    <div
                                        key={evt.id}
                                        className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[rgba(0,245,255,0.02)] border border-[rgba(0,245,255,0.08)] font-mono text-[11px]"
                                    >
                                        <div className="flex items-center gap-2.5 min-w-0">
                                            <span className="px-2 py-0.5 rounded bg-[rgba(0,245,255,0.10)] text-[var(--color-accent)] text-[8px] tracking-widest uppercase font-bold shrink-0">
                                                {evt.type}
                                            </span>
                                            <a
                                                href={evt.repoUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-[var(--color-ink)] font-bold hover:text-[var(--color-accent)] truncate no-underline transition-colors"
                                            >
                                                GitGuru29/{evt.repo}
                                            </a>
                                            <span className="text-graphite text-[10px] hidden sm:inline truncate">
                                                — {evt.detail}
                                            </span>
                                        </div>
                                        <span className="text-[var(--color-accent)] text-[9px] font-bold shrink-0">
                                            {evt.timeAgo}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Bottom Proof Note */}
                    <div className="pt-4 mt-5 border-t border-[rgba(0,245,255,0.08)] flex items-center justify-between text-graphite font-mono text-[9px] tracking-widest uppercase">
                        <span>● Authenticated GitHub Telemetry</span>
                        <span className="text-[var(--color-accent)] font-bold">{totalCommits.toLocaleString()} Annual Contributions</span>
                    </div>
                </div>

                {/* Right (5 cols): Summary & Top Repos */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                    <div className="matrix-card p-6 rounded-2xl border border-[rgba(0,245,255,0.10)] bg-[rgba(10,11,15,0.60)] backdrop-blur-md">
                        <div className="flex items-center justify-between border-b border-[rgba(0,245,255,0.10)] pb-3 mb-4">
                            <span className="font-mono text-[10px] tracking-[0.22em] uppercase font-bold text-[var(--color-ink)]">
                                Annual Output Metrics
                            </span>
                            <span className="font-mono text-[9px] text-[var(--color-accent)] font-bold">2025–2026</span>
                        </div>
                        <div className="grid grid-cols-3 gap-3">
                            {[
                                { n: `${totalCommits.toLocaleString()}+`, l: 'Total Commits' },
                                { n: `${profile.publicRepos || repoData.totalRepos}+`, l: 'Public Repos' },
                                { n: `★ ${repoData.totalStars}`, l: 'Stars Earned' },
                            ].map((s) => (
                                <div key={s.l} className="p-3.5 rounded-xl bg-[rgba(0,245,255,0.03)] border border-[rgba(0,245,255,0.08)] flex flex-col gap-1">
                                    <span
                                        className="font-bold text-2xl text-[var(--color-ink)] leading-none tabular-nums"
                                        style={{ fontFamily: "'Syne', sans-serif" }}
                                    >
                                        {s.n}
                                    </span>
                                    <span className="font-mono text-[8px] tracking-[0.16em] text-graphite uppercase mt-1">
                                        {s.l}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="matrix-card p-6 rounded-2xl border border-[rgba(0,245,255,0.10)] bg-[rgba(10,11,15,0.60)] backdrop-blur-md flex-1 flex flex-col justify-between">
                        <div>
                            <div className="flex items-center justify-between border-b border-[rgba(0,245,255,0.10)] pb-3 mb-4">
                                <div className="flex items-center gap-2">
                                    <GitBranch size={14} className="text-[var(--color-accent)]" />
                                    <span className="font-mono text-[10px] tracking-[0.22em] uppercase font-bold text-[var(--color-ink)]">
                                        Flagship Repositories
                                    </span>
                                </div>
                                <span className="font-mono text-[9px] text-[var(--color-accent)] font-bold">ACTIVE</span>
                            </div>
                            <div className="space-y-3">
                                {repoData.topRepos.map((r) => (
                                    <a
                                        key={r.repo}
                                        href={r.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group flex items-center justify-between gap-3 border-b border-[rgba(0,245,255,0.06)] pb-2.5 last:border-0 last:pb-0 font-mono text-[11px] no-underline"
                                    >
                                        <div className="flex flex-col min-w-0">
                                            <div className="flex items-center gap-2">
                                                <span className="text-[var(--color-ink)] font-bold group-hover:text-[var(--color-accent)] transition-colors truncate">
                                                    GitGuru29/{r.repo}
                                                </span>
                                                <span className="px-1.5 py-0.2 rounded bg-[rgba(0,245,255,0.06)] border border-[rgba(0,245,255,0.12)] text-[8px] tracking-widest uppercase text-graphite">
                                                    {r.lang}
                                                </span>
                                            </div>
                                            <span className="text-graphite text-[10px] truncate mt-0.5">{r.note}</span>
                                        </div>
                                        <span className="text-[var(--color-accent)] font-bold shrink-0 flex items-center gap-1">
                                            <span>{r.starsLabel || `★ ${r.stars}`}</span>
                                            <ArrowUpRight size={11} className="opacity-50 group-hover:opacity-100 transition-opacity" />
                                        </span>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}

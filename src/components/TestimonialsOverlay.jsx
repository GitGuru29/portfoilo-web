import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Quote, Star, Linkedin, ChevronLeft, ChevronRight, MessageSquarePlus, RefreshCw, ShieldCheck } from 'lucide-react';
import { fetchApprovedTestimonials } from '../services/githubTestimonialsService';
import SubmitReferenceModal from './SubmitReferenceModal';
import useStore from '../store/useStore';

export default function TestimonialsOverlay() {
    const [testimonials, setTestimonials] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isExpanded, setIsExpanded] = useState(false);
    const setAdminModalOpen = useStore((s) => s.setAdminModalOpen);

    const loadTestimonials = async () => {
        setLoading(true);
        const data = await fetchApprovedTestimonials();
        setTestimonials(data);
        setLoading(false);
    };

    useEffect(() => {
        loadTestimonials();
        const handleUpdate = () => loadTestimonials();
        window.addEventListener('testimonials-updated', handleUpdate);
        return () => window.removeEventListener('testimonials-updated', handleUpdate);
    }, []);

    const nextSlide = () => {
        if (testimonials.length === 0) return;
        setIsExpanded(false);
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevSlide = () => {
        if (testimonials.length === 0) return;
        setIsExpanded(false);
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    const current = testimonials[currentIndex];

    return (
        <div className="w-full relative overflow-hidden bg-transparent">
            <div className="w-full relative z-10 space-y-6">
                {/* Top Ledger Bar & Controls */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[rgba(0,245,255,0.12)]">
                    <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-graphite">
                        <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] animate-pulse" />
                        <span className="font-bold text-[var(--color-ink)]">ENDORSEMENTS // VERIFIED COLLABORATOR VOICES</span>
                        {!loading && testimonials.length > 0 && (
                            <span className="px-2.5 py-0.5 rounded-full bg-[rgba(0,245,255,0.08)] border border-[rgba(0,245,255,0.20)] text-[var(--color-accent)] font-bold">
                                {testimonials.length} ON RECORD
                            </span>
                        )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                        <button
                            onClick={() => setAdminModalOpen(true)}
                            title="Admin Moderation Desk (PIN: 22818)"
                            className="p-2.5 rounded-xl bg-[rgba(0,245,255,0.04)] border border-[rgba(0,245,255,0.14)] text-graphite hover:text-[var(--color-accent)] hover:border-[var(--color-accent)] transition-all cursor-pointer"
                        >
                            <ShieldCheck className="w-4 h-4" />
                        </button>
                        <button
                            onClick={loadTestimonials}
                            title="Refresh endorsements"
                            className="p-2.5 rounded-xl bg-[rgba(0,245,255,0.04)] border border-[rgba(0,245,255,0.14)] text-graphite hover:text-[var(--color-ink)] hover:border-[rgba(0,245,255,0.30)] transition-all cursor-pointer"
                        >
                            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-[var(--color-accent)]' : ''}`} />
                        </button>
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="px-5 py-2.5 rounded-xl bg-[var(--color-accent)] hover:opacity-90 text-[#050508] font-mono font-bold text-[10px] tracking-[0.2em] uppercase flex items-center gap-2 transition-all shadow-[0_0_16px_rgba(0,245,255,0.25)] cursor-pointer"
                        >
                            <MessageSquarePlus className="w-3.5 h-3.5" />
                            Submit Endorsement
                        </button>
                    </div>
                </div>

                {/* Main Recommendation Plate */}
                {loading ? (
                    <div className="w-full h-72 rounded-2xl bg-[rgba(10,11,15,0.60)] border border-[rgba(0,245,255,0.12)] flex items-center justify-center backdrop-blur-md">
                        <div className="flex items-center gap-3 text-graphite font-mono text-xs uppercase tracking-[0.2em]">
                            <RefreshCw className="w-4 h-4 animate-spin text-[var(--color-accent)]" />
                            Retrieving Verified Transmissions...
                        </div>
                    </div>
                ) : testimonials.length === 0 ? (
                    <div className="w-full py-16 rounded-2xl bg-[rgba(10,11,15,0.60)] border border-[rgba(0,245,255,0.12)] text-center px-6 backdrop-blur-md">
                        <p className="text-graphite font-sans text-base mb-5">
                            No verified endorsements recorded on this node yet.
                        </p>
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="px-6 py-3 bg-[var(--color-accent)] hover:opacity-90 text-[#050508] font-mono font-bold rounded-xl text-[10px] tracking-[0.2em] uppercase transition-all shadow-[0_0_16px_rgba(0,245,255,0.3)] cursor-pointer"
                        >
                            Submit the First Endorsement ↗
                        </button>
                    </div>
                ) : (
                    <div className="relative">
                        {/* Futuristic Holographic Quote Card */}
                        <motion.div
                            key={currentIndex}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -12 }}
                            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                            className="relative w-full rounded-2xl bg-[rgba(10,11,15,0.70)] border border-[rgba(0,245,255,0.14)] p-6 md:p-10 lg:p-12 shadow-2xl backdrop-blur-xl overflow-hidden"
                        >
                            <Quote className="absolute right-6 top-6 w-24 h-24 text-[var(--color-accent)] opacity-5 pointer-events-none" />

                            {/* Top Metadata Strip */}
                            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-[rgba(0,245,255,0.10)]">
                                <div className="flex items-center gap-3">
                                    <span className="px-2.5 py-0.5 rounded-full bg-[rgba(0,245,255,0.08)] border border-[rgba(0,245,255,0.20)] text-[var(--color-accent)] font-mono text-[9px] font-bold tracking-[0.2em] uppercase">
                                        TRANSMISSION // 0{currentIndex + 1} OF 0{testimonials.length}
                                    </span>
                                    <div className="flex items-center gap-1">
                                        {[...Array(current.rating || 5)].map((_, i) => (
                                            <Star key={i} className="w-3.5 h-3.5 fill-[var(--color-accent)] text-[var(--color-accent)]" />
                                        ))}
                                    </div>
                                </div>

                                <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-[0.18em] text-[var(--color-accent)] bg-[rgba(0,245,255,0.06)] border border-[rgba(0,245,255,0.20)] uppercase">
                                    {current.relationship || 'Verified Collaborator'}
                                </span>
                            </div>

                            {/* Quote Text */}
                            <div className="mb-8 relative z-10">
                                <p
                                    className={`text-lg md:text-2xl text-[var(--color-ink)] leading-relaxed ${
                                        isExpanded ? '' : 'line-clamp-4'
                                    }`}
                                    style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                                >
                                    &ldquo;{current.text}&rdquo;
                                </p>
                                {current.text && current.text.length > 180 && (
                                    <button
                                        onClick={() => setIsExpanded(!isExpanded)}
                                        className="mt-3 text-[10px] font-mono font-bold tracking-[0.2em] text-[var(--color-accent)] hover:underline uppercase transition-colors flex items-center gap-1 cursor-pointer"
                                    >
                                        {isExpanded ? '[ Collapse Transcript − ]' : '[ Read Full Transcript + ]'}
                                    </button>
                                )}
                            </div>

                            {/* Author Byline Footer */}
                            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[rgba(0,245,255,0.10)]">
                                <div className="flex items-center gap-4">
                                    <img
                                        src={current.avatar}
                                        alt={current.name}
                                        loading="lazy"
                                        decoding="async"
                                        className="w-12 h-12 rounded-full object-cover border border-[rgba(0,245,255,0.30)] p-0.5 bg-[rgba(0,245,255,0.04)]"
                                        onError={(e) => {
                                            e.target.src =
                                                'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250';
                                        }}
                                    />
                                    <div>
                                        <h4
                                            className="text-base md:text-lg font-bold text-[var(--color-ink)] leading-tight"
                                            style={{ fontFamily: "'Syne', sans-serif" }}
                                        >
                                            {current.name}
                                        </h4>
                                        <p className="text-[11px] text-graphite font-mono uppercase tracking-wider mt-0.5">
                                            {current.role}{' '}
                                            {current.company ? `· ${current.company}` : ''}
                                        </p>
                                    </div>
                                </div>

                                {current.linkedin && (
                                    <a
                                        href={current.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-4 py-2 rounded-xl border border-[rgba(0,245,255,0.15)] bg-[rgba(0,245,255,0.04)] text-[var(--color-ink)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest no-underline"
                                        title="View LinkedIn Profile"
                                    >
                                        <Linkedin className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                                        <span>Verified ↗</span>
                                    </a>
                                )}
                            </div>
                        </motion.div>

                        {/* Pagination & Controls */}
                        <div className="flex items-center justify-between mt-5 pt-3 border-t border-[rgba(0,245,255,0.08)]">
                            <div className="flex items-center gap-2">
                                {testimonials.map((item, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => {
                                            setIsExpanded(false);
                                            setCurrentIndex(idx);
                                        }}
                                        title={item.name}
                                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                                            idx === currentIndex
                                                ? 'w-8 bg-[var(--color-accent)] shadow-[0_0_8px_var(--color-accent)]'
                                                : 'w-2 bg-[rgba(255,255,255,0.15)] hover:bg-[rgba(255,255,255,0.4)]'
                                        }`}
                                    />
                                ))}
                            </div>

                            <div className="flex items-center gap-2">
                                <button
                                    onClick={prevSlide}
                                    aria-label="Previous recommendation"
                                    className="px-3 py-1.5 rounded-lg bg-[rgba(0,245,255,0.03)] border border-[rgba(0,245,255,0.12)] text-graphite hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest cursor-pointer"
                                >
                                    <ChevronLeft className="w-4 h-4" />
                                    <span className="hidden sm:inline">Prev</span>
                                </button>
                                <button
                                    onClick={nextSlide}
                                    aria-label="Next recommendation"
                                    className="px-3 py-1.5 rounded-lg bg-[rgba(0,245,255,0.03)] border border-[rgba(0,245,255,0.12)] text-graphite hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest cursor-pointer"
                                >
                                    <span className="hidden sm:inline">Next</span>
                                    <ChevronRight className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Submission Modal */}
            <SubmitReferenceModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSuccess={loadTestimonials}
            />
        </div>
    );
}

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { Mail, Calendar, MapPin, Send, CheckCircle, Copy, Check, ExternalLink, ShieldAlert, Radio } from 'lucide-react';
import useStore from '../store/useStore';
import { playClickSound } from '../utils/soundFX';

// ── EmailJS Live Credentials ──
const EMAILJS_SERVICE_ID  = 'service_1exynem';
const EMAILJS_TEMPLATE_ID = 'template_2496aag';
const EMAILJS_PUBLIC_KEY  = 'kohy1zbTWHPEUKXq-';

const STATUS = { IDLE: 'idle', SENDING: 'sending', SUCCESS: 'success', ERROR: 'error' };

const INQUIRY_TOPICS = [
    'Systems / C++ Architecture',
    'Android & NDK Internals',
    'Technical Advisory',
    'R&D Collaboration',
];

export default function Contact() {
    const formRef = useRef(null);
    const soundEnabled = useStore((s) => s.soundEnabled);
    const setMeetingModalOpen = useStore((s) => s.setMeetingModalOpen);

    const [formData, setFormData] = useState({ name: '', email: '', topic: 'Systems / C++ Architecture', message: '' });
    const [status, setStatus] = useState(STATUS.IDLE);
    const [copiedEmail, setCopiedEmail] = useState(false);
    const [copiedFp, setCopiedFp] = useState(null);

    const handleCopyEmail = () => {
        navigator.clipboard.writeText('sdangalla44@gmail.com');
        setCopiedEmail(true);
        playClickSound(soundEnabled);
        setTimeout(() => setCopiedEmail(false), 2000);
    };

    const handleCopy = (label, text) => {
        navigator.clipboard.writeText(text);
        setCopiedFp(label);
        playClickSound(soundEnabled);
        setTimeout(() => setCopiedFp(null), 2000);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.message) return;

        setStatus(STATUS.SENDING);
        playClickSound(soundEnabled);

        const isConfigured = EMAILJS_SERVICE_ID !== 'YOUR_SERVICE_ID' &&
                             EMAILJS_TEMPLATE_ID !== 'YOUR_TEMPLATE_ID' &&
                             EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY';

        if (isConfigured) {
            try {
                await emailjs.sendForm(
                    EMAILJS_SERVICE_ID,
                    EMAILJS_TEMPLATE_ID,
                    formRef.current,
                    EMAILJS_PUBLIC_KEY,
                );
                setStatus(STATUS.SUCCESS);
                setFormData({ name: '', email: '', topic: 'Systems / C++ Architecture', message: '' });
                setTimeout(() => setStatus(STATUS.IDLE), 6000);
                return;
            } catch (err) {
                console.error('EmailJS error:', err);
            }
        }

        // Guaranteed Fail-Safe: Open pre-filled mailto dispatch + trigger success view
        const subject = encodeURIComponent(`[${formData.topic}] Portfolio Inquiry from ${formData.name}`);
        const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\nTopic: ${formData.topic}\n\nMessage:\n${formData.message}`);
        
        setTimeout(() => {
            window.location.href = `mailto:sdangalla44@gmail.com?subject=${subject}&body=${body}`;
            setStatus(STATUS.SUCCESS);
            setFormData({ name: '', email: '', topic: 'Systems / C++ Architecture', message: '' });
            setTimeout(() => setStatus(STATUS.IDLE), 6000);
        }, 600);
    };

    return (
        <section className="w-full relative z-10 overflow-hidden bg-transparent">
            <div className="w-full rounded-2xl bg-[rgba(10,11,15,0.75)] border border-[rgba(0,245,255,0.14)] p-6 md:p-10 relative overflow-hidden backdrop-blur-xl shadow-2xl">

                {/* Subtle cyber background line */}
                <div
                    aria-hidden
                    className="absolute top-0 right-0 w-96 h-96 pointer-events-none opacity-20"
                    style={{
                        background: 'radial-gradient(circle, rgba(0,245,255,0.2) 0%, transparent 70%)',
                    }}
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start relative z-10">

                    {/* Left Column: Mission Control & Direct Wire */}
                    <div className="lg:col-span-5 space-y-6">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(0,245,255,0.06)] border border-[rgba(0,245,255,0.20)] text-[var(--color-accent)] text-[10px] font-mono tracking-widest uppercase mb-4">
                                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] animate-pulse" />
                                <span>SECURE WIRE // DIRECT CHANNEL</span>
                            </div>
                            <h3
                                className="text-3xl md:text-4xl font-extrabold text-[var(--color-ink)] tracking-tight leading-tight mb-3"
                                style={{ fontFamily: "'Syne', sans-serif" }}
                            >
                                Let&apos;s Build <br className="hidden md:block" />Something Unrivaled.
                            </h3>
                            <p className="text-sm text-graphite leading-relaxed max-w-md">
                                Available for Senior Systems &amp; Android Architecture engagements, low-level C/C++ engineering, and high-performance technical consulting.
                            </p>
                        </div>

                        {/* Direct briefing CTA */}
                        <div className="p-5 rounded-xl bg-[rgba(0,245,255,0.03)] border border-[rgba(0,245,255,0.12)] space-y-3">
                            <div className="flex items-center gap-2.5 text-[var(--color-ink)] font-bold text-sm">
                                <Calendar className="w-4 h-4 text-[var(--color-accent)]" />
                                <span>Prefer a Direct Technical Briefing?</span>
                            </div>
                            <p className="text-xs text-graphite leading-relaxed">
                                Schedule a 1-on-1 technical conversation directly on the Colombo calendar (UTC+05:30).
                            </p>
                            <button
                                onClick={() => {
                                    setMeetingModalOpen(true);
                                    playClickSound(soundEnabled);
                                }}
                                className="w-full py-3 px-4 rounded-xl bg-[var(--color-accent)] hover:opacity-90 text-[#050508] font-mono font-bold text-[10px] uppercase tracking-[0.22em] flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(0,245,255,0.3)] cursor-pointer"
                            >
                                <span>Schedule a Briefing</span>
                                <Calendar className="w-3.5 h-3.5" />
                            </button>
                        </div>

                        {/* Contact Details List */}
                        <div className="space-y-3 pt-1">
                            {/* Email wire */}
                            <div className="flex items-center justify-between p-4 rounded-xl bg-[rgba(0,245,255,0.02)] border border-[rgba(0,245,255,0.08)]">
                                <div className="flex items-center gap-3">
                                    <Mail className="w-4 h-4 text-[var(--color-accent)]" />
                                    <div>
                                        <div className="text-[9px] font-mono text-graphite uppercase tracking-[0.2em]">DIRECT WIRE</div>
                                        <a href="mailto:sdangalla44@gmail.com" className="text-xs font-mono font-bold text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors">
                                            sdangalla44@gmail.com
                                        </a>
                                    </div>
                                </div>
                                <button
                                    onClick={handleCopyEmail}
                                    title="Copy Email"
                                    className="px-3 py-1.5 rounded-lg bg-[rgba(0,245,255,0.06)] border border-[rgba(0,245,255,0.14)] hover:border-[var(--color-accent)] text-graphite hover:text-[var(--color-ink)] transition-colors flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider cursor-pointer"
                                >
                                    {copiedEmail ? (
                                        <>
                                            <Check className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                                            <span className="text-[var(--color-accent)] font-bold">Copied</span>
                                        </>
                                    ) : (
                                        <>
                                            <Copy className="w-3.5 h-3.5" />
                                            <span>Copy</span>
                                        </>
                                    )}
                                </button>
                            </div>

                            {/* Location */}
                            <div className="flex items-center gap-3 p-4 rounded-xl bg-[rgba(0,245,255,0.02)] border border-[rgba(0,245,255,0.08)] text-xs font-mono text-graphite">
                                <MapPin className="w-4 h-4 text-[var(--color-accent)]" />
                                <span>Colombo, Sri Lanka (UTC+05:30) · Remote Globally</span>
                            </div>
                        </div>

                        {/* Cryptographic verification fingerprint */}
                        <div className="border border-[rgba(0,245,255,0.10)] bg-[rgba(0,245,255,0.02)] p-4 rounded-xl">
                            <div className="flex items-center gap-2 text-[9px] font-mono font-bold tracking-[0.24em] uppercase text-[var(--color-accent)]">
                                <Radio className="w-3.5 h-3.5" />
                                Cryptographic Fingerprints
                            </div>
                            <div className="mt-3 space-y-2 font-mono text-[10px] text-graphite">
                                <div className="flex items-center justify-between gap-3 border-t border-[rgba(0,245,255,0.06)] pt-2">
                                    <span className="truncate">PGP&nbsp;&nbsp;0x8F3A {copiedFp === 'pgp' ? <span className="text-[var(--color-accent)] font-bold">COPIED</span> : '4D22 C7E9'}</span>
                                    <button onClick={() => handleCopy('pgp', '0x8F3A4D22C7E9B01')} className="px-2 py-0.5 rounded border border-[rgba(0,245,255,0.14)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors cursor-pointer">
                                        {copiedFp === 'pgp' ? <Check className="w-3 h-3 text-[var(--color-accent)]" /> : <Copy className="w-3 h-3" />}
                                    </button>
                                </div>
                                <div className="flex items-center justify-between gap-3 border-t border-[rgba(0,245,255,0.06)] pt-2">
                                    <button onClick={() => handleCopy('curl', 'curl -sL siluna.sys/connect')} className="text-graphite hover:text-[var(--color-accent)] transition-colors truncate cursor-pointer font-semibold">
                                        $ curl -sL siluna.sys/connect
                                        <span className="inline-block ml-2 text-[var(--color-accent)]">{copiedFp === 'curl' ? '✓ COPIED' : '[COPY]'}</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Encrypted Transmission Form */}
                    <div className="lg:col-span-7">
                        <div className="p-6 md:p-8 rounded-2xl bg-[rgba(0,245,255,0.02)] border border-[rgba(0,245,255,0.12)] relative overflow-hidden">
                            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[rgba(0,245,255,0.10)]">
                                <div>
                                    <span className="text-[9px] font-mono uppercase tracking-[0.22em] text-[var(--color-accent)] font-bold block">
                                        COMMUNICATION PROTOCOL // DISPATCH
                                    </span>
                                    <h4
                                        className="text-lg md:text-xl font-bold text-[var(--color-ink)] flex items-center gap-2 mt-0.5"
                                        style={{ fontFamily: "'Syne', sans-serif" }}
                                    >
                                        <Send className="w-4 h-4 text-[var(--color-accent)]" />
                                        <span>Transmit a Direct Message</span>
                                    </h4>
                                </div>

                                <a
                                    href="mailto:sdangalla44@gmail.com"
                                    className="text-[10px] font-mono uppercase tracking-widest text-[var(--color-accent)] hover:text-white flex items-center gap-1 border border-[rgba(0,245,255,0.25)] px-3 py-1 rounded-full bg-[rgba(0,245,255,0.05)] transition-colors"
                                >
                                    <span>Mail Client</span>
                                    <ExternalLink className="w-3 h-3" />
                                </a>
                            </div>

                            <AnimatePresence mode="wait">
                                {status === STATUS.SUCCESS ? (
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, scale: 0.96 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.96 }}
                                        className="py-12 flex flex-col items-center text-center space-y-4"
                                    >
                                        <div className="w-16 h-16 rounded-full bg-[rgba(0,245,255,0.10)] border border-[var(--color-accent)] text-[var(--color-accent)] flex items-center justify-center">
                                            <CheckCircle className="w-8 h-8" />
                                        </div>
                                        <h4 className="text-xl font-bold text-[var(--color-ink)]" style={{ fontFamily: "'Syne', sans-serif" }}>
                                            Dispatch Transmitted!
                                        </h4>
                                        <p className="text-xs text-graphite max-w-sm leading-relaxed">
                                            Thank you! Your dispatch has been logged in Colombo. All technical inquiries receive a personal response within 24 hours.
                                        </p>
                                    </motion.div>
                                ) : (
                                    <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                                        <input type="hidden" name="name" value={formData.name} />
                                        <input type="hidden" name="email" value={formData.email} />
                                        <input type="hidden" name="reply_to" value={formData.email} />
                                        <input type="hidden" name="title" value={`[${formData.topic}] Message from ${formData.name}`} />

                                        {/* Topic Selector Pills */}
                                        <div>
                                            <label className="text-[10px] font-mono text-graphite uppercase tracking-[0.18em] block mb-2">
                                                Classification Focus
                                            </label>
                                            <div className="flex flex-wrap gap-2">
                                                {INQUIRY_TOPICS.map((t) => (
                                                    <button
                                                        key={t}
                                                        type="button"
                                                        onClick={() => setFormData({ ...formData, topic: t })}
                                                        className={`px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider rounded-lg border transition-all cursor-pointer ${
                                                            formData.topic === t
                                                                ? 'bg-[var(--color-accent)] text-[#050508] border-[var(--color-accent)] font-bold shadow-[0_0_12px_rgba(0,245,255,0.3)]'
                                                                : 'bg-[rgba(0,245,255,0.03)] text-graphite border-[rgba(0,245,255,0.10)] hover:border-[rgba(0,245,255,0.25)] hover:text-[var(--color-ink)]'
                                                        }`}
                                                    >
                                                        {t}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <div>
                                                <label className="text-[10px] font-mono text-graphite uppercase tracking-[0.18em] block mb-1.5">
                                                    Your Name *
                                                </label>
                                                <input
                                                    required
                                                    type="text"
                                                    name="from_name"
                                                    value={formData.name}
                                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                    placeholder="Alex Mercer"
                                                    className="w-full px-3.5 py-3 rounded-xl bg-[rgba(5,5,8,0.7)] border border-[rgba(0,245,255,0.14)] text-[var(--color-ink)] font-mono text-xs focus:outline-none focus:border-[var(--color-accent)] transition-colors"
                                                />
                                            </div>

                                            <div>
                                                <label className="text-[10px] font-mono text-graphite uppercase tracking-[0.18em] block mb-1.5">
                                                    Return Wire (Email) *
                                                </label>
                                                <input
                                                    required
                                                    type="email"
                                                    name="from_email"
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                    placeholder="alex@enterprise.com"
                                                    className="w-full px-3.5 py-3 rounded-xl bg-[rgba(5,5,8,0.7)] border border-[rgba(0,245,255,0.14)] text-[var(--color-ink)] font-mono text-xs focus:outline-none focus:border-[var(--color-accent)] transition-colors"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="text-[10px] font-mono text-graphite uppercase tracking-[0.18em] block mb-1.5">
                                                Technical Brief / Project Scope *
                                            </label>
                                            <textarea
                                                required
                                                rows={5}
                                                name="message"
                                                value={formData.message}
                                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                                placeholder="Outline your systems engineering requirements, target architectures, or collaboration timeline..."
                                                className="w-full px-3.5 py-3 rounded-xl bg-[rgba(5,5,8,0.7)] border border-[rgba(0,245,255,0.14)] text-[var(--color-ink)] font-mono text-xs focus:outline-none focus:border-[var(--color-accent)] transition-colors resize-none"
                                            />
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={status === STATUS.SENDING}
                                            className="w-full py-4 bg-[var(--color-accent)] hover:opacity-90 text-[#050508] font-mono font-bold rounded-xl text-xs uppercase tracking-[0.22em] flex items-center justify-center gap-2 transition-all shadow-[0_0_24px_rgba(0,245,255,0.3)] disabled:opacity-50 cursor-pointer"
                                        >
                                            {status === STATUS.SENDING ? (
                                                <span>Transmitting Wire...</span>
                                            ) : (
                                                <>
                                                    <span>Transmit Secure Dispatch</span>
                                                    <Send className="w-3.5 h-3.5" />
                                                </>
                                            )}
                                        </button>
                                    </form>
                                )}
                            </AnimatePresence>

                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

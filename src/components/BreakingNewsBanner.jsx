import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Radio, X } from 'lucide-react';
import useStore from '../store/useStore';
import {
    MAINTENANCE_CONFIG,
    MAINTENANCE_EVENT_NAME,
    getMaintenanceStatus,
} from '../data/maintenanceConfig';

export default function BreakingNewsBanner() {
    const [isActive, setIsActive] = useState(() => getMaintenanceStatus());
    const [isDismissed, setIsDismissed] = useState(() => {
        if (typeof window === 'undefined') return false;
        try {
            return sessionStorage.getItem('siluna_maintenance_banner_dismissed') === 'true';
        } catch {
            return false;
        }
    });

    useEffect(() => {
        const handleStatusChange = (e) => {
            if (e.detail && typeof e.detail.active === 'boolean') {
                setIsActive(e.detail.active);
                // When manually turned back on, reset dismissed status
                if (e.detail.active) {
                    setIsDismissed(false);
                    try {
                        sessionStorage.removeItem('siluna_maintenance_banner_dismissed');
                    } catch {}
                }
            } else {
                setIsActive(getMaintenanceStatus());
            }
        };

        window.addEventListener(MAINTENANCE_EVENT_NAME, handleStatusChange);
        window.addEventListener('storage', handleStatusChange);

        return () => {
            window.removeEventListener(MAINTENANCE_EVENT_NAME, handleStatusChange);
            window.removeEventListener('storage', handleStatusChange);
        };
    }, []);

    const handleDismiss = () => {
        setIsDismissed(true);
        try {
            sessionStorage.setItem('siluna_maintenance_banner_dismissed', 'true');
        } catch {}
    };

    if (!isActive || isDismissed) {
        return null;
    }

    return (
        <AnimatePresence>
            <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="w-full overflow-visible relative z-[60] select-none border-b border-[rgba(226,197,139,0.35)]"
                style={{
                    background: 'linear-gradient(90deg, rgba(18,16,12,0.98) 0%, rgba(32,24,10,0.96) 50%, rgba(18,16,12,0.98) 100%)',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.45)',
                }}
            >
                <div className="max-w-[86rem] mx-auto px-3 sm:px-6 py-2.5 flex flex-col gap-2 text-xs">
                    <div className="flex items-start sm:items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-2.5 shrink-0">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#e2c58b] opacity-60" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#e2c58b]" />
                            </span>
                            <span
                                className="px-2 py-0.5 rounded font-mono text-[9px] sm:text-[10px] tracking-[0.2em] uppercase font-semibold flex items-center gap-1.5"
                                style={{
                                    background: 'rgba(226,197,139,0.08)',
                                    border: '1px solid rgba(226,197,139,0.35)',
                                    color: '#e2c58b',
                                }}
                            >
                                <Radio className="w-3 h-3 opacity-90" />
                                {MAINTENANCE_CONFIG.badge}
                            </span>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                            <span
                                className="hidden lg:inline-flex items-center gap-1 px-2 py-0.5 rounded font-mono text-[9px] tracking-wider uppercase"
                                style={{
                                    border: '1px solid rgba(232,206,150,0.2)',
                                    color: 'rgba(247,245,241,0.55)',
                                }}
                            >
                                <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#e2c58b' }} />
                                {MAINTENANCE_CONFIG.statusNote}
                            </span>

                            <button
                                onClick={() => useStore.getState().setAdminModalOpen?.(true) || window.dispatchEvent(new CustomEvent('siluna:open-maintenance-admin'))}
                                title="Open admin maintenance control"
                                className="hidden sm:inline-flex px-2 py-0.5 rounded font-mono text-[9px] uppercase tracking-wider transition-colors cursor-pointer"
                                style={{
                                    background: 'rgba(0,0,0,0.35)',
                                    border: '1px solid rgba(226,197,139,0.25)',
                                    color: 'rgba(247,245,241,0.85)',
                                }}
                            >
                                Manage
                            </button>

                            {MAINTENANCE_CONFIG.allowDismiss && (
                                <button
                                    onClick={handleDismiss}
                                    title="Dismiss for this session"
                                    aria-label="Dismiss banner"
                                    className="p-1 rounded transition-colors cursor-pointer"
                                    style={{ color: 'rgba(247,245,241,0.6)' }}
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="min-w-0 w-full flex flex-col gap-1">
                        <span
                            className="font-semibold tracking-[0.12em] uppercase text-[10px] sm:text-[11px]"
                            style={{ color: '#f7f5f1' }}
                        >
                            {MAINTENANCE_CONFIG.headline}
                        </span>
                        <p
                            className="text-[11px] sm:text-xs font-medium m-0 leading-relaxed whitespace-normal break-words"
                            style={{ color: 'rgba(247,245,241,0.72)', fontFamily: 'var(--ml-font-ui, system-ui, sans-serif)' }}
                        >
                            {MAINTENANCE_CONFIG.message}
                        </p>
                    </div>
                </div>
            </motion.div>
        </AnimatePresence>
    );
}


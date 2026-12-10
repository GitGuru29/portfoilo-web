import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MAINTENANCE_CONFIG, MAINTENANCE_EVENT_NAME } from '../data/maintenanceConfig';
import {
    fetchGlobalMaintenanceState,
    getStoredAdminToken,
    getTokenSourceLabel,
    hasWriteCredentials,
    saveStoredAdminToken,
    setGlobalMaintenanceState,
} from '../services/githubMaintenanceService';

const ADMIN_PIN = '22818';

export default function MaintenanceControlModal({ isOpen, onClose }) {
    const [pin, setPin] = useState('');
    const [unlocked, setUnlocked] = useState(false);
    const [pinError, setPinError] = useState('');

    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [statusMsg, setStatusMsg] = useState('');
    const [errorMsg, setErrorMsg] = useState('');

    const [remoteState, setRemoteState] = useState({
        active: false,
        headline: MAINTENANCE_CONFIG.headline,
        message: MAINTENANCE_CONFIG.message,
        issueNumber: null,
        issueUrl: 'https://github.com/GitGuru29/portfoilo-web/issues',
        updatedAt: '',
        source: 'loading',
    });

    const [headlineInput, setHeadlineInput] = useState(MAINTENANCE_CONFIG.headline);
    const [messageInput, setMessageInput] = useState(MAINTENANCE_CONFIG.message);
    const [tokenInput, setTokenInput] = useState(() => getStoredAdminToken());

    const syncRemote = async () => {
        setLoading(true);
        setErrorMsg('');
        const state = await fetchGlobalMaintenanceState();
        setRemoteState(state);
        setHeadlineInput(state.headline || MAINTENANCE_CONFIG.headline);
        setMessageInput(state.message || MAINTENANCE_CONFIG.message);
        setLoading(false);
    };

    useEffect(() => {
        if (isOpen && unlocked) {
            syncRemote();
        }
    }, [isOpen, unlocked]);

    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'Escape' && isOpen) onClose();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [isOpen, onClose]);

    useEffect(() => {
        const onRemoteUpdate = (e) => {
            if (e.detail) setRemoteState((prev) => ({ ...prev, ...e.detail }));
        };
        window.addEventListener(MAINTENANCE_EVENT_NAME, onRemoteUpdate);
        return () => window.removeEventListener(MAINTENANCE_EVENT_NAME, onRemoteUpdate);
    }, []);

    const handlePinSubmit = (e) => {
        e.preventDefault();
        if (pin.trim() === ADMIN_PIN) {
            setUnlocked(true);
            setPinError('');
        } else {
            setPinError('Invalid PIN. Access denied.');
        }
    };

    const handleSaveToken = () => {
        saveStoredAdminToken(tokenInput);
        setStatusMsg(tokenInput.trim() ? 'Token saved on this browser for publishing.' : 'Saved browser token cleared.');
        setErrorMsg('');
    };

    const handlePublishToggle = async (targetActive) => {
        setSaving(true);
        setErrorMsg('');
        setStatusMsg('');
        try {
            if (tokenInput.trim()) {
                saveStoredAdminToken(tokenInput);
            }
            const next = await setGlobalMaintenanceState({
                active: targetActive,
                headline: headlineInput.trim() || MAINTENANCE_CONFIG.headline,
                message: messageInput.trim() || MAINTENANCE_CONFIG.message,
                tokenOverride: tokenInput,
            });
            setRemoteState(next);
            setStatusMsg(
                targetActive
                    ? `LIVE WORLDWIDE — Issue #${next.issueNumber} opened. All devices & visitors will now see the banner.`
                    : `DISABLED WORLDWIDE — Issue #${next.issueNumber} closed. Banner removed for all visitors.`,
            );
        } catch (err) {
            setErrorMsg(err.message || 'Failed to sync global state.');
        } finally {
            setSaving(false);
        }
    };

    if (typeof document === 'undefined') return null;

    const tokenReady = hasWriteCredentials(tokenInput);
    const tokenLabel = getTokenSourceLabel(tokenInput);

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="ml-admin-backdrop"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                >
                    <motion.div
                        className="ml-admin-modal"
                        initial={{ opacity: 0, y: 18, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 12, scale: 0.98 }}
                        transition={{ duration: 0.25 }}
                        onClick={(e) => e.stopPropagation()}
                        role="dialog"
                        aria-modal="true"
                        aria-label="Global Maintenance Control"
                    >
                        <div className="ml-admin-head">
                            <div>
                                <span className="ml-mono ml-admin-kicker">SILUNA.SYS // GLOBAL CONTROL</span>
                                <h3>Maintenance Broadcast</h3>
                            </div>
                            <button
                                type="button"
                                className="ml-admin-close ml-mono"
                                onClick={onClose}
                                aria-label="Close control panel"
                            >
                                CLOSE ×
                            </button>
                        </div>

                        {!unlocked ? (
                            <form className="ml-admin-auth" onSubmit={handlePinSubmit}>
                                <p className="ml-admin-note">
                                    Enter owner PIN to toggle the worldwide maintenance banner across all devices.
                                </p>
                                <div className="ml-admin-pin-row">
                                    <input
                                        type="password"
                                        inputMode="numeric"
                                        value={pin}
                                        onChange={(e) => {
                                            setPin(e.target.value);
                                            setPinError('');
                                        }}
                                        placeholder="Enter PIN (22818)"
                                        autoFocus
                                    />
                                    <button type="submit" className="ml-btn">
                                        UNLOCK →
                                    </button>
                                </div>
                                {pinError && <p className="ml-admin-err ml-mono">{pinError}</p>}
                            </form>
                        ) : (
                            <div className="ml-admin-body">
                                {/* Live worldwide status card */}
                                <div className="ml-admin-status">
                                    <div className="ml-admin-status__left">
                                        <span className={`ml-admin-dot ${remoteState.active ? 'is-on' : 'is-off'}`} />
                                        <div>
                                            <strong className="ml-mono">
                                                {loading
                                                    ? 'CHECKING GITHUB...'
                                                    : remoteState.active
                                                        ? 'STATUS: LIVE WORLDWIDE (ON)'
                                                        : 'STATUS: STANDBY (OFF)'}
                                            </strong>
                                            <small className="ml-mono">
                                                {remoteState.issueNumber
                                                    ? `Synced via GitHub Issue #${remoteState.issueNumber}`
                                                    : 'No remote controller issue yet (will auto-create on toggle)'}
                                            </small>
                                        </div>
                                    </div>
                                    <div className="ml-admin-status__actions">
                                        <button
                                            type="button"
                                            className="ml-admin-mini ml-mono"
                                            onClick={syncRemote}
                                            disabled={loading}
                                        >
                                            {loading ? 'SYNCING' : 'REFRESH'}
                                        </button>
                                        <a
                                            href={remoteState.issueUrl}
                                            target="_blank"
                                            rel="noreferrer noopener"
                                            className="ml-admin-mini ml-mono"
                                        >
                                            GITHUB ↗
                                        </a>
                                    </div>
                                </div>

                                {/* Headline + message editor */}
                                <div className="ml-admin-fields">
                                    <label>
                                        <span className="ml-mono">BANNER HEADLINE</span>
                                        <input
                                            type="text"
                                            value={headlineInput}
                                            onChange={(e) => setHeadlineInput(e.target.value)}
                                        />
                                    </label>
                                    <label>
                                        <span className="ml-mono">BANNER MESSAGE</span>
                                        <textarea
                                            rows={2}
                                            value={messageInput}
                                            onChange={(e) => setMessageInput(e.target.value)}
                                        />
                                    </label>
                                </div>

                                {/* GitHub write token setup (works on any device if VITE_GITHUB_TOKEN isn't in env) */}
                                <div className="ml-admin-token">
                                    <div className="ml-admin-token__head ml-mono">
                                        <span>WRITE AUTH: {tokenLabel}</span>
                                        <span className={tokenReady ? 'is-ready' : 'is-missing'}>
                                            {tokenReady ? '● READY' : '○ TOKEN NEEDED'}
                                        </span>
                                    </div>
                                    <div className="ml-admin-token__row">
                                        <input
                                            type="password"
                                            value={tokenInput}
                                            onChange={(e) => setTokenInput(e.target.value)}
                                            placeholder="Optional: Paste GitHub PAT (Issues R/W) for this device"
                                        />
                                        <button
                                            type="button"
                                            className="ml-admin-mini ml-mono"
                                            onClick={handleSaveToken}
                                        >
                                            SAVE PAT
                                        </button>
                                    </div>
                                </div>

                                {statusMsg && <p className="ml-admin-ok ml-mono">{statusMsg}</p>}
                                {errorMsg && <p className="ml-admin-err ml-mono">{errorMsg}</p>}

                                <div className="ml-admin-footer">
                                    <button
                                        type="button"
                                        disabled={saving}
                                        onClick={() => handlePublishToggle(true)}
                                        className={`ml-btn ${remoteState.active ? 'is-current' : ''}`}
                                    >
                                        {saving && !remoteState.active ? 'PUBLISHING...' : 'TURN ON WORLDWIDE'}
                                    </button>
                                    <button
                                        type="button"
                                        disabled={saving}
                                        onClick={() => handlePublishToggle(false)}
                                        className="ml-btn ml-btn--ghost"
                                    >
                                        {saving && remoteState.active ? 'PUBLISHING...' : 'TURN OFF WORLDWIDE'}
                                    </button>
                                </div>
                            </div>
                        )}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body,
    );
}

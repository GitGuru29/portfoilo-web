import {
    MAINTENANCE_CONFIG,
    MAINTENANCE_EVENT_NAME,
} from '../data/maintenanceConfig';

const REPO_OWNER = 'GitGuru29';
const REPO_NAME = 'portfoilo-web';
const MAINTENANCE_LABEL = 'site-maintenance';
const ADMIN_TOKEN_STORAGE_KEY = 'siluna_admin_gh_pat';
const BACKUP_STATE_STORAGE_KEY = 'siluna_global_maintenance_cache';

const ENV_GITHUB_TOKEN = import.meta.env?.VITE_GITHUB_TOKEN || '';

export function getStoredAdminToken() {
    if (typeof window === 'undefined') return '';
    try {
        return localStorage.getItem(ADMIN_TOKEN_STORAGE_KEY) || '';
    } catch {
        return '';
    }
}

export function saveStoredAdminToken(token) {
    if (typeof window === 'undefined') return;
    try {
        const cleaned = (token || '').trim();
        if (cleaned) {
            localStorage.setItem(ADMIN_TOKEN_STORAGE_KEY, cleaned);
        } else {
            localStorage.removeItem(ADMIN_TOKEN_STORAGE_KEY);
        }
    } catch (err) {
        console.warn('Could not persist admin token locally:', err);
    }
}

export function getActiveGitHubToken(tokenOverride = '') {
    return (tokenOverride || '').trim() || getStoredAdminToken() || ENV_GITHUB_TOKEN;
}

export function hasWriteCredentials(tokenOverride = '') {
    return Boolean(getActiveGitHubToken(tokenOverride));
}

export function getTokenSourceLabel(tokenOverride = '') {
    if ((tokenOverride || '').trim()) return 'Custom Session Token';
    if (getStoredAdminToken()) return 'Saved Admin Browser Token';
    if (ENV_GITHUB_TOKEN) return 'Vercel Env (VITE_GITHUB_TOKEN)';
    return 'None Configured';
}

function buildHeaders(token = '') {
    const headers = {
        Accept: 'application/vnd.github.v3+json',
        'Content-Type': 'application/json',
    };
    const resolved = getActiveGitHubToken(token);
    if (resolved) {
        headers.Authorization = `Bearer ${resolved}`;
    }
    return headers;
}

function parseIssuePayload(issue) {
    let custom = {};
    try {
        const match = issue.body?.match(/```json\s*([\s\S]*?)\s*```/);
        if (match && match[1]) {
            custom = JSON.parse(match[1]);
        }
    } catch {
        // Ignore malformed JSON blocks; rely on issue.state + defaults
    }

    const active = issue.state === 'open';
    return {
        active,
        headline: custom.headline || MAINTENANCE_CONFIG.headline,
        message: custom.message || MAINTENANCE_CONFIG.message,
        badge: custom.badge || MAINTENANCE_CONFIG.badge,
        targetIso: custom.targetIso || MAINTENANCE_CONFIG.targetIso,
        issueNumber: issue.number,
        issueUrl: issue.html_url,
        updatedAt: custom.updatedAt || issue.updated_at || String(issue.state),
        source: 'github',
    };
}

function formatIssueBody({ active, headline, message, badge, targetIso }) {
    const payload = {
        active,
        badge: badge || MAINTENANCE_CONFIG.badge,
        headline: headline || MAINTENANCE_CONFIG.headline,
        message: message || MAINTENANCE_CONFIG.message,
        targetIso: targetIso || MAINTENANCE_CONFIG.targetIso,
        updatedAt: new Date().toISOString(),
    };
    return [
        '### SILUNA.SYS — Global Maintenance Broadcast Controller',
        '',
        '- **Issue `OPEN`** = Maintenance warning banner is **LIVE worldwide** for all visitors.',
        '- **Issue `CLOSED`** = Maintenance warning banner is **OFF worldwide**.',
        '',
        '```json',
        JSON.stringify(payload, null, 2),
        '```',
    ].join('\n');
}

// Each project is a separate document. Reuse a recent check across visits in this tab.
export const MAINTENANCE_POLL_MS = 90_000;

function defaultState() {
    return {
        active: Boolean(MAINTENANCE_CONFIG.enabled),
        headline: MAINTENANCE_CONFIG.headline,
        message: MAINTENANCE_CONFIG.message,
        badge: MAINTENANCE_CONFIG.badge,
        targetIso: MAINTENANCE_CONFIG.targetIso,
        issueNumber: null,
        issueUrl: `https://github.com/${REPO_OWNER}/${REPO_NAME}/issues`,
        updatedAt: 'default',
        source: 'default',
    };
}

export function maintenanceSnapshot() {
    try {
        const cached = JSON.parse(sessionStorage.getItem(BACKUP_STATE_STORAGE_KEY));
        if (typeof cached?.active === 'boolean') {
            return cached.updatedAt === 'default'
                ? { ...defaultState(), nextCheckAt: cached.nextCheckAt }
                : { ...cached, source: 'cache' };
        }
    } catch {}
    return defaultState();
}

function rememberState(state, nextCheckAt) {
    try {
        sessionStorage.setItem(BACKUP_STATE_STORAGE_KEY, JSON.stringify({ ...state, nextCheckAt }));
    } catch {}
    return state;
}

// A manual refresh in the maintenance panel always requests the latest state.
export async function fetchGlobalMaintenanceState({ allowCached = false } = {}) {
    const now = Date.now();
    const cached = maintenanceSnapshot();
    if (allowCached && cached.nextCheckAt > now) return cached;

    const url = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/issues?labels=${encodeURIComponent(MAINTENANCE_LABEL)}&state=all&per_page=1&sort=updated&direction=desc&_t=${now}`;
    let nextCheckAt = now + MAINTENANCE_POLL_MS;
    try {
        const token = getActiveGitHubToken();
        const res = await fetch(url, {
            headers: { Accept: 'application/vnd.github.v3+json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
            cache: 'no-store',
        });
        if (res.ok) {
            const issues = await res.json();
            const state = issues[0] ? parseIssuePayload(issues[0]) : defaultState();
            return rememberState(state, nextCheckAt);
        }
        if (res.status === 403 || res.status === 429) {
            const wait = Number(res.headers.get('retry-after')) * 1000;
            const reset = res.headers.get('x-ratelimit-remaining') === '0'
                ? Number(res.headers.get('x-ratelimit-reset')) * 1000 : 0;
            nextCheckAt = Math.max(nextCheckAt, now + (wait || 0), reset || 0);
        }
    } catch (err) {
        console.warn('Global maintenance state fetch failed:', err);
    }
    const fallback = cached.source === 'cache' ? cached : { ...cached, source: 'fallback' };
    return rememberState(fallback, nextCheckAt);
}

/**
 * Publishes a worldwide ON/OFF update to GitHub Issues so all devices & visitors see it.
 */
export async function setGlobalMaintenanceState({ active, headline, message, tokenOverride = '' }) {
    const token = getActiveGitHubToken(tokenOverride);
    if (!token) {
        throw new Error(
            'Missing GitHub write token. Paste a Fine-Grained PAT (Issues: Read & Write) or configure VITE_GITHUB_TOKEN in Vercel.',
        );
    }

    const headers = buildHeaders(token);
    const body = formatIssueBody({ active, headline, message });

    // Check if controller issue already exists
    const lookupRes = await fetch(
        `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/issues?labels=${encodeURIComponent(MAINTENANCE_LABEL)}&state=all&per_page=1&sort=updated&direction=desc&_t=${Date.now()}`,
        { headers, cache: 'no-store' },
    );

    if (!lookupRes.ok) {
        const errData = await lookupRes.json().catch(() => ({}));
        throw new Error(errData.message || `GitHub lookup failed (${lookupRes.status})`);
    }

    const existing = await lookupRes.json();
    let updatedIssue;

    if (Array.isArray(existing) && existing.length > 0) {
        const issueNumber = existing[0].number;
        const patchRes = await fetch(
            `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/issues/${issueNumber}`,
            {
                method: 'PATCH',
                headers,
                body: JSON.stringify({
                    title: '[SYSTEM] Site Maintenance Broadcast',
                    state: active ? 'open' : 'closed',
                    labels: [MAINTENANCE_LABEL],
                    body,
                }),
            },
        );
        if (!patchRes.ok) {
            const errData = await patchRes.json().catch(() => ({}));
            throw new Error(errData.message || `Failed to update Issue #${issueNumber} (${patchRes.status})`);
        }
        updatedIssue = await patchRes.json();
    } else {
        // Create the controller issue cleanly for the first time
        const createRes = await fetch(
            `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/issues`,
            {
                method: 'POST',
                headers,
                body: JSON.stringify({
                    title: '[SYSTEM] Site Maintenance Broadcast',
                    labels: [MAINTENANCE_LABEL],
                    body,
                }),
            },
        );
        if (!createRes.ok) {
            const errData = await createRes.json().catch(() => ({}));
            throw new Error(errData.message || `Failed to create maintenance issue (${createRes.status})`);
        }
        updatedIssue = await createRes.json();

        // GitHub POST /issues always opens; close it immediately if user requested OFF
        if (!active) {
            const closeRes = await fetch(
                `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/issues/${updatedIssue.number}`,
                {
                    method: 'PATCH',
                    headers,
                    body: JSON.stringify({ state: 'closed' }),
                },
            );
            if (closeRes.ok) {
                updatedIssue = await closeRes.json();
            }
        }
    }

    const nextState = parseIssuePayload(updatedIssue);
    rememberState(nextState, Date.now() + MAINTENANCE_POLL_MS);

    window.dispatchEvent(new CustomEvent(MAINTENANCE_EVENT_NAME, { detail: nextState }));
    return nextState;
}

// Run npm run share after changing project titles, summaries or branding.
// Pre-rendering these images keeps normal builds independent of Chrome and FFmpeg.
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';
import {
    Activity, BrainCircuit, Cpu, FileCode2, Gamepad2, GitPullRequest, Hand, ListChecks,
    Monitor, Radio, ScanLine, ShoppingBag, Terminal, Touchpad, TrendingUp,
} from 'lucide-react';
import { projects } from '../src/data/portfolio.js';

const chrome = process.env.CHROME_BIN || (process.platform === 'darwin'
    ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : 'google-chrome');
const marks = {
    archtitan: Monitor, aerolang: FileCode2, aerodrop: Radio, coreai: BrainCircuit,
    titanshare: Touchpad, registration: ListChecks, repopulse: GitPullRequest, belidi: ShoppingBag,
    aegislayer: Activity, 'market-regime-intelligence': TrendingUp, autogpuswitcher: Cpu,
    neonmonitor: Terminal, gamemodex: Gamepad2, lankasmartmart: ScanLine, 'gesture-interaction-system': Hand,
};
const home = {
    id: 'home', title: 'Full-stack engineer',
    subtitle: 'Web and mobile apps, backend APIs, local AI and Linux systems.',
};
const fileURL = path => pathToFileURL(resolve(path)).href;
const font = weight => fileURL('node_modules/@fontsource/inter/files/inter-latin-' + weight + '-normal.woff2');
const escapeHTML = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;');

function card(project, Stack) {
    const category = project.category || project.areas?.join(' / ');
    const art = renderToStaticMarkup(createElement(Stack, {mark: marks[project.id]}));
    return `<!doctype html><meta charset="utf-8"><style>
        @font-face { font-family: Inter; font-weight:400; src:url("${font(400)}"); }
        @font-face { font-family: Inter; font-weight:600; src:url("${font(600)}"); }
        body { margin:0; color:#101116; background:#fcfcfd; font-family:Inter; }
        main { display:flex; flex-direction:column; justify-content:center; width:595px; height:630px; margin-left:72px; }
        header { display:flex; align-items:center; gap:18px; font-size:32px; font-weight:600; letter-spacing:-.05em; }
        header div { width:64px; height:64px; border-radius:50%; overflow:hidden; }
        img { width:100%; transform:scale(2); transform-origin:50% 6%; }
        article { margin-top:58px; }
        small { display:block; font-size:20px; color:#1949ef; font-weight:600; margin-bottom:14px; text-transform:uppercase; letter-spacing:.045em; }
        h1 { font-size:${category ? 90 : 111}px; margin:0 0 26px -.05em; line-height:1; letter-spacing:-.075em; text-wrap:balance; }
        span { color:#1949ef; }
        p { font-size:32px; letter-spacing:-.038em; line-height:1.35; color:#4e576a; margin:0; text-wrap:pretty; }
        .stack-art { position:absolute; width:480px; right:42px; top:46px; }
        .stack-art::before { content:""; position:absolute; inset:-15% -29%; z-index:-1;
            background:radial-gradient(#b2c1e2 1px,transparent 1.4px) center/20px 20px,
                radial-gradient(ellipse,#cfddff,transparent 66%);
            mask-image:radial-gradient(ellipse,#000 18%,transparent 70%); }
    </style>
    <main>
        <header><div><img src="${fileURL('public/work/avatar.webp')}"></div>Siluna Dangalla</header>
        <article>
            ${category ? '<small>' + escapeHTML(category) + '</small>' : ''}
            <h1>${escapeHTML(project.title)}<span>.</span></h1>
            <p>${escapeHTML(project.subtitle)}</p>
        </article>
    </main>${art}
    <script>
        const title = document.querySelector('h1');
        document.fonts.ready.then(() => {
            while (title.scrollWidth > 602 || document.querySelector('article').offsetHeight > 390) {
                const size = parseInt(getComputedStyle(title).fontSize);
                if (size < 56) break;
                title.style.fontSize = (size - 1) + 'px';
            }
        });
    </script>`;
}

const vite = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true, include: [] },
});
const dir = mkdtempSync(join(tmpdir(), 'siluna-share-'));
try {
    const { default: Stack } = await vite.ssrLoadModule('/src/components/EngineeringStack.jsx');
    const output = resolve('public/share');
    mkdirSync(output, {recursive:true});
    const html = join(dir, 'card.html');
    for (const project of [home, ...projects]) {
        if (process.argv.length > 2 && !process.argv.slice(2).includes(project.id)) continue;
        const png = join(dir, project.id + '.png');
        writeFileSync(html, card(project, Stack));
        execFileSync(chrome, ['--headless', '--disable-gpu', '--no-first-run', '--disable-background-networking',
            '--user-data-dir=' + join(dir, 'profile'), '--window-size=1200,630', '--force-device-scale-factor=1',
            '--hide-scrollbars', '--virtual-time-budget=1000', '--screenshot=' + png, fileURL(html)], {timeout:30000, stdio:'pipe'});
        const bytes = readFileSync(png);
        if (bytes.readUInt32BE(16) !== 1200 || bytes.readUInt32BE(20) !== 630) throw Error('Unexpected image size');
        const jpeg = execFileSync('ffmpeg', ['-loglevel', 'error', '-i', png, '-pix_fmt', 'yuvj444p',
            '-q:v', '2', '-f', 'mjpeg', 'pipe:1']);
        writeFileSync(join(output, project.id + '.jpg'), jpeg);
        console.log(project.id, Math.round(jpeg.length / 1024) + ' KB');
    }
} finally {
    await vite.close();
    rmSync(dir, {recursive:true, force:true});
}

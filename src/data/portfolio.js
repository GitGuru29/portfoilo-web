import { IDENTITY, PROJECTS } from '../motionlab/data';

export const disciplines = [
    {
        label: 'Frontend', title: 'Web interfaces',
        text: 'I design and build responsive interfaces in React and TypeScript. For AeroLang, I put the language reference, examples, and an interactive editor in one place so developers can try the syntax before installing a toolchain.',
        projects: ['aerolang', 'registration', 'repopulse'],
    },
    {
        label: 'Mobile', title: 'Mobile & desktop apps',
        text: 'I build native apps in Kotlin and Swift, and cross-platform apps with Flutter. With AeroDrop, I wrote both clients so an Android phone can discover a nearby Mac and send it files over Wi-Fi.',
        projects: ['aerodrop', 'belidi', 'lankasmartmart'],
    },
    {
        label: 'Backend', title: 'APIs, data & AI',
        text: 'I build services that connect apps to databases and local AI models. In CoreAI, a Python API streams partial responses to a Mac app so the reader can start seeing an answer while the model is still generating it.',
        projects: ['coreai', 'market-regime-intelligence', 'registration'],
    },
    {
        label: 'Systems', title: 'Operating systems & compilers',
        text: 'I work in C++ on the parts of a product that run beneath the interface. My projects include a resource manager for Linux, a compiler for Android apps, and a service that turns a phone into a remote keyboard.',
        projects: ['archtitan', 'aerolang', 'titanshare'],
    },
];

const featured = [
    {
        id: 'archtitan', title: 'ArchTitan OS', year: '2024–2026',
        category: 'Operating system', areas: ['Systems'],
        subtitle: 'A custom Linux desktop that can recover from a broken update.',
        stack: ['C++20', 'Arch Linux', 'Qt / QML', 'Wayland', 'Btrfs'],
        website: 'https://www.archtitan.tech/',
        repos: [['OS repository', 'ArchTitan-OS']],
        images: [['/work/quicksettings-dark.webp', 'ArchTitan desktop with the control center open'], ['/work/wallpaper-picker-dark.webp', 'ArchTitan wallpaper picker']],
        description: 'I wanted a development machine I could keep changing without losing a working setup. I designed and led development of ArchTitan, an Arch Linux distribution with its own desktop controls, background services, and update tools.',
        sections: [
            ['Keeping the desktop responsive', 'A large build competes with the apps I’m using. I wrote a C++ hardware manager that uses Linux control groups to manage CPU and memory, then connected desktop controls to system services through D-Bus.'],
            ['Recovering from a failed update', 'Before a package update, a hook takes a Btrfs snapshot. If the updated system fails to start, I can boot the previous state from the GRUB menu.'],
        ],
    },
    {
        id: 'aerolang', title: 'AeroLang', year: '2025–2026',
        category: 'Web platform & compiler', areas: ['Frontend', 'Systems', 'Mobile'],
        subtitle: 'An Android programming language with a browser playground.',
        stack: ['Next.js', 'TypeScript', 'React', 'C++', 'Android NDK'],
        website: 'https://aero-lang-web.vercel.app/',
        repos: [['Web app', 'AeroLang-web'], ['Compiler', 'AeroLang_Demo']],
        images: [['/work/aero-web.webp', 'AeroLang site with a code example and links to the documentation and playground']],
        description: 'Learning a language usually starts with installing tools. I built a website where developers can read an example, edit it, and see how the language behaves before setting up an Android build.',
        sections: [
            ['In the browser', 'I built the documentation, example gallery, and playground in Next.js and TypeScript. The editor saves work locally and lets readers export snippets. It simulates execution so a visitor can explore the syntax without a native toolchain.'],
            ['On a development machine', 'The compiler checks the source, builds a syntax tree, and emits C++ for the Android NDK. The native toolchain handles APK builds, keeping that heavier step out of the browser.'],
        ],
    },
    {
        id: 'aerodrop', title: 'AeroDrop', year: '2026',
        category: 'Mobile & desktop', areas: ['Mobile', 'Systems'],
        subtitle: 'Direct file transfers from Android to macOS over local Wi-Fi.',
        stack: ['Kotlin', 'Jetpack Compose', 'Swift', 'Bonjour', 'TLS 1.3'],
        repos: [['Android app', 'AeroDropAndroid'], ['Mac app', 'AeroDropMac']],
        images: [['/work/aerodrop.webp', 'AeroDrop macOS panel showing nearby devices and the file drop area']],
        description: 'Getting a file from my Android phone onto a Mac shouldn’t require an account or a cloud upload. I built an Android app and a macOS menu bar utility that communicate on the local network.',
        sections: [
            ['Finding the other device', 'The Android app advertises its presence on the network. The Mac uses Bonjour to discover it, so there’s no need to type an IP address. Both clients speak the same transfer protocol over TLS.'],
            ['What works today', 'The tested path is Android to Mac. The reverse direction still has a receiver issue on Android, documented in the project repository.'],
        ],
    },
    {
        id: 'coreai', title: 'CoreAI', year: '2026',
        category: 'Backend & AI', areas: ['Backend', 'Mobile'],
        subtitle: 'A local AI service with a native Mac client for chat and code review.',
        stack: ['Python', 'FastAPI', 'Ollama', 'SwiftUI', 'Server-sent events'],
        repos: [['Python API', 'CoreAI-Local'], ['Mac client', 'COREAI-MAC']],
        description: 'I wanted to run models on a Linux machine and use them from my Mac. I built a REST API around Ollama and a SwiftUI app that connects to it over the local network.',
        sections: [
            ['One service for several tasks', 'The API lists installed models and handles chat, text summaries, and code analysis. It validates the requested model before starting work and limits queued requests so clients can share one machine.'],
            ['Streaming to the Mac', 'The Mac client checks service health and receives responses as a stream of server-sent events. Once the models are installed, the setup works without internet access.'],
        ],
    },
];

const additions = [
    {
        id: 'registration', title: 'English Class Registration', year: '2026', areas: ['Frontend', 'Backend'],
        subtitle: 'A mobile registration form and a private teacher dashboard.',
        description: 'I built a form for parents to register a child for English classes. The public flow collects only a name and contact number. A separate dashboard uses Supabase authentication and administrator permissions to restrict access to registrations.',
        stack: ['React', 'TypeScript', 'Supabase', 'Vite'], repos: [['Source code', 'english-registraition']],
    },
    {
        id: 'repopulse', title: 'RepoPulse AI', year: '2026', areas: ['Backend', 'Frontend'],
        subtitle: 'Repository health reports delivered inside GitHub pull requests.',
        description: 'I built a GitHub Action that summarizes repository health for reviewers. It looks at dependencies, issue history, and the distribution of contributions, then posts a Markdown report in the pull request. The project also includes a CLI and a web dashboard.',
        stack: ['TypeScript', 'GitHub Actions', 'Node.js'], repos: [['Source code', 'RepoPulse-AI']],
    },
    {
        id: 'belidi', title: 'Belidi Fashion Store', year: '2026', areas: ['Mobile'],
        subtitle: 'A mobile storefront for browsing a clothing catalog.',
        description: 'I developed a shopping app in Flutter, connecting the product browsing screens to backend services through REST APIs and Firebase.',
        stack: ['Flutter', 'Dart', 'REST APIs', 'Firebase'], repos: [['Source code', 'fashion-store']],
    },
];

// Preserve the existing archive, using only project-specific source links.
const archiveDetails = {
    aegislayer: { areas: ['Mobile'], repo: 'AegisLayer' },
    bybridge: { areas: ['Mobile', 'Systems'], images: [5,3,4].map((n,i) =>
        [`/bybridge/android-${n}.png`, ['Bybridge dashboard', 'Remote touchpad', 'Remote keyboard'][i]]) },
    titanshare: { areas: ['Systems'], repo: 'TitanShare' },
    'market-regime-intelligence': { areas: ['Backend'] },
    autogpuswitcher: { areas: ['Systems'], repo: 'AutoGpuSwitcher' },
    neonmonitor: { areas: ['Systems'] },
    'titanshare-android': { areas: ['Mobile'], repo: 'TitanShare-Android' },
    gamemodex: { areas: ['Mobile'] },
    lankasmartmart: { areas: ['Mobile'], repo: 'LankaSmartMart' },
    'gesture-interaction-system': { areas: ['Mobile'] },
};
export const selectedWork = featured;
export const projects = [
    ...featured, ...additions,
    ...PROJECTS.filter(p => !featured.some(item => item.id === p.id)).map(p => {
        const { areas, repo, images } = archiveDetails[p.id] ?? { areas: [] };
        return { ...p, areas, images, repos: repo ? [['Source code', repo]] : [] };
    }),
];
export const sourceUrl = repo => IDENTITY.github + '/' + repo;

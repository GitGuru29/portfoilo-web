import { IDENTITY, PROJECTS } from '../motionlab/data.js';

export const disciplines = ['Frontend', 'Mobile', 'Backend', 'Systems'].map(label => ({ label }));

export const projectPath = project => '/projects/' + project.id + '/';

function screenshot(filename, alt, width, height, thumbnailWidth = 560) {
    const src = '/work/' + filename;
    const thumbnail = '/work/preview/' + filename;
    return { src, alt, width, height, srcSet: thumbnail + ' ' + thumbnailWidth + 'w, ' + src + ' ' + width + 'w' };
}

const featured = [
    {
        id: 'archtitan', title: 'ArchTitan OS', year: '2024–2026', status: 'Stable build',
        spotlight: 'I led development of this Arch Linux distribution. I wrote its C++ resource manager and used Btrfs snapshots so a failed update doesn’t cost you a working desktop.',
        category: 'Operating system', areas: ['Systems'],
        subtitle: 'A custom Linux desktop that can recover from a broken update.',
        stack: ['C++20', 'Arch Linux', 'Qt / QML', 'Wayland', 'Btrfs'],
        website: 'https://www.archtitan.tech/',
        repos: [['OS repository', 'ArchTitan-OS']],
        images: [
            screenshot('quicksettings-dark.webp', 'ArchTitan desktop with the control center open', 1920, 1080),
            screenshot('wallpaper-picker-dark.webp', 'ArchTitan wallpaper picker', 1920, 1080),
        ],
        description: 'I wanted a development machine I could keep changing without losing a working setup. I designed and led development of ArchTitan, an Arch Linux distribution with its own desktop controls, background services, and update tools.',
        sections: [
            ['Keeping the desktop responsive', 'A large build competes with the apps I’m using. I wrote a C++ hardware manager that uses Linux control groups to manage CPU and memory, then connected desktop controls to system services through D-Bus.'],
            ['Recovering from a failed update', 'Before a package update, a hook takes a Btrfs snapshot. If the updated system fails to start, I can boot the previous state from the GRUB menu.'],
        ],
    },
    {
        id: 'aerolang', title: 'AeroLang', year: '2025–2026', status: 'Experimental',
        category: 'Web platform & compiler', areas: ['Frontend', 'Systems', 'Mobile'],
        subtitle: 'An Android programming language with a browser playground.',
        stack: ['Next.js', 'TypeScript', 'React', 'C++', 'Android NDK'],
        website: 'https://aero-lang-web.vercel.app/',
        repos: [['Web app', 'AeroLang-web'], ['Compiler', 'AeroLang_Demo']],
        images: [screenshot('aero-web.webp', 'AeroLang site with a code example and links to the documentation and playground', 1440, 960)],
        description: 'Learning a language usually starts with installing tools. I built a website where developers can read an example, edit it, and see how the language behaves before setting up an Android build.',
        sections: [
            ['In the browser', 'I built the documentation, example gallery, and playground in Next.js and TypeScript. The editor saves work locally and lets readers export snippets. It simulates execution so a visitor can explore the syntax without a native toolchain.'],
            ['On a development machine', 'The compiler checks the source, builds a syntax tree, and emits C++ for the Android NDK. The native toolchain handles APK builds, keeping that heavier step out of the browser.'],
        ],
    },
    {
        id: 'aerodrop', title: 'AeroDrop', year: '2026', status: 'Android → Mac tested',
        category: 'Mobile & desktop', areas: ['Mobile', 'Systems'],
        subtitle: 'Direct file transfers from Android to macOS over local Wi-Fi.',
        stack: ['Kotlin', 'Jetpack Compose', 'Swift', 'Bonjour', 'TLS 1.3'],
        repos: [['Android app', 'AeroDropAndroid'], ['Mac app', 'AeroDropMac']],
        images: [screenshot('aerodrop.webp', 'AeroDrop macOS panel showing nearby devices and the file drop area', 900, 793, 360)],
        description: 'Getting a file from my Android phone onto a Mac shouldn’t require an account or a cloud upload. I built an Android app and a macOS menu bar utility that communicate on the local network.',
        sections: [
            ['Finding the other device', 'The Android app advertises its presence on the network. The Mac uses Bonjour to discover it, so there’s no need to type an IP address. Both clients speak the same transfer protocol over TLS.'],
            ['What works today', 'The tested path is Android to Mac. The reverse direction still has a receiver issue on Android, documented in the project repository.'],
        ],
    },
    {
        id: 'coreai', title: 'CoreAI', year: '2026', status: 'Source available',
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
        id: 'titanshare', title: 'TitanShare', year: '2025–2026', status: 'Shipped',
        category: 'Android & Linux', areas: ['Mobile', 'Systems'], demo: true,
        subtitle: 'An Android remote for Linux with a touchpad, keyboard, and local file sharing.',
        description: 'I built both sides of TitanShare so I can control my Linux desktop from my Android phone. The Kotlin app finds the computer on the local network. A C++ service handles input, volume controls, and file transfers.',
        repos: [['Android app', 'TitanShare-Android'], ['Linux service', 'TitanShare']],
        stack: ['Kotlin', 'Jetpack Compose', 'C++17', 'mDNS', 'TCP', 'Linux uinput'],
        sections: [
            ['Finding the right computer', 'The Linux service announces itself over mDNS. The phone discovers nearby desktops without asking for an IP address. A six-digit PIN on the computer confirms which device to pair with.'],
            ['Turning a swipe into a mouse movement', 'A single swipe produces a stream of tiny touch events. I accumulate the changes in position on Android before sending them to Linux. The service turns those changes into relative mouse movements through uinput, so lifting a finger never snaps the cursor back.'],
            ['Knowing when a file has arrived', 'The sender announces the file name and size, waits for the receiver to be ready, and sends the data in chunks. A final acknowledgment lets the app distinguish a completed transfer from one interrupted by a Wi-Fi dropout.'],
        ],
    },
    {
        id: 'registration', demo: true, title: 'English Class Registration', year: '2026', areas: ['Frontend', 'Backend'], status: 'Demo available',
        subtitle: 'A mobile registration form and a private teacher dashboard.',
        description: 'I built a form for parents to register a child for English classes. The public flow collects only a name and contact number. A separate dashboard uses Supabase authentication and administrator permissions to restrict access to registrations.',
        sections: [
            ['Avoiding duplicate sign-ups', 'Parents can type a Sri Lankan mobile number with a local prefix or a country code. I convert both formats to a single international form before saving. A unique index prevents the same number from creating a second registration.'],
            ['Separating parents and teachers', 'The public role can add a registration but can’t read the list. Supabase checks the signed-in user against an administrator list before allowing dashboard access.'],
        ],
        stack: ['React', 'TypeScript', 'Supabase', 'Vite'], repos: [['Source code', 'english-registraition']],
    },
    {
        id: 'repopulse', title: 'RepoPulse AI', year: '2026', areas: ['Backend', 'Frontend'], status: 'Released',
        subtitle: 'Repository health reports delivered inside GitHub pull requests.',
        description: 'I built a GitHub Action that summarizes repository health for reviewers. It looks at dependencies, issue history, and the distribution of contributions, then posts a Markdown report in the pull request. The project also includes a CLI and a web dashboard.',
        sections: [
            ['Keeping the review in GitHub', 'The action runs on pull requests and publishes its findings in the discussion. A reviewer can see whether maintenance is concentrated among a few contributors without opening a separate dashboard.'],
            ['Handling slow responses', 'The analyzer sets request timeouts, retries with increasing delays, and reuses recent results from a short-lived cache. That keeps repeated checks from doing the same network work every time.'],
        ],
        stack: ['TypeScript', 'GitHub Actions', 'Node.js'], repos: [['Source code', 'RepoPulse-AI']],
    },
    {
        id: 'belidi', title: 'Belidi Fashion Store', year: '2026', areas: ['Mobile'], status: 'Source available',
        subtitle: 'A mobile storefront for browsing a clothing catalog.',
        description: 'I developed a shopping app in Flutter, connecting the product browsing screens to backend services through REST APIs and Firebase.',
        sections: [
            ['From catalog to phone', 'The catalog lives behind an API. The Flutter app requests the product data and presents it in a mobile browsing flow. This lets the store change the merchandise it shows without rebuilding the app.'],
        ],
        stack: ['Flutter', 'Dart', 'REST APIs', 'Firebase'], repos: [['Source code', 'fashion-store']],
    },
];

// Preserve the existing archive, using only project-specific source links.
const archiveDetails = {
    aegislayer: {
        areas: ['Mobile'], repo: 'AegisLayer', category: 'On-device AI',
        sections: [['Learning on the phone', 'The service reacts to Android system events and updates a local model of usage patterns. Decisions about settings stay on the device, so the app can keep working offline.']],
    },
    'market-regime-intelligence': {
        areas: ['Backend'], category: 'Data engineering',
        sections: [['Comparing market conditions', 'I use momentum, volatility, and trend strength to distinguish a trend from a range or a sudden shock. Labeling the data first lets me compare how the same rule behaves across different conditions in historical tests.']],
    },
    autogpuswitcher: {
        areas: ['Systems'], repo: 'AutoGpuSwitcher',
        subtitle: 'Identifying graphics-intensive applications on hybrid GPU laptops.',
        description: 'I built a detection pipeline for Arch Linux to identify apps likely to benefit from a dedicated GPU. The goal is to avoid editing each launcher by hand.',
        sections: [['Checking at install time', 'A package manager hook inspects installed binaries for graphics libraries such as Vulkan or OpenGL. It records candidates in a registry for the launcher. Detection runs when packages change, so it doesn’t need a permanent background process.']],
    },
    neonmonitor: {
        areas: ['Systems'], repo: 'NeonMonitor', status: 'Released',
        sections: [['Turning counters into CPU usage', 'Linux reports cumulative CPU time in /proc/stat. I compare successive samples to calculate how much of the interval was spent working or idle. The underlying collector can also feed a graphical frontend.']],
    },
    gamemodex: {
        areas: ['Mobile'],
        sections: [['Showing controls at the right time', 'The service checks which app is in the foreground. When a game is active, it uses Android’s WindowManager to place the controls above the running app so the player can make adjustments without leaving the game.']],
    },
    lankasmartmart: {
        areas: ['Mobile'], repo: 'LankaSmartMart',
        sections: [['Reducing form entry', 'I integrated on-device text recognition with ML Kit so the app can read card details from a camera image. The location flow uses the Maps SDK alongside the Compose interface.']],
    },
    'gesture-interaction-system': {
        areas: ['Mobile'],
        sections: [['Two ways to control playback', 'I experimented with a proximity sensor for simple near-or-far input and CameraX for gestures. Both paths feed media controls through Android’s MediaSession interface.']],
    },
};
// Describe verified product capabilities. These are not user-count or revenue claims.
const projectOutcomes = {
    archtitan: 'A failed package update can be rolled back to its pre-update snapshot from GRUB.',
    aerolang: 'Visitors can explore the language in a browser before installing the Android build toolchain.',
    aerodrop: 'Transfer files from Android to Mac over local Wi-Fi without a cloud upload. Android-to-Mac is the tested direction.',
    coreai: 'Chat and review code on a Mac using models hosted on Linux, including offline after model setup.',
    titanshare: 'Pair an Android phone with a nearby Linux computer to control it, adjust volume and send files.',
    registration: 'Parents can submit a registration while the teacher roster stays restricted to authorized accounts.',
    repopulse: 'Reviewers see repository health findings in a pull request without leaving GitHub.',
    belidi: 'The storefront can show catalog updates without rebuilding the mobile app.',
    aegislayer: 'Device settings can adapt to learned usage patterns on the phone, including offline.',
    'market-regime-intelligence': 'Compare strategy tests across historical trend, range and shock conditions.',
    autogpuswitcher: 'The launcher gets an updated list of GPU candidate apps when packages change, without a permanent detection service.',
    neonmonitor: 'Inspect Linux CPU, memory and process information in a terminal interface.',
    gamemodex: 'Adjust game performance settings through an overlay while the game stays open.',
    lankasmartmart: 'On-device text recognition can help fill card fields from an image in the shopping app.',
    'gesture-interaction-system': 'An experimental app maps proximity and camera gestures to media controls.',
};
// Earlier versions linked to separate entries for the same product.
export const legacyProjectIds = new Map([['bybridge', 'titanshare'], ['titanshare-android', 'titanshare']]);
export const selectedWork = featured;
export const projects = [
    ...featured, ...additions,
    ...PROJECTS.filter(p => !legacyProjectIds.has(p.id) && ![...featured, ...additions].some(item => item.id === p.id)).map(p => {
        const { repo, ...details } = archiveDetails[p.id] ?? { areas: [] };
        const status = p.status[0] + p.status.slice(1).toLowerCase();
        return { ...p, status, ...details, repos: repo ? [['Source code', repo]] : [] };
    }),
].map(project => ({ ...project, outcome: projectOutcomes[project.id] }));
export const sourceUrl = repo => IDENTITY.github + '/' + repo;

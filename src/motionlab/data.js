// ─────────────────────────────────────────────────────────────
// SILUNA NUSAL — real portfolio content, premium edition
// Content source: the original portfolio project + CV
// ─────────────────────────────────────────────────────────────

export const IDENTITY = {
    name: 'Siluna Nusal Dangalla',
    short: 'Siluna Nusal',
    role: 'Software Engineer · Systems, Mobile & Web',
    kicker: 'SOFTWARE ENGINEER · SYSTEMS, MOBILE & WEB',
    desk: 'COLOMBO · WORLDWIDE',
    location: 'Colombo, Sri Lanka · UTC+05:30 · On-site · Hybrid · Remote',
    email: 'sdangalla44@gmail.com',
    whatsapp: 'https://wa.me/94740478458',
    github: 'https://github.com/GitGuru29',
    linkedin: 'https://www.linkedin.com/in/siluna-dangalla-0744a02b1/',
    x: 'https://x.com/siluna36074',
    cv: '/Siluna-Dangalla-Resume.pdf',
    status: 'Available for internships & engineering roles',
};

export const STATS = [
    { value: '12+', label: 'Engineering Projects', sub: 'Independent & collaborative' },
    { value: '3+', label: 'Years Building', sub: 'Software development' },
    { value: '6k+', label: 'Commits (Last 12 Months)', sub: 'Across GitHub repos' },
    { value: 'Global', label: 'Open to Opportunities', sub: 'On-site · Hybrid · Remote' },
];

export const TECH_TICKER = [
    'C++20', 'Kotlin', 'Android NDK', 'Linux Internals', 'LLVM / IR',
    'Jetpack Compose', 'Kernel Modules', 'Distributed Systems', 'WebSockets',
    'PySpark', 'ELF Internals', 'AOSP', 'Binder IPC', 'POSIX',
];

export const PROJECTS = [
    {
        id: 'archtitan', n: '01', title: 'ArchTitan OS',
        subtitle: 'Custom Arch-based Linux distro for my dev workflow',
        category: 'OS & COMPILERS', year: '2024–2026', status: 'STABLE V3.1', featured: true,
        role: 'Linux / C++ systems work',
        stack: ['Arch Linux', 'Linux 6.12-zen', 'C++20', 'Hyprland', 'Qt6 / QML', 'cgroups v2', 'BTRFS'],
        metrics: [['Idle Footprint', '< 185 MB RAM'], ['Cold Boot', '1.84s to Wayland'], ['Safety', 'Atomic BTRFS Rollback']],
        description: 'A custom Arch Linux-based distro I built around Hyprland and Wayland. It includes a C++20 hardware manager for resource control, a Qt6-based UI layer, BTRFS snapshot rollbacks, and a few helper daemons for my Linux/Android workflow.',
        image: '/archtitan/gallery.png',
        github: 'https://github.com/GitGuru29/ArchTitan-OS', link: '',
    },
    {
        id: 'aerolang', n: '02', title: 'AeroLang',
        subtitle: 'A small compiled language with an LLVM backend',
        category: 'OS & COMPILERS', year: '2025–2026', status: 'ACTIVE R&D', featured: true,
        role: 'Compiler / C++ & LLVM',
        stack: ['C++20', 'LLVM IR', 'Lexer / Parser', 'Android NDK', 'AST Lowering'],
        metrics: [['Target', 'LLVM IR / Native'], ['Runtime', 'Zero-GC Deterministic'], ['Pipeline', 'Lex → AST → SSA IR']],
        description: 'A small compiled language I’m building from scratch in C++ with an LLVM backend. So far it has a lexer, recursive-descent parser, AST checks, and early native code generation for Linux and Android.',
        image: '/aerolang/aero-1.png',
        github: 'https://github.com/GitGuru29', link: 'https://aero-lang-web.vercel.app/',
    },
    {
        id: 'aegislayer', n: '03', title: 'AegisLayer',
        subtitle: 'Android background service with on-device learning',
        category: 'AI & QUANT', year: '2026', status: 'SHIPPED', featured: true,
        role: 'Android / Kotlin',
        stack: ['Kotlin', 'Android Internals', 'Zero-Dep ML', 'Coroutines', 'System Services'],
        metrics: [['Footprint', '< 8 MB RAM'], ['Inference', 'On-device, no ML deps'], ['Architecture', 'Background service']],
        description: 'An Android background service written in Kotlin that watches usage patterns and adjusts some device settings automatically. It uses a small on-device learning setup with no external ML libraries.',
        image: '/assets/aegislayer_dashboard.png',
        github: 'https://github.com/GitGuru29', link: '',
    },
    {
        id: 'bybridge', n: '04', title: 'Bybridge',
        subtitle: 'Control Arch Linux from Android',
        category: 'LINUX SYSTEMS', year: '2024–2025', status: 'SHIPPED', featured: false,
        role: 'C++ / networking',
        stack: ['C++', 'POSIX Sockets', 'WebSockets', 'H.264 RTP', 'Kotlin', 'Biometrics'],
        metrics: [['Transport', 'TCP / WS / RTP'], ['Telemetry', '1Hz /proc Polling'], ['Security', 'Hardware Biometric']],
        description: 'A cross-device project for controlling my Arch Linux machine from Android. It includes a C++ daemon, socket communication, screen streaming experiments, and biometric confirmation on the phone.',
        image: '/bybridge/android-1.png', github: 'https://github.com/GitGuru29', link: '',
    },
    {
        id: 'titanshare', n: '05', title: 'TitanShare',
        subtitle: 'Linux/Android input bridge with mDNS discovery',
        category: 'LINUX SYSTEMS', year: '2025', status: 'SHIPPED', featured: false,
        role: 'Linux / C++ integration',
        stack: ['C++', 'Linux uinput', 'mDNS / Avahi', 'systemd', 'Binary Protocol'],
        metrics: [['Input Layer', 'Kernel /dev/uinput'], ['Discovery', 'Zero-Conf mDNS'], ['Latency', 'Low on local network']],
        description: 'A Linux/Android bridge that lets an Android device act as a remote input device. The Linux side uses a C++ daemon, uinput, mDNS discovery, and systemd.',
        image: '', github: 'https://github.com/GitGuru29', link: '',
    },
    {
        id: 'market-regime-intelligence', n: '06', title: 'Market Regime Intelligence',
        subtitle: 'Crypto market regime classifier and strategy tests',
        category: 'AI & QUANT', year: '2026', status: 'SHIPPED', featured: false,
        role: 'Python / data analysis',
        stack: ['Python', 'PySpark', 'Quantitative ML', 'Regime Classification', 'Risk Engine'],
        metrics: [['Pipeline', 'Distributed PySpark'], ['Model', 'Multi-Factor HMM/ML'], ['Execution', 'Risk-Adaptive']],
        description: 'A Python project that classifies crypto market conditions and tests risk-aware trading strategies using PySpark and quantitative features.',
        image: '', github: 'https://github.com/GitGuru29', link: '',
    },
    {
        id: 'autogpuswitcher', n: '07', title: 'AutoGpuSwitcher',
        subtitle: 'Automatic GPU switching for Arch Linux',
        category: 'LINUX SYSTEMS', year: '2024', status: 'SHIPPED', featured: false,
        role: 'Linux scripting / systems',
        stack: ['Bash', 'ELF Analysis', 'Arch Linux', 'pacman Hooks', 'PRIME / DRM'],
        metrics: [['Detection', 'ELF Symbol Inspection'], ['Trigger', 'Pacman Hook'], ['Overhead', 'No background daemon']],
        description: 'An Arch Linux helper that automatically switches GPUs for selected apps. It uses pacman hooks and ELF checks so I don’t have to remember prime-run.',
        image: '', github: 'https://github.com/GitGuru29', link: '',
    },
    {
        id: 'neonmonitor', n: '08', title: 'NeonMonitor CLI',
        subtitle: 'A small Linux process monitor in C++',
        category: 'LINUX SYSTEMS', year: '2024', status: 'SHIPPED', featured: false,
        role: 'Linux / C++',
        stack: ['C++17', 'Linux /proc', 'ncurses TUI', 'POSIX Signals', 'VmRSS'],
        metrics: [['Data Source', 'Raw /proc/stat'], ['CPU overhead', 'Low (measured locally)'], ['Interface', 'Terminal UI']],
        description: 'A lightweight C++ terminal tool that shows Linux process, CPU, and memory info by reading directly from /proc.',
        image: '', github: 'https://github.com/GitGuru29', link: '',
    },
    {
        id: 'titanshare-android', n: '09', title: 'TitanShare (Android)',
        subtitle: 'Android companion app for TitanShare',
        category: 'ANDROID SYSTEMS', year: '2025', status: 'SHIPPED', featured: false,
        role: 'Android / Kotlin',
        stack: ['Kotlin', 'NSD / mDNS', 'Binary Stream', 'Jetpack Compose', 'Coroutines'],
        metrics: [['Protocol', 'Packed Binary Frames'], ['Discovery', 'Android NSD mDNS'], ['Input', 'Touch input forwarding']],
        description: 'The Android companion app for TitanShare. It finds the Linux machine on the local network and sends input/control data over a custom binary protocol.',
        image: '', github: 'https://github.com/GitGuru29', link: '',
    },
    {
        id: 'gamemodex', n: '10', title: 'GameModeX Controller',
        subtitle: 'Android game overlay and performance controls',
        category: 'ANDROID SYSTEMS', year: '2024', status: 'SHIPPED', featured: false,
        role: 'Android / Kotlin',
        stack: ['Kotlin', 'WindowManager', 'UsageStatsManager', 'Hardware Overlays'],
        metrics: [['Detection', 'Foreground Package Poll'], ['UI Layer', 'System Hardware Overlay']],
        description: 'An Android app that detects when a game is running and shows a small overlay with quick performance controls.',
        image: '', github: 'https://github.com/GitGuru29', link: '',
    },
    {
        id: 'lankasmartmart', n: '11', title: 'LankaSmartMart',
        subtitle: 'E-commerce Android app with Jetpack Compose',
        category: 'ANDROID SYSTEMS', year: '2024', status: 'SHIPPED', featured: false,
        role: 'Android / Jetpack Compose',
        stack: ['Kotlin', 'Jetpack Compose', 'ML Kit', 'Firebase', 'Maps SDK'],
        metrics: [['UI Toolkit', '100% Jetpack Compose'], ['Vision', 'ML Kit Card OCR']],
        description: 'An e-commerce Android app built with Jetpack Compose and Firebase. It includes ML Kit card scanning and location features.',
        image: '', github: 'https://github.com/GitGuru29', link: '',
    },
    {
        id: 'gesture-interaction-system', n: '12', title: 'Sensor Interaction Engine',
        subtitle: 'Touchless media controls using phone sensors',
        category: 'ANDROID SYSTEMS', year: '2024', status: 'EXPERIMENTAL', featured: false,
        role: 'Android / sensors',
        stack: ['Kotlin', 'SensorManager', 'CameraX Vision', 'MediaSession'],
        metrics: [['Inputs', 'Proximity + CameraX'], ['Mode', 'Zero-Touch Dispatch']],
        description: 'An experimental Android app that controls media using proximity sensor and camera-based gestures.',
        image: '', github: 'https://github.com/GitGuru29', link: '',
    },
];

export const CATEGORIES = ['ALL', 'OS & COMPILERS', 'LINUX SYSTEMS', 'ANDROID SYSTEMS', 'AI & QUANT'];

export const PILLARS = [
    { n: '01', title: 'Linux & Systems Programming', sub: 'C/C++ · POSIX · Daemons', summary: 'Background services, input device emulation with uinput, reading process data from /proc, and small tools that inspect ELF binaries.', specs: ['POSIX sockets & threads', 'Linux uinput / evdev', 'systemd & IPC', 'ELF binary inspection'] },
    { n: '02', title: 'Android & Native Code', sub: 'Kotlin · JNI/NDK', summary: 'Android services and apps, Kotlin/C++ bridges with JNI, local network discovery, and a few experiments with overlays and device APIs.', specs: ['Kotlin coroutines', 'Android NDK / C++', 'System overlays', 'Device & biometric APIs'] },
    { n: '03', title: 'Compilers & Tooling', sub: 'LLVM IR · Parsing · Codegen', summary: 'Building a small language from scratch: lexer, parser, AST checks, and an LLVM IR backend that can emit native binaries.', specs: ['LLVM IR backend', 'AST validation', 'CMake / Clang / GCC', 'Cross-compilation'] },
    { n: '04', title: 'Data & On-Device ML', sub: 'Kotlin · Python · PySpark', summary: 'Lightweight on-device logic for Android and Python projects for data processing and market-regime experiments.', specs: ['On-device ML experiments', 'PySpark pipelines', 'Regime classification', 'Risk-aware strategies'] },
];

export const PROFICIENCY = [
    ['C / C++ (17/20)', 'Daemons · Compilers · NDK', 95, 'PRIMARY'],
    ['Kotlin / Java', 'Android System Services · UI', 92, 'PRIMARY'],
    ['Linux Internals', '/proc · uinput · ELF · systemd', 92, 'FIRMING'],
    ['LLVM & Compiler IR', 'Lexer · Parser · AST · SSA', 86, 'EXPANDING'],
    ['Android NDK / JNI', 'Native Bridges · Binary IPC', 88, 'STEADY'],
    ['Bash / Shell / POSIX', 'Pacman Hooks · Build Automation', 87, 'STEADY'],
    ['Python & PySpark', 'Quantitative ML · Data Pipelines', 84, 'STEADY'],
    ['React & Modern Web', 'Interactive Systems · Three.js', 82, 'STEADY'],
];

export const CAPABILITIES = [
    'LLVM IR · SSA pass design & native codegen',
    'Kernel uinput · hardware input device emulation',
    'H.264 RTP · real-time low-latency video streaming',
    'ELF64 · binary header & symbol table inspection',
    'mDNS / NSD · zero-configuration LAN discovery',
    'Custom Binary Protocols · zero-copy socket framing',
    'CMake / Make / Ninja · deterministic build graphs',
    'Docker & Linux Namespaces · process isolation',
];

export const DIRECTIVES = [
    { n: '01', title: 'Keep it reliable', desc: 'I try to ship things that don\'t fall over under normal use, with careful memory handling and predictable behavior.' },
    { n: '02', title: 'Understand the layers', desc: 'I like knowing how the OS, runtime, and hardware behave, so I can debug problems instead of guessing.' },
    { n: '03', title: 'Build in small pieces', desc: 'Clear boundaries, simple interfaces, and components I can replace or test without dragging the whole project along.' },
];

export const BIO = [
    'I\'m a final-year Software Engineering undergraduate from Sri Lanka who enjoys understanding how software works, from the operating system level to the applications people interact with every day.',
    'My projects range from a custom Linux distribution and programming language to Android applications, cross-platform networking tools and web-based software. I enjoy taking an idea from its initial architecture through implementation, testing and refinement.',
    'While systems programming is my strongest personal interest, I\'m comfortable working across different areas of software engineering. I value curiosity, adaptability and building software that solves practical problems.',
];

export const PULL_QUOTE = 'I care about software that\'s easy to reason about, fast where it matters, and reliable on a normal day—not just in a demo.';

export const MILESTONES = [
    { year: '2026', q: 'NOW', title: 'Final year thesis and AeroLang backend work', type: 'IN PROGRESS', domain: 'Distributed systems & compiler work', desc: 'Working on my final-year research while improving the AeroLang compiler backend to generate LLVM IR for native builds.', tags: ['LLVM IR', 'C++20', 'Distributed systems', 'Compiler passes'], active: true },
    { year: '2026', q: 'Q2', title: 'AegisLayer — Android background service', type: 'ANDROID PROJECT', domain: 'Android internals & on-device ML', desc: 'Built an Android service in Kotlin that watches device signals and adjusts settings based on simple on-device learning.', tags: ['Kotlin', 'Android internals', 'On-device ML'] },
    { year: '2026', q: 'Q1', title: 'Market Regime Intelligence', type: 'DATA PROJECT', domain: 'Market regime classification', desc: 'Built a Python/PySpark project that labels market conditions and tests risk-aware trading strategies.', tags: ['Python', 'PySpark', 'Quantitative ML'] },
    { year: '2025', q: 'Q3', title: 'TitanShare — Linux/Android input bridge', type: 'LINUX / ANDROID', domain: 'Input emulation & networking', desc: 'Built a cross-device tool that lets Android control a Linux machine using a C++ daemon, uinput, mDNS discovery, and systemd services.', tags: ['C++', 'uinput', 'mDNS', 'systemd'] },
    { year: '2025', q: 'Q1', title: 'AeroLang — compiler frontend', type: 'COMPILER PROJECT', domain: 'Language design & code generation', desc: 'Wrote the lexer, parser, and AST checks for AeroLang, with early native code generation experiments through Android NDK.', tags: ['C++', 'LLVM', 'Compiler design'] },
    { year: '2024', q: 'Q4', title: 'AutoGpuSwitcher for Arch Linux', type: 'LINUX TOOL', domain: 'ELF checks & pacman hooks', desc: 'Automated GPU switching on Arch Linux by checking binaries and hooking into pacman installs, so I didn\'t have to run apps manually with prime-run.', tags: ['Bash', 'ELF', 'Arch Linux'] },
    { year: '2024', q: 'Q3', title: 'NeonMonitor and /proc tooling', type: 'LINUX TOOL', domain: 'System monitoring', desc: 'Built a small C++ terminal monitor that reads process and CPU stats directly from /proc.', tags: ['Linux', 'C++17', '/proc', 'ncurses'] },
    { year: '2024', q: 'Q1', title: 'Bybridge — cross-device control daemon', type: 'NETWORKING PROJECT', domain: 'Sockets & screen streaming', desc: 'Built a C++ daemon for controlling an Arch Linux machine from Android over sockets, with streaming and biometric confirmation on the phone side.', tags: ['WebSocket', 'C++', 'Android', 'Streaming'] },
    { year: '2023', q: 'Q3', title: 'Started BSc in Software Engineering', type: 'FOUNDATION', domain: 'Computer science & systems', desc: 'Started my software engineering degree and leaned early toward C/C++, Linux internals, and native Android development.', tags: ['C/C++', 'Architecture', 'Linux'] },
];

export const RESEARCH = [
    {
        id: 'LAB-01', title: 'AeroLang LLVM IR backend', type: 'COMPILER PROJECT',
        branch: 'wip/llvm-ir-generation', commit: 'a8f3d19', target: 'x86_64 · AArch64', progress: 78,
        status: 'TESTING',
        desc: 'Reworking the AeroLang backend to lower the AST into LLVM IR, so I can generate native binaries and experiment with basic optimizations.',
        tasks: ['AST lowering', 'SSA / IR structure', 'Register allocation experiments', 'AArch64 / x86_64 output'],
        metric: ['Current focus', 'Correct IR generation'],
    },
    {
        id: 'LAB-02', title: 'Final year thesis — IPC/runtime experiments', type: 'SYSTEMS PROJECT',
        branch: 'feat/core-architecture', commit: 'c42e90b', target: 'Linux 6.x · C++20', progress: 52,
        status: 'IN PROGRESS',
        desc: 'My final-year project around low-latency communication and runtime design. I’m experimenting with memory pools, ring buffers, and simple wire protocols.',
        tasks: ['System design & notes', 'Ring buffer / memory pool experiments', 'Socket transport prototype', 'Latency benchmarks'],
        metric: ['Current focus', 'Reliable low-latency messaging'],
    },
    {
        id: 'LAB-03', title: 'Android/Linux bridge experiments', type: 'ANDROID NDK',
        branch: 'exp/ebpf-ashmem-bridge', commit: '719b04c', target: 'Android 14+ · Linux', progress: 64,
        status: 'PROTOTYPE',
        desc: 'An experiment combining ideas from AegisLayer and ByBridge: faster Android/Linux communication, lower overhead, and better telemetry.',
        tasks: ['Secure device pairing', 'JNI buffer pipeline', 'Procfs/eBPF telemetry tests', 'Battery & permission checks'],
        metric: ['Current focus', 'Lower overhead on Android'],
    },
];

export const BADGES = [
    ['Google Developer Group discovery', 'Jun 28, 2026', '/badges/Google Developer Group discovery.svg'],
    ['Code Wiki', 'Jun 28, 2026', '/badges/code wiki.svg'],
    ['Google Cloud forums user', 'Jun 28, 2026', '/badges/google cloud forum user.svg'],
    ['Google Cloud & NVIDIA community', 'Jun 28, 2026', '/badges/cloud and nvidia.svg'],
    ['Chrome DevTools User', 'Jun 6, 2026', '/badges/chrome dev tools.svg'],
    ['Android Studio — Panda releases', 'Feb 12, 2026', '/badges/android studio panda.svg'],
    ['Google Developer Program premium tier', 'Jan 30, 2026', '/badges/developer program premium tire.svg'],
    ['Android SDK Platform Tools', 'Jun 4, 2025', '/badges/sdk platform tools.svg'],
    ['Android Studio User', 'Mar 30, 2025', '/badges/android studio user.svg'],
    ['Learning', 'Oct 19, 2024', '/badges/learnings.svg'],
];

export const SOCIALS = [
    ['GitHub', IDENTITY.github],
    ['LinkedIn', IDENTITY.linkedin],
    ['X / Twitter', IDENTITY.x],
];

export const CHAPTERS = [
    { id: 'top', n: '00', label: 'Opening' },
    { id: 'about', n: '01', label: 'Profile' },
    { id: 'work', n: '02', label: 'Work' },
    { id: 'index', n: '03', label: 'Index' },
    { id: 'craft', n: '04', label: 'Craft' },
    { id: 'timeline', n: '05', label: 'Record' },
    { id: 'contact', n: '06', label: 'Contact' },
];

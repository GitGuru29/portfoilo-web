// ─────────────────────────────────────────────────────────────
// SILUNA NUSAL — real portfolio content, premium edition
// Content source: the original portfolio project + CV
// ─────────────────────────────────────────────────────────────

export const IDENTITY = {
    name: 'Siluna Nusal Dangalla',
    short: 'Siluna Nusal',
    role: 'Systems & Android Architect',
    kicker: 'SYSTEMS & ANDROID ARCHITECTURE',
    desk: 'COLOMBO · WORLDWIDE',
    location: 'Colombo, Sri Lanka · UTC+05:30 · Remote Worldwide',
    email: 'sdangalla44@gmail.com',
    github: 'https://github.com/GitGuru29',
    linkedin: 'https://www.linkedin.com/in/siluna-dangalla-0744a02b1/',
    x: 'https://x.com/siluna36074',
    cv: '/Siluna_Nusal_CV.pdf',
    status: 'OPEN FOR ENGINEERING ROLES & CONTRACTS',
};

export const STATS = [
    { value: '12+', label: 'Systems Shipped', sub: 'Production & OSS' },
    { value: '3+', label: 'Years Practice', sub: 'Systems & Android' },
    { value: '3k+', label: 'Annual Commits', sub: 'Trailing 12 Months' },
    { value: '< 1ms', label: 'IPC Latency', sub: 'Zero-Copy Daemons' },
];

export const TECH_TICKER = [
    'C++20', 'Kotlin', 'Android NDK', 'Linux Internals', 'LLVM / IR',
    'Jetpack Compose', 'Kernel Modules', 'Distributed Systems', 'WebSockets',
    'PySpark', 'ELF Internals', 'AOSP', 'Binder IPC', 'POSIX',
];

export const PROJECTS = [
    {
        id: 'archtitan', n: '01', title: 'ArchTitan OS',
        subtitle: 'High-Performance Developer-First Linux Distribution',
        category: 'OS & COMPILERS', year: '2024–2026', status: 'STABLE V3.1', featured: true,
        role: 'Operating System Architecture / Linux Kernel & C++',
        stack: ['Arch Linux', 'Linux 6.12-zen', 'C++20', 'Hyprland', 'Qt6 / QML', 'cgroups v2', 'BTRFS'],
        metrics: [['Idle Footprint', '< 185 MB RAM'], ['Cold Boot', '1.84s to Wayland'], ['Safety', 'Atomic BTRFS Rollback']],
        description: 'A custom high-performance Linux distribution built on Arch Linux and the modern Wayland ecosystem. Features the C++20 Titan Hardware Manager for cgroups v2 resource slicing, a unified Qt6 design language, automated snapshot rollbacks, and native Linux/Android daemons.',
        image: '/archtitan/gallery.png',
        github: 'https://github.com/GitGuru29/ArchTitan-OS', link: '',
    },
    {
        id: 'aerolang', n: '02', title: 'AeroLang',
        subtitle: 'Custom Compiled Language & LLVM Backend',
        category: 'OS & COMPILERS', year: '2025–2026', status: 'ACTIVE R&D', featured: true,
        role: 'Compiler Development / C++ & LLVM',
        stack: ['C++20', 'LLVM IR', 'Lexer / Parser', 'Android NDK', 'AST Lowering'],
        metrics: [['Target', 'LLVM IR / Native'], ['Runtime', 'Zero-GC Deterministic'], ['Pipeline', 'Lex → AST → SSA IR']],
        description: 'A custom compiled programming language built from scratch using C++ and LLVM. Engineered with a deterministic lexer, recursive-descent parser, AST verifier, and native Android NDK / Linux binary emission.',
        image: '/aerolang/aero-1.png',
        github: 'https://github.com/GitGuru29', link: 'https://aero-lang-web.vercel.app/',
    },
    {
        id: 'aegislayer', n: '03', title: 'AegisLayer',
        subtitle: 'Autonomous On-Device ML System Daemon',
        category: 'AI & QUANT', year: '2026', status: 'SHIPPED', featured: true,
        role: 'Android Systems / Machine Learning',
        stack: ['Kotlin', 'Android Internals', 'Zero-Dep ML', 'Coroutines', 'System Services'],
        metrics: [['Footprint', '< 8 MB RAM'], ['Inference', 'On-Device 0-Dep'], ['Architecture', 'Event-Driven Daemon']],
        description: 'An autonomous, event-driven Android system daemon built entirely in Kotlin. Features an embedded zero-dependency ML pipeline that passively learns and adjusts device settings based on user habits.',
        image: '/assets/aegislayer_dashboard.png',
        github: 'https://github.com/GitGuru29', link: '',
    },
    {
        id: 'bybridge', n: '04', title: 'Bybridge',
        subtitle: 'Cross-Device Linux & Android Ecosystem Daemon',
        category: 'LINUX SYSTEMS', year: '2024–2025', status: 'SHIPPED', featured: false,
        role: 'C++ Daemon / WebSockets / H.264 RTP',
        stack: ['C++', 'POSIX Sockets', 'WebSockets', 'H.264 RTP', 'Kotlin', 'Biometrics'],
        metrics: [['Transport', 'TCP / WS / RTP'], ['Telemetry', '1Hz /proc Polling'], ['Security', 'Hardware Biometric']],
        description: 'A cross-device ecosystem daemon to control Arch Linux from Android, featuring real-time H.264 RTP screen streaming, hardware biometric authentication, and bidirectional socket synchronization.',
        image: '/bybridge/android-1.png', github: 'https://github.com/GitGuru29', link: '',
    },
    {
        id: 'titanshare', n: '05', title: 'TitanShare',
        subtitle: 'Kernel uinput Emulation & mDNS Bridge',
        category: 'LINUX SYSTEMS', year: '2025', status: 'SHIPPED', featured: false,
        role: 'C++ Systems Integration / Linux',
        stack: ['C++', 'Linux uinput', 'mDNS / Avahi', 'systemd', 'Binary Protocol'],
        metrics: [['Input Layer', 'Kernel /dev/uinput'], ['Discovery', 'Zero-Conf mDNS'], ['Latency', '< 1.2 ms LAN']],
        description: 'A cross-platform integration suite bridging Android and Linux. Features a high-performance C++ daemon using uinput hardware emulation, mDNS discovery, and systemd integration for deep OS control.',
        image: '', github: 'https://github.com/GitGuru29', link: '',
    },
    {
        id: 'market-regime-intelligence', n: '06', title: 'Market Regime Intelligence',
        subtitle: 'Multi-Factor Quantitative Regime Classifier',
        category: 'AI & QUANT', year: '2026', status: 'SHIPPED', featured: false,
        role: 'Quantitative Researcher / Python & PySpark',
        stack: ['Python', 'PySpark', 'Quantitative ML', 'Regime Classification', 'Risk Engine'],
        metrics: [['Pipeline', 'Distributed PySpark'], ['Model', 'Multi-Factor HMM/ML'], ['Execution', 'Risk-Adaptive']],
        description: 'An AI-driven market intelligence system for cryptocurrency trading that classifies market regimes and implements risk-adaptive strategies using multi-factor quantitative analysis.',
        image: '', github: 'https://github.com/GitGuru29', link: '',
    },
    {
        id: 'autogpuswitcher', n: '07', title: 'AutoGpuSwitcher',
        subtitle: 'ELF Binary Analyzer & Pacman Hook Engine',
        category: 'LINUX SYSTEMS', year: '2024', status: 'SHIPPED', featured: false,
        role: 'Linux Systems Programming',
        stack: ['Bash', 'ELF Analysis', 'Arch Linux', 'pacman Hooks', 'PRIME / DRM'],
        metrics: [['Detection', 'ELF Symbol Inspection'], ['Trigger', 'Pacman Hook'], ['Overhead', '0% Runtime Daemon']],
        description: 'An automated GPU management framework for Arch Linux. Eliminates manual prime-run prefixes by detecting graphics-heavy applications with pacman hooks and ELF binary analysis.',
        image: '', github: 'https://github.com/GitGuru29', link: '',
    },
    {
        id: 'neonmonitor', n: '08', title: 'NeonMonitor CLI',
        subtitle: 'Direct /proc Linux Process & Telemetry Monitor',
        category: 'LINUX SYSTEMS', year: '2024', status: 'SHIPPED', featured: false,
        role: 'Linux / C++ System Processing',
        stack: ['C++17', 'Linux /proc', 'ncurses TUI', 'POSIX Signals', 'VmRSS'],
        metrics: [['Data Source', 'Raw /proc/stat'], ['CPU Overhead', '< 0.3% Core'], ['Interface', 'Zero-Alloc TUI']],
        description: 'A lightweight C++ system utility for real-time process tracking, CPU delta telemetry, VmRSS memory auditing, and signal dispatch in Linux environments.',
        image: '', github: 'https://github.com/GitGuru29', link: '',
    },
    {
        id: 'titanshare-android', n: '09', title: 'TitanShare (Android)',
        subtitle: 'Zero-Config LAN & Binary-Stream Controller',
        category: 'ANDROID SYSTEMS', year: '2025', status: 'SHIPPED', featured: false,
        role: 'Android / Network Programming',
        stack: ['Kotlin', 'NSD / mDNS', 'Binary Stream', 'Jetpack Compose', 'Coroutines'],
        metrics: [['Protocol', 'Packed Binary Frames'], ['Discovery', 'Android NSD mDNS'], ['Frame Rate', '120Hz Touch Poll']],
        description: 'An Android-based remote management utility with zero-config LAN discovery and a custom binary-stream protocol for ultra-low-latency Linux workstation control.',
        image: '', github: 'https://github.com/GitGuru29', link: '',
    },
    {
        id: 'gamemodex', n: '10', title: 'GameModeX Controller',
        subtitle: 'Real-Time Android Game Telemetry & Overlay Engine',
        category: 'ANDROID SYSTEMS', year: '2024', status: 'SHIPPED', featured: false,
        role: 'Android / Performance Optimization',
        stack: ['Kotlin', 'WindowManager', 'UsageStatsManager', 'Hardware Overlays'],
        metrics: [['Detection', 'Foreground Package Poll'], ['UI Layer', 'System Hardware Overlay']],
        description: 'A system-level Android tool that detects games in real time and applies performance tuning and low-overhead HUD overlay controls to optimize frame pacing.',
        image: '', github: 'https://github.com/GitGuru29', link: '',
    },
    {
        id: 'lankasmartmart', n: '11', title: 'LankaSmartMart',
        subtitle: 'Native Compose E-Commerce with On-Device ML Kit',
        category: 'ANDROID SYSTEMS', year: '2024', status: 'SHIPPED', featured: false,
        role: 'Android / Jetpack Compose & ML Kit',
        stack: ['Kotlin', 'Jetpack Compose', 'ML Kit', 'Firebase', 'Maps SDK'],
        metrics: [['UI Toolkit', '100% Jetpack Compose'], ['Vision', 'ML Kit Card OCR']],
        description: 'A modern, secure e-commerce Android application built with Jetpack Compose and Firebase featuring on-device ML Kit card scanning and real-time geolocation.',
        image: '', github: 'https://github.com/GitGuru29', link: '',
    },
    {
        id: 'gesture-interaction-system', n: '12', title: 'Sensor Interaction Engine',
        subtitle: 'Touchless Camera & Proximity Media Control',
        category: 'ANDROID SYSTEMS', year: '2024', status: 'EXPERIMENTAL', featured: false,
        role: 'Android Systems / Hardware Sensors',
        stack: ['Kotlin', 'SensorManager', 'CameraX Vision', 'MediaSession'],
        metrics: [['Inputs', 'Proximity + CameraX'], ['Mode', 'Zero-Touch Dispatch']],
        description: 'An experimental Android media control engine combining proximity hardware interrupts and camera vision pipelines for touchless gesture interaction.',
        image: '', github: 'https://github.com/GitGuru29', link: '',
    },
];

export const CATEGORIES = ['ALL', 'OS & COMPILERS', 'LINUX SYSTEMS', 'ANDROID SYSTEMS', 'AI & QUANT'];

export const PILLARS = [
    { n: '01', title: 'Linux & Kernel Systems', sub: 'C/C++20 · POSIX · Daemons', summary: 'Low-overhead background daemons, hardware input emulation (/dev/uinput), direct /proc telemetry, and ELF binary inspection.', specs: ['POSIX Sockets & Threads', 'Linux uinput / evdev', 'systemd & IPC', 'ELF Symbol Analysis'] },
    { n: '02', title: 'Android & NDK Internals', sub: 'Kotlin · JNI/NDK · AOSP', summary: 'System-level Android services, native C++ bridges via JNI, zero-config LAN discovery, and hardware overlays.', specs: ['Kotlin Coroutines', 'Android NDK / C++', 'System Overlays', 'Hardware Biometrics'] },
    { n: '03', title: 'Compilers & Toolchains', sub: 'LLVM IR · AST · Codegen', summary: 'End-to-end language implementation from hand-written lexers and recursive-descent parsers to SSA form and LLVM IR emission.', specs: ['LLVM IR Backend', 'AST Verification', 'CMake / Clang / GCC', 'Cross-Compilation'] },
    { n: '04', title: 'Embedded ML & Quant', sub: '0-Dep ML · Python · PySpark', summary: 'Deterministic on-device habit inference pipelines in pure Kotlin alongside multi-factor quantitative market regime classifiers.', specs: ['Zero-Dep On-Device ML', 'PySpark Pipelines', 'Regime Classification', 'Risk-Adaptive Models'] },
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
    { n: '01', title: 'Absolute Reliability', desc: 'Zero runtime crashes, strict memory management, and deterministic execution under heavy loads.' },
    { n: '02', title: 'Low-Level Control', desc: 'Fine-grained resource control with native C/C++, POSIX APIs, and custom kernel hooks.' },
    { n: '03', title: 'Modular Architecture', desc: 'Decoupled IPC communication layers, extensible CLI interfaces, and clean component isolation.' },
];

export const BIO = [
    'I am an undergraduate developer focused on building software that operates close to the hardware. My passion lies in low-level systems programming, operating system internals, and compiler design.',
    'From designing custom compiled languages like AeroLang to developing system-level utilities like AegisLayer, I aim to craft deterministic, high-efficiency software components.',
    'My primary stack revolves around C/C++, Kotlin and Java for native Android, Python, and POSIX Linux system APIs — from raw sockets and kernel extensions to REST APIs and cloud deployment.',
];

export const PULL_QUOTE = 'Correctness before speed; speed before scale — every daemon, socket, and compiler pass measured against hardware reality.';

export const MILESTONES = [
    { year: '2026', q: 'NOW', title: 'Final Year Thesis & AeroLang LLVM Backend', type: 'ACTIVE R&D', domain: 'Distributed Systems & Compiler IR', desc: 'Completing final year research while upgrading the AeroLang compiler backend to emit optimized LLVM IR for cross-platform native binaries.', tags: ['LLVM IR', 'C++20', 'Distributed Systems', 'SSA Passes'], active: true },
    { year: '2026', q: 'Q2', title: 'AegisLayer — On-Device ML System Daemon', type: 'SYSTEM DAEMON', domain: 'Android Internals & Embedded ML', desc: 'Shipped an autonomous Kotlin daemon with a zero-dependency embedded ML pipeline for passive habit learning under an 8MB RAM ceiling.', tags: ['Kotlin', 'Android Internals', 'Zero-Dep ML'] },
    { year: '2026', q: 'Q1', title: 'Market Regime Intelligence Engine', type: 'QUANTITATIVE AI', domain: 'Multi-Factor Regime Classification', desc: 'Designed an AI-driven quantitative system classifying volatility regimes using multi-factor analysis, dynamic risk models, and distributed PySpark pipelines.', tags: ['Python', 'PySpark', 'Quantitative ML'] },
    { year: '2025', q: 'Q3', title: 'TitanShare — Kernel uinput & mDNS Suite', type: 'LINUX / ANDROID', domain: 'Hardware Input Emulation', desc: 'Engineered a cross-platform suite bridging Android and Linux with a C++ daemon using /dev/uinput emulation, zero-config mDNS, and systemd integration.', tags: ['C++', 'uinput', 'mDNS', 'systemd'] },
    { year: '2025', q: 'Q1', title: 'AeroLang — Compiler Frontend & AST Architecture', type: 'COMPILER ENG', domain: 'Language Design & NDK Codegen', desc: 'Architected the deterministic lexer, recursive-descent parser, and AST verification pipeline targeting native Android binaries via the NDK.', tags: ['C++', 'LLVM', 'Compiler Design'] },
    { year: '2024', q: 'Q4', title: 'AutoGpuSwitcher for Arch Linux', type: 'KERNEL / OS', domain: 'ELF Analysis & Pacman Hooks', desc: 'Automated hybrid GPU switching via ELF symbol inspection and pacman hooks — eliminating manual prime-run prefixes with zero daemon overhead.', tags: ['Bash', 'ELF Internals', 'Arch Linux'] },
    { year: '2024', q: 'Q3', title: 'NeonMonitor & Direct /proc Tooling', type: 'LINUX TOOLING', domain: 'System Telemetry & Process Control', desc: 'Developed a real-time Linux process monitor in C++ reading directly from /proc/stat and VmRSS descriptors, with live CPU delta telemetry.', tags: ['Linux', 'C++17', '/proc', 'ncurses'] },
    { year: '2024', q: 'Q1', title: 'Bybridge — Cross-Device Ecosystem Daemon', type: 'NETWORKING IPC', domain: 'POSIX Sockets & H.264 RTP', desc: 'Built a C++ daemon enabling real-time control of Arch Linux from Android over WebSocket and TCP with H.264 RTP streaming and biometric authentication.', tags: ['WebSocket', 'C++', 'Android', 'RTP'] },
    { year: '2023', q: 'Q3', title: 'BSc in Software Engineering — Systems Track', type: 'FOUNDATION', domain: 'Computer Science & Low-Level Systems', desc: 'Commenced BSc in Software Engineering, focusing immediately on C/C++ memory models, Linux kernel internals, and native Android architecture.', tags: ['C/C++', 'Architecture', 'Linux'] },
];

export const RESEARCH = [
    {
        id: 'LAB-01', title: 'AeroLang LLVM IR Backend & SSA Optimizer', type: 'COMPILER ENGINEERING',
        branch: 'wip/llvm-ir-generation', commit: 'a8f3d19', target: 'x86_64 · AArch64', progress: 78,
        status: 'TESTING & BENCHMARKING',
        desc: 'Rewriting the AeroLang compiler backend to lower typed AST nodes into Static Single Assignment LLVM IR for aggressive dead-code elimination, loop unrolling, and cross-platform native machine code.',
        tasks: ['Lexical & Recursive-Descent AST Lowering', 'SSA Form & Dominance Frontier', 'Linear-Scan Register Allocation & LLVM IR Pass', 'AArch64 / x86_64 Native Emission'],
        metric: ['IR Lowering Overhead', '< 1.4ms / 1K LOC'],
    },
    {
        id: 'LAB-02', title: 'Final Year Thesis — Deterministic IPC Core', type: 'SYSTEMS ARCHITECTURE',
        branch: 'feat/core-architecture', commit: 'c42e90b', target: 'Linux 6.x · C++20', progress: 52,
        status: 'ACTIVE R&D',
        desc: 'Architecting a high-throughput, low-latency distributed runtime for the final year thesis. Focuses on arena-allocated memory pools, lock-free ring buffers, and deterministic wire protocols.',
        tasks: ['System Specification & Threat Model', 'Lock-Free Ring Buffer & Arena Allocator', 'Kernel Module & Zero-Copy Socket Transport', 'Multi-Node Latency Benchmarks'],
        metric: ['Target Tail Latency', 'p99 < 250μs'],
    },
    {
        id: 'LAB-03', title: 'Zero-Copy Cross-Device Bridge & Kernel Telemetry', type: 'ANDROID NDK & SECURITY',
        branch: 'exp/ebpf-ashmem-bridge', commit: '719b04c', target: 'Android 14+ · Linux', progress: 64,
        status: 'PROTOTYPE VERIFICATION',
        desc: 'Unifying AegisLayer behavioral inspection with ByBridge LAN framing via shared memory descriptors and low-overhead syscall telemetry hooks without frame drops or GC pressure.',
        tasks: ['Mutual TLS 1.3 & Ed25519 Pairing', 'JNI DirectByteBuffer Zero-Copy Pipeline', 'eBPF / Procfs Anomaly Scoring', 'SELinux Policy & Battery Audit'],
        metric: ['Memory Footprint', '< 9.2 MB RSS'],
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
    ['Résumé CV', IDENTITY.cv],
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

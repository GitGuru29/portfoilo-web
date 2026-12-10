import { CATEGORIES } from './categories';
import archtitanMd from '../content/projects/archtitan.md?raw';
import bybridgeMd from '../content/projects/bybridge.md?raw';
import aerolangMd from '../content/projects/aerolang.md?raw';
import neonmonitorMd from '../content/projects/neonmonitor.md?raw';
import autogpuswitcherMd from '../content/projects/autogpuswitcher.md?raw';
import aegislayerMd from '../content/projects/aegislayer.md?raw';
import titanshareMd from '../content/projects/titanshare.md?raw';
import titanshareAndroidMd from '../content/projects/titanshare-android.md?raw';
import marketRegimeMd from '../content/projects/market-regime-intelligence.md?raw';

export const projectsData = [
    {
        id: 'archtitan',
        title: 'ArchTitan OS',
        subtitle: 'Custom Arch-based Linux distro for my dev workflow',
        role: 'Operating System Architecture / Linux Kernel & C++',
        categoryId: CATEGORIES.OS_DEV.id,
        year: '2024–2026',
        status: 'SHIPPED / STABLE V3.1',
        featured: true,
        github: 'https://github.com/GitGuru29/ArchTitan-OS',
        stack: ['Arch Linux', 'Linux 6.12-zen', 'C++20 (titan-hwm)', 'Hyprland (Wayland)', 'Qt6 / QML (TDL)', 'cgroups v2', 'BTRFS'],
        metrics: [
            { label: 'Idle Footprint', value: '< 185 MB RAM' },
            { label: 'Cold Boot', value: '1.84s to Wayland' },
            { label: 'Resource Daemon', value: 'titan-hwm v3.1 (C++20)' },
            { label: 'Safety', value: 'Atomic BTRFS Rollback' },
        ],
        description: 'A custom Arch Linux-based distro I built around Hyprland and Wayland. It includes a C++20 hardware manager (titan-hwm) for cgroups v2 resource control, a Qt6/QML UI layer, automated BTRFS snapshot rollbacks, and a few Linux/Android helper daemons.',
        images: [
            '/archtitan/gallery.png',
            '/archtitan/wallpaper.jpg',
            '/archtitan/states.png',
            '/archtitan/logo.png',
            '/archtitan/reticle.png'
        ],
        content: archtitanMd
    },
    {
        id: 'aerolang',
        title: 'AeroLang',
        subtitle: 'A small compiled language with an LLVM backend',
        role: 'Compiler Development / C++ & LLVM',
        categoryId: CATEGORIES.OS_DEV.id,
        year: '2025–2026',
        status: 'ACTIVE R&D',
        featured: true,
        link: 'https://aero-lang-web.vercel.app/',
        github: 'https://github.com/GitGuru29',
        stack: ['C++20', 'LLVM IR', 'Lexer / Parser', 'Android NDK', 'AST Lowering'],
        metrics: [
            { label: 'Target', value: 'LLVM IR / Native' },
            { label: 'Runtime', value: 'Zero-GC Deterministic' },
            { label: 'Pipeline', value: 'Lex → AST → SSA IR' },
        ],
        description: 'A small compiled language I’m building from scratch in C++ with an LLVM backend. It has a lexer, recursive-descent parser, AST checks, and early native code generation for Linux and Android.',
        images: [
            '/aerolang/aero-1.png',
            '/aerolang/aero-2.jpg',
            '/aerolang/aero-3.jpg',
            '/aerolang/aero-4.jpg'
        ],
        content: aerolangMd
    },
    {
        id: 'aegislayer',
        title: 'AegisLayer',
        subtitle: 'Android background service with on-device learning',
        role: 'Android Systems / Machine Learning',
        categoryId: CATEGORIES.AI.id,
        year: '2026',
        status: 'SHIPPED',
        featured: true,
        github: 'https://github.com/GitGuru29',
        stack: ['Kotlin', 'Android Internals', 'Zero-Dep ML', 'Coroutines', 'System Services'],
        metrics: [
            { label: 'Footprint', value: '< 8 MB RAM' },
            { label: 'Inference', value: 'On-Device 0-Dep' },
            { label: 'Architecture', value: 'Event-Driven Daemon' },
        ],
        description: 'An Android background service written in Kotlin that watches usage patterns and adjusts some device settings automatically, using a small on-device learning setup with no external ML libraries.',
        images: ['/assets/aegislayer_dashboard.png'],
        content: aegislayerMd
    },
    {
        id: 'bybridge',
        title: 'Bybridge',
        subtitle: 'Control Arch Linux from Android',
        role: 'C++ Daemon / WebSockets / H.264 RTP',
        categoryId: CATEGORIES.LINUX_SYS.id,
        year: '2024–2025',
        status: 'SHIPPED',
        featured: true,
        github: 'https://github.com/GitGuru29',
        stack: ['C++', 'POSIX Sockets', 'WebSockets', 'H.264 RTP', 'Kotlin', 'Biometrics'],
        metrics: [
            { label: 'Transport', value: 'TCP / WS / RTP' },
            { label: 'Telemetry', value: '1Hz /proc Polling' },
            { label: 'Security', value: 'Hardware Biometric' },
        ],
        description: 'A cross-device project for controlling my Arch Linux machine from Android. It includes a C++ daemon, socket communication, screen streaming experiments, and biometric confirmation on the phone.',
        images: [],
        linuxImages: [],
        androidImages: [
            '/bybridge/android-1.png',
            '/bybridge/android-2.png',
            '/bybridge/android-3.png',
            '/bybridge/android-4.png',
            '/bybridge/android-5.png'
        ],
        content: bybridgeMd
    },
    {
        id: 'titanshare',
        title: 'TitanShare',
        subtitle: 'Linux/Android input bridge with mDNS discovery',
        role: 'C++ Systems Integration / Linux',
        categoryId: CATEGORIES.LINUX_SYS.id,
        year: '2025',
        status: 'SHIPPED',
        github: 'https://github.com/GitGuru29',
        stack: ['C++', 'Linux uinput', 'mDNS / Avahi', 'systemd', 'Binary Protocol'],
        metrics: [
            { label: 'Input Layer', value: 'Kernel /dev/uinput' },
            { label: 'Discovery', value: 'Zero-Conf mDNS' },
            { label: 'Latency', value: '< 1.2 ms LAN' },
        ],
        description: 'A Linux/Android bridge that lets an Android device act as a remote input device. The Linux side uses a C++ daemon, uinput, mDNS discovery, and systemd.',
        images: [],
        content: titanshareMd
    },
    {
        id: 'market-regime-intelligence',
        title: 'Market Regime Intelligence',
        subtitle: 'Crypto market regime classifier and strategy tests',
        role: 'Quantitative Researcher / Python & PySpark',
        categoryId: CATEGORIES.AI.id,
        year: '2026',
        status: 'SHIPPED',
        github: 'https://github.com/GitGuru29',
        stack: ['Python', 'PySpark', 'Quantitative ML', 'Regime Classification', 'Risk Engine'],
        metrics: [
            { label: 'Pipeline', value: 'Distributed PySpark' },
            { label: 'Model', value: 'Multi-Factor HMM/ML' },
            { label: 'Execution', value: 'Risk-Adaptive' },
        ],
        description: 'A Python project that classifies crypto market conditions and tests risk-aware trading strategies using PySpark and quantitative features.',
        images: [],
        content: marketRegimeMd
    },
    {
        id: 'autogpuswitcher',
        title: 'AutoGpuSwitcher',
        subtitle: 'Automatic GPU switching for Arch Linux',
        role: 'Linux Systems Programming',
        categoryId: CATEGORIES.LINUX_SYS.id,
        year: '2024',
        status: 'SHIPPED',
        github: 'https://github.com/GitGuru29',
        stack: ['Bash', 'ELF Analysis', 'Arch Linux', 'pacman Hooks', 'PRIME / DRM'],
        metrics: [
            { label: 'Detection', value: 'ELF Symbol Inspection' },
            { label: 'Trigger', value: 'Pacman Transaction Hook' },
            { label: 'Overhead', value: '0% Runtime Daemon' },
        ],
        description: 'An Arch Linux helper that automatically switches GPUs for selected apps. It uses pacman hooks and ELF checks so I don’t have to remember prime-run.',
        images: [],
        content: autogpuswitcherMd
    },
    {
        id: 'neonmonitor',
        title: 'NeonMonitor CLI',
        subtitle: 'A small Linux process monitor in C++',
        role: 'Linux / C++ System Processing',
        categoryId: CATEGORIES.LINUX_SYS.id,
        year: '2024',
        status: 'SHIPPED',
        github: 'https://github.com/GitGuru29',
        stack: ['C++17', 'Linux /proc', 'ncurses TUI', 'POSIX Signals', 'VmRSS'],
        metrics: [
            { label: 'Data Source', value: 'Raw /proc/stat' },
            { label: 'CPU Overhead', value: '< 0.3% Core' },
            { label: 'Interface', value: 'Zero-Alloc TUI' },
        ],
        description: 'A lightweight C++ terminal tool that shows Linux process, CPU, and memory info by reading directly from /proc.',
        images: [],
        content: neonmonitorMd
    },
    {
        id: 'titanshare-android',
        title: 'TitanShare (Android)',
        subtitle: 'Android companion app for TitanShare',
        role: 'Android / Network Programming',
        categoryId: CATEGORIES.ANDROID_SYS.id,
        year: '2025',
        status: 'SHIPPED',
        github: 'https://github.com/GitGuru29',
        stack: ['Kotlin', 'NSD / mDNS', 'Custom Binary Stream', 'Jetpack Compose', 'Coroutines'],
        metrics: [
            { label: 'Protocol', value: 'Packed Binary Frames' },
            { label: 'Discovery', value: 'Android NSD mDNS' },
            { label: 'Frame Rate', value: '120Hz Touch Poll' },
        ],
        description: 'The Android companion app for TitanShare. It finds the Linux machine on the local network and sends input/control data over a custom binary protocol.',
        images: [],
        content: titanshareAndroidMd
    },
    {
        id: 'gamemodex',
        title: 'GameModeX Controller',
        subtitle: 'Android game overlay and performance controls',
        role: 'Android / Performance Optimization',
        categoryId: CATEGORIES.ANDROID_SYS.id,
        year: '2024',
        status: 'SHIPPED',
        stack: ['Kotlin', 'WindowManager', 'UsageStatsManager', 'Hardware Overlays', 'Android SDK'],
        metrics: [
            { label: 'Detection', value: 'Foreground Package Poll' },
            { label: 'UI Layer', value: 'System Hardware Overlay' },
        ],
        description: 'An Android app that detects when a game is running and shows a small overlay with quick performance controls.',
        images: [],
        content: ''
    },
    {
        id: 'lankasmartmart',
        title: 'LankaSmartMart',
        subtitle: 'E-commerce Android app with Jetpack Compose',
        role: 'Android / Jetpack Compose & ML Kit',
        categoryId: CATEGORIES.ANDROID_SYS.id,
        year: '2024',
        status: 'SHIPPED',
        stack: ['Kotlin', 'Jetpack Compose', 'Google ML Kit', 'Firebase', 'Google Maps SDK'],
        metrics: [
            { label: 'UI Toolkit', value: '100% Jetpack Compose' },
            { label: 'Vision', value: 'ML Kit Card OCR' },
        ],
        description: 'A modern, secure E-Commerce Android application built with Jetpack Compose and Firebase featuring on-device ML Kit Card Scanning and real-time geolocation.',
        images: [],
        content: ''
    },
    {
        id: 'gesture-interaction-system',
        title: 'Sensor Interaction Engine',
        subtitle: 'Touchless media controls using phone sensors',
        role: 'Android / Hardware sensors',
        categoryId: CATEGORIES.ANDROID_SYS.id,
        year: '2024',
        status: 'EXPERIMENTAL',
        stack: ['Kotlin', 'SensorManager', 'CameraX Vision', 'Background Service', 'MediaSession'],
        metrics: [
            { label: 'Inputs', value: 'Proximity + camera' },
            { label: 'Mode', value: 'Touchless controls' },
        ],
        description: 'An experimental Android app that controls media using proximity sensor and camera-based gestures.',
        images: [],
        content: ''
    }
];

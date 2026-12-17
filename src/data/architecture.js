import {
    Activity, AppWindow, ArrowDownToLine, Binary, Boxes, BrainCircuit, Camera, Code2, Cpu,
    CreditCard, Database, FileCode2, FileText, Gamepad2, GitPullRequest, HardDrive, Layers,
    ListChecks, Lock, MessageSquare, Monitor, MousePointer2, Network, Package, PanelTop,
    Play, Radio, RefreshCw, ScanLine, Server, Settings, ShieldCheck, ShoppingBag, Smartphone,
    Terminal, Touchpad, TrendingUp, Wifi,
} from 'lucide-react';

// Each diagram follows one concrete task through the parts of the system it touches.
export const architecture = {
    archtitan: {
        title: 'Recovering from a broken update',
        steps: [
            [Package, 'Update hook', 'When pacman starts an update, a hook runs before any packages change.'],
            [HardDrive, 'Snapshot', 'Btrfs saves the current filesystem state so there’s a working version to boot if the update fails.'],
            [RefreshCw, 'Upgrade', 'Pacman applies the package changes. If the new system boots normally, the snapshot stays available as a fallback.'],
            [Monitor, 'Recovery', 'If the new system won’t start, I select the earlier snapshot from the GRUB boot menu.'],
        ],
    },
    aerolang: {
        title: 'From AeroLang source to an Android app',
        steps: [
            [FileCode2, 'Source', 'A developer writes an activity in an .aero file. This build runs on a development machine. The web playground simulates execution.'],
            [Boxes, 'Syntax tree', 'The compiler parses the source into a tree so it can check types and follow the structure of the program.'],
            [Code2, 'C++ output', 'The compiler translates the checked program into C++ that can call Android APIs through the runtime.'],
            [Smartphone, 'Android app', 'The Android NDK compiles the generated code. The build tools package the native library into an APK.'],
        ],
    },
    aerodrop: {
        title: 'Sending a file from Android to Mac',
        steps: [
            [Smartphone, 'Android', 'The Android app advertises its presence on the local Wi-Fi network.'],
            [Radio, 'Discovery', 'The Mac finds the phone through Bonjour. Neither device needs a manually entered IP address.'],
            [Lock, 'TLS 1.3', 'The apps transfer the file over an encrypted local connection. The file stays on the network shared by the two devices.'],
            [ArrowDownToLine, 'Mac receiver', 'The Swift menu bar app receives the file. This is the direction I’ve tested successfully.'],
        ],
    },
    coreai: {
        title: 'Streaming a local model’s reply',
        steps: [
            [MessageSquare, 'Mac client', 'The SwiftUI app sends the message and model choice to /chat/stream on the Linux machine.'],
            [Server, 'FastAPI', 'The API checks that the selected model is installed and limits how many requests can wait for the machine.'],
            [BrainCircuit, 'Ollama', 'Ollama runs the model locally. It starts returning pieces of text while it generates the rest of the answer.'],
            [Activity, 'Live reply', 'FastAPI sends each piece as a server-sent event. The Mac app appends it to the answer so the reader can start immediately.'],
        ],
    },
    titanshare: {
        title: 'How a swipe moves the Linux cursor',
        steps: [
            [Radio, 'Pairing', 'The Linux service announces itself over mDNS. The phone finds it and the user confirms the connection with a six-digit PIN.'],
            [Touchpad, 'Touchpad', 'The Kotlin app adds up small changes in finger position to get the horizontal and vertical distance of a swipe.'],
            [Wifi, 'TCP link', 'Android sends those distances over the local network to the C++ service on the paired Linux machine.'],
            [MousePointer2, 'Cursor', 'The service feeds relative motion into Linux through uinput. Lifting a finger and touching down again leaves the cursor in place.'],
        ],
    },
    registration: {
        title: 'How a sign-up reaches the class list',
        steps: [
            [PanelTop, 'Web form', 'A parent enters a name and phone number in the React form. The public page can submit a record without reading the class list.'],
            [ListChecks, 'Formatting', 'The form strips spaces and replaces a local leading zero with +94. Two ways of typing the same number now produce one value.'],
            [Database, 'Supabase', 'A unique index on the formatted number prevents a second registration even when two requests arrive at the same time.'],
            [ShieldCheck, 'Teacher view', 'Row-level security checks the signed-in account against the administrator list before the dashboard can read registrations.'],
        ],
    },
    repopulse: {
        title: 'From pull request to health report',
        steps: [
            [GitPullRequest, 'Pull request', 'A pull request starts the GitHub Action in the repository being reviewed.'],
            [Network, 'Data lookup', 'The analyzer reuses recent results from a short-lived cache. Network requests have timeouts and increasing delays between retries.'],
            [Activity, 'Analysis', 'The analyzer looks at dependencies, issue history and how contributions are distributed across maintainers.'],
            [FileText, 'Report', 'The action posts a Markdown report in the pull request discussion so reviewers can read it alongside the proposed changes.'],
        ],
    },
    belidi: {
        title: 'Loading the store catalog',
        steps: [
            [ShoppingBag, 'Storefront', 'A shopper opens the catalog in the Flutter app.'],
            [Server, 'Catalog API', 'The app requests product data through a REST API. The store can change its catalog independently of app releases.'],
            [Smartphone, 'Product list', 'Flutter renders the returned products in the mobile browsing view.'],
        ],
    },
    aegislayer: {
        title: 'Learning usage patterns on Android',
        steps: [
            [Radio, 'Events', 'A Kotlin background service listens for Android system events that signal changes in device use.'],
            [BrainCircuit, 'Local model', 'The service updates a small model of usage patterns directly on the phone.'],
            [Settings, 'Settings', 'The app uses those patterns to adjust device settings, even while the phone is offline.'],
        ],
    },
    'market-regime-intelligence': {
        title: 'Comparing strategies across market conditions',
        steps: [
            [Database, 'History', 'The Python pipeline uses historical crypto market data to compare periods with different price behavior.'],
            [TrendingUp, 'Signals', 'Momentum, volatility and trend strength describe how prices moved during each period.'],
            [Layers, 'Regimes', 'The classifier labels periods with conditions such as a sustained trend, a range or a sudden shock.'],
            [Activity, 'Backtests', 'Grouping historical tests by those labels lets me compare how the same strategy behaved in each condition.'],
        ],
    },
    autogpuswitcher: {
        title: 'Finding apps that could use a dedicated GPU',
        steps: [
            [Package, 'Install hook', 'A pacman hook starts detection when packages change on the Arch Linux laptop.'],
            [Binary, 'ELF scan', 'The script checks installed binaries for links to graphics libraries such as Vulkan or OpenGL.'],
            [Cpu, 'Registry', 'The script records likely GPU candidates for the launcher. It can then exit until the next package change.'],
        ],
    },
    neonmonitor: {
        title: 'Turning Linux counters into CPU usage',
        steps: [
            [Cpu, 'CPU time', 'Linux records cumulative working and idle CPU time in /proc/stat. The C++ collector reads those counters.'],
            [Activity, 'Sampling', 'Comparing two readings gives the time spent working and the total time that elapsed between samples.'],
            [Terminal, 'Terminal', 'The ncurses interface shows the working share of that interval as CPU usage alongside memory and process information.'],
        ],
    },
    gamemodex: {
        title: 'Showing controls when a game starts',
        steps: [
            [AppWindow, 'Active app', 'The Android service checks which app is in the foreground using usage statistics.'],
            [Gamepad2, 'Game check', 'The service determines whether the active app is a game that should receive the performance controls.'],
            [Layers, 'Overlay', 'Android’s WindowManager places the controls above the game so the player can adjust settings while playing.'],
        ],
    },
    lankasmartmart: {
        title: 'Reading card details on the phone',
        steps: [
            [Camera, 'Camera', 'The shopper captures a card image to reduce the amount of information they need to type.'],
            [ScanLine, 'Text scan', 'ML Kit recognizes text in the camera image on the Android device.'],
            [CreditCard, 'Card form', 'The Compose form uses the recognized details to help the shopper complete the card fields.'],
        ],
    },
    'gesture-interaction-system': {
        title: 'Controlling playback without touching the screen',
        steps: [
            [Camera, 'Input', 'The experiment accepts either a near-or-far reading from the proximity sensor or a camera gesture through CameraX.'],
            [Settings, 'Mapping', 'The app maps the detected input to a playback command. Both input methods share the same media controls.'],
            [Play, 'Playback', 'Android’s MediaSession interface passes the command to the media player.'],
        ],
    },
};

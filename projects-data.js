/**
 * Single Source of Truth for Rahul Jamba's Portfolio Data, Projects & Architecture Nodes.
 * Strictly factual — derived directly from supplied career & technical history.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Rahul Jamba",
    title: "Senior iOS Developer | Swift | SwiftUI | UIKit | Objective-C | Mobile Application Architecture",
    experience: "11+ Years in Mobile Application Development",
    location: "Bengaluru, India",
    education: "Bachelor of Computer Applications (BCA), SSM College, Dinanagar, 2013",
    email: "rahuljamba.exe@gmail.com",
    whatsappDisplay: "+919988542426",
    whatsappUrl: "https://wa.me/919988542426",
    linkedinUrl: "https://www.linkedin.com/in/rahuljamba",
    pinterestUrl: "https://www.pinterest.com/rahuljamba/",
    pinterestHandle: "@rahuljamba",
    youtubeDisplayName: "Code Psychiatrist",
    youtubeHandle: "@codepsychiatrist1128",
    youtubeUrl: "https://www.youtube.com/@codepsychiatrist1128/videos",
    youtubeChannelUrl: "https://www.youtube.com/@codepsychiatrist1128",
    youtubeSubscribeUrl: "https://www.youtube.com/@codepsychiatrist1128?sub_confirmation=1",
    youtubeAvatar: "./assets/youtube/channel-avatar.jpg",
    youtubeSubscribers: "436 subscribers",
    youtubeDescription:
      "Hi Programmer, My name is Rahul Jamba, I am mobile application programmer. I will create and upload demo code in iOS and Swift here. Using the programming language like objective c, latest swift language, SwiftUI.",
    profilePhoto: "./assets/profile/rahul-jamba-cutout.png",
    githubUrl: "https://github.com/rahuljamba",
  },

  /**
   * Optional YouTube Video Embeds:
   * Add actual YouTube video IDs (e.g. { id: "VIDEO_ID", topic: "SwiftUI & BLE" }) to render inline players.
   * Left empty by default so no video titles or statistics are fabricated.
   */
  youtubeVideos: [
    {
      id: "FdArkjnac9k",
      rank: 1,
      title: "SWIFTUI Neumorphic Design Inspired Radio Buttons #swiftuitutorial #speedcode",
      views: "620 views",
      duration: "7:29",
      thumbnail: "./assets/youtube/video-FdArkjnac9k.jpg",
      url: "https://www.youtube.com/watch?v=FdArkjnac9k",
      description: "SWIFTUI Alignment Tab Bar Button Animation View — building soft neumorphic radio controls in pure SwiftUI."
    },
    {
      id: "QHwP9vbOhPY",
      rank: 2,
      title: "Flicker Loading Animation in SwiftUI || MatchedGeometryEffect",
      views: "444 views",
      duration: "5:50",
      thumbnail: "./assets/youtube/video-QHwP9vbOhPY.jpg",
      url: "https://www.youtube.com/watch?v=QHwP9vbOhPY",
      description: "#neumorphism #swiftui #swiftuitutorial #swiftlover — fluid shimmer & MatchedGeometryEffect state transitions."
    },
    {
      id: "14rUe_8v3HY",
      rank: 3,
      title: "SWIFTUI Cel-Fi Search Animation View #speedcode #swiftuitutorial",
      views: "418 views",
      duration: "5:03",
      thumbnail: "./assets/youtube/video-14rUe_8v3HY.jpg",
      url: "https://www.youtube.com/watch?v=14rUe_8v3HY",
      description: "SwiftUI Flicker Loading Animation View — radar-style device discovery ripple animation in SwiftUI."
    },
    {
      id: "aQ4lid4-Kyc",
      rank: 4,
      title: "SWIFTUI Moon Circle Animation View Using Advanced Geometryreader",
      views: "317 views",
      duration: "12:29",
      thumbnail: "./assets/youtube/video-aQ4lid4-Kyc.jpg",
      url: "https://www.youtube.com/watch?v=aQ4lid4-Kyc",
      description: "SwiftUI Flicker Loading Animation View — custom circular GeometryReader layout & kinetic curves."
    }
  ],

  iosApps: [
    {
      id: "savva",
      caseStudyId: "savva-ai",
      featured: true,
      order: "01",
      name: "Savva.ai",
      storeTitle: "Savva - Health SuperApp",
      publisher: "Vircode, Inc.",
      version: "v2.0.1",
      category: "AI / Healthcare / Productivity",
      appStoreUrl: "https://apps.apple.com/us/app/savva-health-superapp/id6749958462?uo=4",
      icon: "./assets/apps/savva/icon/savva-icon.jpg",
      orientation: "portrait",
      screenshots: [
        "./assets/apps/savva/screenshots/savva-screen-1.jpg",
        "./assets/apps/savva/screenshots/savva-screen-2.jpg",
        "./assets/apps/savva/screenshots/savva-screen-3.jpg",
        "./assets/apps/savva/screenshots/savva-screen-4.jpg",
        "./assets/apps/savva/screenshots/savva-screen-5.jpg",
        "./assets/apps/savva/screenshots/savva-screen-6.jpg"
      ],
      description:
        "AI-first personal Health SuperApp combining cloud + privacy-preserving local on-device LLM inference with HealthKit, medical record ingestion, nutrition, and biomarker analytics.",
      techStack: ["SwiftUI", "SwiftData", "C++", "llama.cpp", "Local LLM Integration", "HealthKit", "Metal"],
      contributions: [
        "Engineered native Swift/C++ interoperability bridging llama.cpp with SwiftUI views for offline/on-device Qwen inference.",
        "Architected encrypted SwiftData persistence for longitudinally structured labs, vitals, nutrition, and clinical context.",
        "Built adaptive inference routing between local quantization models and cloud health reasoning pipelines."
      ]
    },
    {
      id: "suvich",
      caseStudyId: "suvich-astrology",
      featured: false,
      order: "02",
      name: "Suvich (The Real Astrologer)",
      storeTitle: "Suvich - Talk to Astrologers",
      publisher: "Techzuke Online Services Private Limited",
      version: "v4.9",
      category: "Astrology / Live Streaming",
      appStoreUrl: "https://apps.apple.com/in/app/suvich-talk-to-astrologers/id1616328951?uo=4",
      icon: "./assets/apps/suvich/icon/suvich-icon.jpg",
      orientation: "portrait",
      screenshots: [
        "./assets/apps/suvich/screenshots/suvich-screen-1.jpg",
        "./assets/apps/suvich/screenshots/suvich-screen-2.jpg",
        "./assets/apps/suvich/screenshots/suvich-screen-3.jpg",
        "./assets/apps/suvich/screenshots/suvich-screen-4.jpg"
      ],
      description:
        "High-concurrency interactive consultation and live-streaming astrology platform featuring real-time astrologer discovery, live video/audio sessions, per-minute wallet billing, and instant chat.",
      techStack: ["Swift", "UIKit / SwiftUI", "Live Video & Audio Streaming", "Socket Real-Time Chat", "In-App Wallet"],
      contributions: [
        "Built low-latency live streaming & one-on-one session experiences supporting smooth call handover and interactive overlays.",
        "Implemented real-time availability, queue management, and session timer synchronization for active consultations.",
        "Optimized scroll performance and responsive consultation feeds for high daily active concurrency."
      ]
    },
    {
      id: "wini",
      caseStudyId: "winni-ecommerce",
      featured: false,
      order: "03",
      name: "Wini Cake App",
      storeTitle: "Winni - Cakes, Flowers & Gifts",
      publisher: "Dhawala Online Solutions Private Limited",
      version: "v2.41.2",
      category: "E-commerce / Online Cake Ordering",
      appStoreUrl: "https://apps.apple.com/in/app/winni-cakes-flowers-gifts/id1080301515?uo=4",
      icon: "./assets/apps/wini/icon/wini-icon.jpg",
      orientation: "portrait",
      screenshots: [
        "./assets/apps/wini/screenshots/wini-screen-1.jpg",
        "./assets/apps/wini/screenshots/wini-screen-2.jpg",
        "./assets/apps/wini/screenshots/wini-screen-3.jpg",
        "./assets/apps/wini/screenshots/wini-screen-4.jpg",
        "./assets/apps/wini/screenshots/wini-screen-5.jpg",
        "./assets/apps/wini/screenshots/wini-screen-6.jpg"
      ],
      description:
        "Full-scale nationwide e-commerce platform for same-day cake, flower, and gift delivery with pin-code slot scheduling, rich product customization, and streamlined checkout.",
      techStack: ["Swift", "CoreData", "REST APIs", "Payment Gateways", "Push Notifications", "Order Tracking"],
      contributions: [
        "Developed catalog browsing, variant selection (weight, flavor, eggless filters), and city/pincode delivery slot engines.",
        "Engineered high-conversion cart, coupon, and multi-gateway payment flows with resilient offline cart recovery.",
        "Built live order lifecycle status updates and deep-linked promotional navigation across holiday peak traffic."
      ]
    },
    {
      id: "zump",
      caseStudyId: "zump-taxi",
      featured: false,
      order: "04",
      name: "Zump",
      storeTitle: "ZUMP - (Rapido Ride)",
      publisher: "Zump Technologies Inc.",
      version: "v2.3.17",
      category: "Taxi / Ride-Hailing",
      appStoreUrl: "https://apps.apple.com/ca/app/zump-rapido-ride/id6477778380?uo=4",
      icon: "./assets/apps/zump/icon/zump-icon.jpg",
      orientation: "landscape",
      screenshots: [
        "./assets/apps/zump/screenshots/zump-screen-1.png",
        "./assets/apps/zump/screenshots/zump-screen-2.png",
        "./assets/apps/zump/screenshots/zump-screen-3.png",
        "./assets/apps/zump/screenshots/zump-screen-4.png"
      ],
      description:
        "Modern passenger ride-hailing application delivering fast pickup/destination search, fare estimation, live driver dispatch, and real-time route tracking.",
      techStack: ["Swift", "MapKit", "CoreLocation", "Real-Time Socket Tracking", "Polyline Routing"],
      contributions: [
        "Built passenger booking workflows with autocomplete pickup selection, ride tier pricing, and ETA calculation.",
        "Implemented MapKit overlays, smooth animated vehicle bearing updates, and live trip-state transitions.",
        "Engineered background location reliability and socket reconnection guards during urban cellular handoffs."
      ]
    }
  ],

  savvaAndroid: {
    name: "Savva.ai – Android Application",
    storeTitle: "Savva: Health SuperApp",
    packageId: "com.savva.android",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.savva.android",
    icon: "./assets/apps/savva-android/icon/savva-android-icon.png",
    screenshots: [
      "./assets/apps/savva-android/screenshots/savva-android-screen-1.webp",
      "./assets/apps/savva-android/screenshots/savva-android-screen-2.webp",
      "./assets/apps/savva-android/screenshots/savva-android-screen-3.webp",
      "./assets/apps/savva-android/screenshots/savva-android-screen-4.webp",
      "./assets/apps/savva-android/screenshots/savva-android-screen-5.webp",
      "./assets/apps/savva-android/screenshots/savva-android-screen-6.webp",
      "./assets/apps/savva-android/screenshots/savva-android-screen-7.webp"
    ],
    description:
      "Native Android implementation of Savva.ai engineered with Kotlin, Jetpack Compose, JNI, C++, llama.cpp, Room Database, and Google Play Asset Delivery — NOT a WebView or hybrid wrapper — delivering true cross-platform on-device health AI.",
    techStack: [
      "Kotlin",
      "Android Studio",
      "Jetpack Compose",
      "JNI",
      "C++",
      "llama.cpp",
      "Room Database",
      "Play Asset Delivery"
    ],
    contributions: [
      "Integrated the native C++ llama.cpp inference framework directly into the Android NDK build pipeline.",
      "Engineered low-overhead JNI bridges between Kotlin coroutine view models and native C++ inference sessions.",
      "Enabled on-device execution of quantized Qwen and compact health language models with streaming token callbacks.",
      "Built declarative Jetpack Compose UI screens for conversational AI health insights and biomarker dashboards.",
      "Implemented local structured persistence using Room Database with reactive Flow queries.",
      "Configured dynamic AI model resource delivery and lifecycle caching via Google Play Asset Delivery."
    ],
    platformComparison: {
      ios: ["SwiftUI", "Swift / C++ Interop", "llama.cpp", "SwiftData"],
      android: ["Jetpack Compose", "Kotlin / JNI", "C++ llama.cpp", "Room Database"]
    }
  },


  pinterestCards: [
    {
      label: "iOS UI & SwiftUI Visual Craft",
      caption: "Neumorphic controls, smooth transitions, and custom mobile interface compositions.",
      image: "./assets/youtube/video-FdArkjnac9k.jpg",
      url: "https://www.pinterest.com/rahuljamba/"
    },
    {
      label: "HealthTech & Edge AI Screens",
      caption: "Clean longitudinal health dashboards and on-device conversational AI interfaces.",
      image: "./assets/apps/savva/screenshots/savva-screen-1.jpg",
      url: "https://www.pinterest.com/rahuljamba/"
    },
    {
      label: "Consumer E-Commerce & Gifting UI",
      caption: "Interactive product discovery, variant flows, and checkout visual design.",
      image: "./assets/apps/wini/screenshots/wini-screen-1.jpg",
      url: "https://www.pinterest.com/rahuljamba/"
    },
    {
      label: "Live Streaming & Mobility UX",
      caption: "MapKit route tracking and real-time interactive consultation layouts.",
      image: "./assets/apps/zump/screenshots/zump-screen-1.png",
      url: "https://www.pinterest.com/rahuljamba/"
    }
  ],

  healthcarePipeline: [
    {
      step: "01",
      title: "IoT / Medical Device",
      subtitle: "Physical Telemetry Source",
      protocols: ["Medical Sensors", "Arduino Prototypes", "Asset & Hardware Tags"],
      detail:
        "Connected physiological and environmental hardware endpoints capturing raw telemetry, device states, and unique hardware identifiers.",
    },
    {
      step: "02",
      title: "BLE / NFC",
      subtitle: "Hardware Transport Layer",
      protocols: ["CoreBluetooth", "GATT Services", "CoreNFC", "Hex Payload Parsing"],
      detail:
        "Low-energy peripheral discovery, GATT characteristic subscriptions, NFC tag interrogation, and hexadecimal packet decoding into structured readings.",
    },
    {
      step: "03",
      title: "Native iOS Application",
      subtitle: "Edge Orchestration & Persistence",
      protocols: ["Swift", "SwiftUI", "Swift Concurrency", "SwiftData / Core Data"],
      detail:
        "Resilient iOS edge hub orchestrating peripheral communication, background tasks, offline-first persistence, and encrypted transport.",
    },
    {
      step: "04",
      title: "Python Backend",
      subtitle: "API & Telemetry Infrastructure",
      protocols: ["Python", "FastAPI", "Flask / Django", "MySQL / MongoDB"],
      detail:
        "High-throughput asynchronous REST APIs and persistence pipelines engineered for low-latency synchronization and scalable service integration.",
    },
    {
      step: "05",
      title: "LLM / AI Processing",
      subtitle: "On-Device & Assisted Workflows",
      protocols: ["llama.cpp", "Qwen Models", "Core ML", "Vision / YOLO SDK"],
      detail:
        "Privacy-preserving on-device LLM inference and computer vision pipelines supporting AI-assisted health information workflows without leaking sensitive raw data.",
    },
    {
      step: "06",
      title: "User Interface",
      subtitle: "Real-Time Human Insight",
      protocols: ["SwiftUI", "UIKit", "Jetpack Compose", "Real-Time Metrics"],
      detail:
        "Responsive, accessible mobile interfaces transforming complex hardware telemetry and AI-assisted summaries into clear, actionable workflows.",
    },
  ],

  architecturePillars: [
    {
      id: "mobile-arch",
      label: "Mobile Application Architecture",
      tag: "Core Specialization",
      stack: ["Swift", "SwiftUI", "UIKit", "MVVM", "Clean Architecture", "VIPER", "TCA", "Modular Architecture", "Dependency Injection"],
      summary:
        "Designing scalable multi-module iOS codebases with clear separation of concerns, protocol-driven dependency injection, and predictable state management across SwiftUI and UIKit.",
      blueprint: ["UI Layer (SwiftUI / UIKit)", "State & Domain (MVVM / TCA / VIPER)", "Modular SPM Packages", "DI Container & Protocols"],
    },
    {
      id: "api-backend",
      label: "API & Backend Integration",
      tag: "4+ Years Python",
      stack: ["Python", "FastAPI", "Flask", "Django", "URLSession", "REST API Architecture", "WebSockets", "API Performance Optimization"],
      summary:
        "Building asynchronous Python backend services and resilient mobile networking clients—from low-latency WebSocket streams to optimized REST APIs.",
      blueprint: ["URLSession / WebSocket Client", "Async/Await Transport", "FastAPI / Flask / Django", "Query & Endpoint Profiling"],
    },
    {
      id: "persistence",
      label: "Database & Local Persistence",
      tag: "Offline-First",
      stack: ["Core Data", "SwiftData", "Room Database", "MySQL", "MongoDB"],
      summary:
        "Ensuring dependable app behavior in low-connectivity field environments with structured local stores, background sync, and server-side relational/document databases.",
      blueprint: ["Local Entity Graph (SwiftData / Core Data / Room)", "Conflict-Safe Sync Queue", "MySQL / MongoDB Storage"],
    },
    {
      id: "hardware-comm",
      label: "Hardware Communication",
      tag: "IoT & Embedded",
      stack: ["CoreBluetooth", "BLE", "GATT Communication", "CoreNFC", "NFC", "Arduino Prototyping", "Hexadecimal Data Parsing"],
      summary:
        "Bridging physical sensors, medical devices, and industrial tags with native iOS through deterministic BLE state machines, NFC tag parsing, and Arduino test harnesses.",
      blueprint: ["Physical Tag / Medical Device / Arduino", "BLE GATT / CoreNFC Layer", "Hexadecimal Frame Decoder", "Domain Telemetry Model"],
    },
    {
      id: "ai-integration",
      label: "AI Model Integration",
      tag: "Privacy-First Edge AI",
      stack: ["llama.cpp", "Qwen models", "Core ML", "Vision Framework", "YOLO SDK", "C++ and Swift interoperability", "JNI"],
      summary:
        "Embedding local LLMs and real-time computer vision directly onto mobile hardware using C++/Swift interoperability, Android JNI bridges, and on-demand model delivery.",
      blueprint: ["On-Demand Model Delivery", "C++ / llama.cpp & JNI Runtime", "Core ML / Vision / YOLO", "On-Device Inference UI"],
    },
    {
      id: "performance",
      label: "Performance Optimization",
      tag: "Measured Impact",
      stack: ["Xcode Instruments", "Swift Concurrency", "Combine", "Memory & Scroll Profiling"],
      summary:
        "Eliminating main-thread bottlenecks, optimizing high-frequency WebSocket UI updates, and profiling memory/CPU usage—achieving measurable gains such as 20% scrolling performance improvements.",
      blueprint: ["Xcode Instruments Trace", "Background Actor Isolation", "Diffable / Lazy Rendering", "Verified Frame-Rate & Latency"],
    },
    {
      id: "security-cicd",
      label: "Secure & Scalable Engineering",
      tag: "Delivery & Quality",
      stack: ["XCTest", "CI/CD", "Jenkins", "Fastlane", "Git", "Swift Package Manager", "CocoaPods"],
      summary:
        "Automating reliable release pipelines, enforcing unit test coverage, preserving user privacy with local inference, and mentoring engineering teams on clean Git and SDK workflows.",
      blueprint: ["Modular Git Workflows", "XCTest Verification", "Jenkins + Fastlane CI/CD", "Privacy-Focused Edge Execution"],
    },
  ],

  projects: [
    {
      id: "iot-enterprise-logistics",
      number: "01",
      featured: true,
      filterCategory: "iot",
      title: "IoT Enterprise Logistics & Hardware Manifest",
      company: "Routeware Pvt Ltd",
      role: "Lead iOS & IoT Engineer",
      domain: "IoT / Supply Chain / Hardware Automation",
      duration: "March 2025 – Present",
      appIcon: "./assets/apps/elements/icon/elements-icon.jpg",
      storeTitle: "Elements Mobile",
      appVersion: "v8.6.0",
      appStoreUrl: "https://apps.apple.com/us/app/elements-mobile/id1463581042?uo=4",
      orientation: "portrait",
      previewScreens: [
        "./assets/apps/elements/screenshots/elements-screen-1.png",
        "./assets/apps/elements/screenshots/elements-screen-2.png",
        "./assets/apps/elements/screenshots/elements-screen-3.png",
        "./assets/apps/elements/screenshots/elements-screen-4.png"
      ],
      techStack: [
        "SwiftUI",
        "CoreNFC",
        "CoreBluetooth",
        "Arduino IDE",
        "Python",
        "REST APIs",
        "Swift Concurrency",
      ],
      summary:
        "An enterprise-grade smart logistics and hardware ecosystem designed to scan physical assets through NFC and BLE technologies and automate manifest workflows.",
      description:
        "An enterprise-grade smart logistics and hardware ecosystem designed to scan physical assets through NFC and BLE technologies and automate manifest workflows across field operations.",
      contributions: [
        "Architected NFC and BLE scanning layers.",
        "Extracted unique identifiers from physical hardware tags.",
        "Worked with Arduino modules for hardware simulation and tag payload testing.",
        "Developed and optimized asynchronous Python APIs.",
        "Investigated backend performance bottlenecks.",
        "Used Xcode Instruments for performance profiling.",
        "Optimized background processing and mobile hardware interactions.",
      ],
      architectureFlow: [
        "Physical Asset Tags (NFC / BLE) & Arduino Test Modules",
        "CoreNFC & CoreBluetooth Scanning Layer (Swift Concurrency)",
        "Unique Identifier Extraction & Background Manifest Sync",
        "Asynchronous Python REST APIs & Bottleneck Optimization",
        "SwiftUI Enterprise Manifest Interface",
      ],
      highlightLabel: "Hardware-to-Cloud Asset Automation",
    },
    {
      id: "savva-ai",
      number: "02",
      featured: true,
      filterCategory: "ai",
      title: "Savva.ai (AI & Cross-Platform Integration)",
      company: "Remunance Services",
      role: "Senior Mobile Architect",
      domain: "Generative AI / Healthcare / Computer Vision / Productivity",
      duration: "April 2025 – December 2025",
      appIcon: "./assets/apps/savva/icon/savva-icon.jpg",
      appStoreUrl: "https://apps.apple.com/us/app/savva-health-superapp/id6749958462?uo=4",
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.savva.android",
      orientation: "portrait",
      previewScreens: [
        "./assets/apps/savva/screenshots/savva-screen-1.jpg",
        "./assets/apps/savva/screenshots/savva-screen-2.jpg",
        "./assets/apps/savva/screenshots/savva-screen-3.jpg"
      ],
      techStack: [
        "SwiftUI",
        "SwiftData",
        "C++",
        "llama.cpp",
        "Kotlin",
        "Android Studio",
        "Jetpack Compose",
        "JNI",
        "Room Database",
      ],
      summary:
        "An AI-driven mobile platform bringing privacy-focused local LLM inference and real-time vision processing directly to iOS and Android devices.",
      description:
        "An AI-driven mobile platform bringing local LLM inference and real-time vision processing to mobile devices, emphasizing privacy-focused on-device AI processing without mandatory cloud dependency.",
      contributions: [
        "Integrated llama.cpp-based local LLM execution.",
        "Worked with Qwen and other supported language models.",
        "Integrated C++ AI infrastructure into iOS and Android.",
        "Implemented Swift/C++ interoperability and JNI integration.",
        "Developed native iOS interfaces using SwiftUI.",
        "Developed Android interfaces using Jetpack Compose.",
        "Designed local persistence using SwiftData and Room Database.",
        "Implemented on-demand AI model resource delivery.",
      ],
      architectureFlow: [
        "On-Demand AI Model Resource Delivery (Qwen & Supported LLMs)",
        "Shared C++ AI Infrastructure & llama.cpp Runtime",
        "Swift/C++ Interop (iOS) & JNI Bridge (Android)",
        "SwiftData & Room Database Local Persistence",
        "SwiftUI & Jetpack Compose Privacy-First Interfaces",
      ],
      highlightLabel: "Privacy-Focused On-Device AI Processing",
    },
    {
      id: "omron-health-iot",
      number: "03",
      featured: true,
      filterCategory: "iot",
      title: "OMRON Health IoT",
      company: "Firminiq Systems (OMRON Client)",
      role: "iOS & BLE Integration Engineer",
      domain: "Healthcare / Medical Devices / IoT",
      duration: "March 2020 – June 2020",
      appIcon: "./assets/apps/omron/icon/omron-icon.jpg",
      storeTitle: "OMRON connect US/CAN/EMEA",
      appVersion: "v2026.11.26",
      appStoreUrl: "https://apps.apple.com/us/app/omron-connect-us-can-emea/id1166317885?uo=4",
      orientation: "portrait",
      previewScreens: [
        "./assets/apps/omron/screenshots/omron-screen-1.png",
        "./assets/apps/omron/screenshots/omron-screen-2.png",
        "./assets/apps/omron/screenshots/omron-screen-3.png",
        "./assets/apps/omron/screenshots/omron-screen-4.png"
      ],
      techStack: ["Swift", "CoreBluetooth", "BLE", "Hex Data Parsing"],
      summary:
        "A medical device integration application communicating with healthcare hardware devices over Bluetooth Low Energy with hexadecimal payload decoding.",
      description:
        "A medical device integration application that communicates with healthcare hardware devices using Bluetooth Low Energy to surface real-time health metrics.",
      contributions: [
        "Developed BLE communication layers.",
        "Integrated medical hardware with iOS applications.",
        "Parsed hexadecimal device payloads.",
        "Converted received device information into meaningful mobile metrics.",
        "Worked on real-time health metric monitoring.",
      ],
      architectureFlow: [
        "OMRON Medical Hardware Device",
        "CoreBluetooth GATT Peripheral Session",
        "Hexadecimal Payload Parser",
        "Structured Health Metric Decoder",
        "Real-Time iOS Health Metric Monitoring",
      ],
      highlightLabel: "BLE Medical Device Telemetry",
    },
    {
      id: "koinbx-crypto-trading",
      number: "04",
      featured: true,
      filterCategory: "fintech-enterprise",
      title: "KoinBX Crypto Trading",
      company: "KoinBX (Kooz Technology)",
      role: "Senior iOS Architecture Engineer",
      domain: "Fintech / Cryptocurrency",
      duration: "July 2024 – November 2024",
      appIcon: "./assets/apps/koinbx/icon/koinbx-icon.jpg",
      storeTitle: "KoinBX",
      appVersion: "v4.2.11",
      appStoreUrl: "https://apps.apple.com/in/app/koinbx/id1567360326?uo=4",
      orientation: "portrait",
      previewScreens: [
        "./assets/apps/koinbx/screenshots/koinbx-screen-1.png",
        "./assets/apps/koinbx/screenshots/koinbx-screen-2.png",
        "./assets/apps/koinbx/screenshots/koinbx-screen-3.png",
        "./assets/apps/koinbx/screenshots/koinbx-screen-4.png"
      ],
      techStack: ["Swift", "WebSockets", "Xcode Instruments"],
      summary:
        "A high-frequency cryptocurrency trading application featuring real-time WebSocket market streams and a 20% scrolling performance improvement.",
      description:
        "A cryptocurrency trading application providing real-time market data and high-frequency trading interfaces engineered for fluid responsiveness under rapid price updates.",
      contributions: [
        "Led end-to-end iOS development.",
        "Implemented real-time WebSocket data handling.",
        "Optimized live market updates.",
        "Improved scrolling performance by 20% using Xcode Instruments.",
      ],
      architectureFlow: [
        "Live Exchange WebSocket Streams",
        "High-Frequency Market Data Pipeline",
        "Xcode Instruments Profiling & Main-Thread Optimization",
        "High-Responsiveness Order Book & Trading UI (+20% Scroll Perf)",
      ],
      highlightLabel: "20% Faster Scrolling via Xcode Instruments",
    },
    {
      id: "salescam-enterprise",
      number: "05",
      featured: false,
      filterCategory: "fintech-enterprise",
      title: "SalesCAM Enterprise Solution",
      company: "Apolis",
      role: "Senior iOS Engineer / Trainer",
      domain: "Sales / CRM",
      duration: "November 2022 – April 2024",
      appIcon: "./assets/apps/salescam/icon/salescam-icon.jpg",
      storeTitle: "SalesCAM",
      appVersion: "v17.0",
      appStoreUrl: "https://apps.apple.com/in/app/salescam/id1488716295?uo=4",
      orientation: "portrait",
      previewScreens: [
        "./assets/apps/salescam/screenshots/salescam-screen-1.png",
        "./assets/apps/salescam/screenshots/salescam-screen-2.png",
        "./assets/apps/salescam/screenshots/salescam-screen-3.png",
        "./assets/apps/salescam/screenshots/salescam-screen-4.png"
      ],
      techStack: ["UIKit", "Swift", "Core Data", "Swift Package Manager", "XCTest"],
      summary:
        "An enterprise camera and sales reporting application engineered for offline-first reliability in low-network field environments.",
      description:
        "An enterprise camera and sales reporting application with offline-first capabilities, paired with engineering team mentorship on SDK fundamentals and Git workflows.",
      contributions: [
        "Designed local persistence using Core Data.",
        "Implemented offline-first application workflows.",
        "Improved application reliability in low-network environments.",
        "Mentored more than five junior developers.",
        "Guided developers on SDK fundamentals and Git workflows.",
      ],
      architectureFlow: [
        "Enterprise Camera Capture & Field Reporting UI (UIKit / Swift)",
        "Core Data Offline-First Persistence Engine",
        "Resilient Low-Network Sync & XCTest Suite",
        "Modular SDK Distribution via Swift Package Manager",
      ],
      highlightLabel: "Offline-First CRM & Team Mentorship (5+ Devs)",
    },
    {
      id: "suvich-astrology",
      number: "06",
      featured: false,
      filterCategory: "consumer",
      title: "Suvich – The Real Astrologer",
      company: "Dhawala Online Solutions",
      role: "iOS Developer",
      domain: "Astrology / Live Video & Interactive Consumer Tech",
      duration: "July 2020 – November 2021",
      appIcon: "./assets/apps/suvich/icon/suvich-icon.jpg",
      appStoreUrl: "https://apps.apple.com/in/app/suvich-talk-to-astrologers/id1616328951?uo=4",
      orientation: "portrait",
      previewScreens: [
        "./assets/apps/suvich/screenshots/suvich-screen-1.jpg",
        "./assets/apps/suvich/screenshots/suvich-screen-2.jpg",
        "./assets/apps/suvich/screenshots/suvich-screen-3.jpg"
      ],
      techStack: ["Swift", "Live Streaming SDKs"],
      summary:
        "An interactive astrology platform featuring live video streaming and real-time video communication capabilities.",
      description:
        "A dedicated astrology consumer application integrating live streaming and video communication capabilities for interactive user sessions.",
      contributions: [
        "Developed an astrology platform.",
        "Integrated live streaming and video communication capabilities.",
        "Worked on interactive user experiences.",
      ],
      architectureFlow: [
        "Interactive Astrology Session Directory",
        "Live Streaming & Video Communication SDK",
        "Real-Time Audio/Video Session Controls",
        "Native Swift Consumer Experience",
      ],
      highlightLabel: "Live Streaming & Video Consultation",
    },
    {
      id: "winni-ecommerce",
      number: "07",
      featured: false,
      filterCategory: "consumer",
      title: "Wini Cake App",
      company: "Dhawala Online Solutions",
      role: "iOS Developer",
      domain: "E-commerce / Online Cake Ordering & Delivery",
      duration: "July 2020 – November 2021",
      appIcon: "./assets/apps/wini/icon/wini-icon.jpg",
      appStoreUrl: "https://apps.apple.com/in/app/winni-cakes-flowers-gifts/id1080301515?uo=4",
      orientation: "portrait",
      previewScreens: [
        "./assets/apps/wini/screenshots/wini-screen-1.jpg",
        "./assets/apps/wini/screenshots/wini-screen-2.jpg",
        "./assets/apps/wini/screenshots/wini-screen-3.jpg"
      ],
      techStack: ["Swift", "MapKit"],
      summary:
        "An e-commerce and gifting application featuring interactive product experiences, MapKit location features, and live delivery tracking.",
      description:
        "A consumer e-commerce and gifting application built with interactive product discovery, MapKit location integration, and real-time order and delivery tracking.",
      contributions: [
        "Developed an e-commerce and gifting application.",
        "Implemented interactive product experiences.",
        "Integrated order tracking and location-based features.",
        "Worked on live order updates and delivery tracking.",
      ],
      architectureFlow: [
        "Interactive Gifting Catalog & Checkout",
        "Location-Based Storefront & Address Services (MapKit)",
        "Live Order Status & Delivery Tracking Pipeline",
        "Native Swift E-Commerce UI",
      ],
      highlightLabel: "Location-Aware E-Commerce & Delivery Tracking",
    },
    {
      id: "zump-taxi",
      number: "08",
      featured: false,
      filterCategory: "consumer",
      title: "Zump – Taxi Application",
      company: "Zump Technologies Inc.",
      role: "iOS Application Developer",
      domain: "Taxi / Ride-Hailing & Location Services",
      duration: "Mobile Consumer Platform",
      appIcon: "./assets/apps/zump/icon/zump-icon.jpg",
      appStoreUrl: "https://apps.apple.com/ca/app/zump-rapido-ride/id6477778380?uo=4",
      orientation: "landscape",
      previewScreens: [
        "./assets/apps/zump/screenshots/zump-screen-1.png",
        "./assets/apps/zump/screenshots/zump-screen-2.png",
        "./assets/apps/zump/screenshots/zump-screen-3.png"
      ],
      techStack: ["Swift", "MapKit", "CoreLocation", "Real-Time Socket Tracking", "Polyline Routing"],
      summary:
        "Passenger ride-hailing iOS application featuring pickup/destination search, fare estimation, live driver dispatch, and real-time MapKit route tracking.",
      description:
        "Modern passenger ride-hailing iOS application delivering fast pickup/destination search, fare estimation, live driver dispatch, and real-time MapKit route tracking.",
      contributions: [
        "Built passenger booking workflows with autocomplete pickup selection, ride tier pricing, and ETA calculation.",
        "Implemented MapKit overlays, smooth animated vehicle bearing updates, and live trip-state transitions.",
        "Engineered background location reliability and socket reconnection guards during urban cellular handoffs."
      ],
      architectureFlow: [
        "Pickup & Destination Search (CoreLocation)",
        "Fare Estimation & Driver Dispatch Engine",
        "Real-Time Socket Telemetry & MapKit Polyline Routing",
        "Native Swift Passenger Interface"
      ],
      highlightLabel: "Ride-Hailing & Live MapKit Tracking"
    },
    {
      id: "multi-domain-client-apps",
      number: "09",
      featured: false,
      filterCategory: "consumer",
      title: "Flitway & Multi-Domain Client Applications",
      company: "Ennovations Techserv Pvt Ltd",
      role: "iOS & Android Developer",
      domain: "EV Mobility / E-commerce / Media / Services",
      duration: "February 2016 – February 2020",
      appIcon: "./assets/apps/flitway/icon/flitway-icon.jpg",
      storeTitle: "Flitway",
      appVersion: "v3.2.1",
      appStoreUrl: "https://apps.apple.com/ca/app/flitway/id1602468297?uo=4",
      orientation: "portrait",
      previewScreens: [
        "./assets/apps/flitway/screenshots/flitway-screen-1.png",
        "./assets/apps/flitway/screenshots/flitway-screen-2.png",
        "./assets/apps/flitway/screenshots/flitway-screen-3.png",
        "./assets/apps/flitway/screenshots/flitway-screen-4.png"
      ],
      techStack: ["Swift", "Objective-C", "Android Studio", "Kotlin", "Java"],
      summary:
        "Four years delivering native iOS and Android applications—including Flitway and multi-domain client apps across e-commerce, media, and services, plus Objective-C to Swift migrations.",
      description:
        "Developed and maintained multiple client-facing mobile applications across e-commerce, media, and service business domains on both iOS and Android.",
      contributions: [
        "Developed native iOS applications.",
        "Worked on Android application development.",
        "Migrated legacy Objective-C codebases to Swift.",
        "Maintained multiple mobile codebases.",
        "Delivered different application categories based on client requirements.",
      ],
      architectureFlow: [
        "Client Requirements & Domain Architecture",
        "Legacy Objective-C → Modern Swift Migration",
        "Native iOS (Swift/Obj-C) & Android (Kotlin/Java) Delivery",
        "Multi-App Maintenance & Release Cycles",
      ],
      highlightLabel: "Cross-Platform Delivery & Obj-C → Swift Migration",
    },
  ],

  experience: [
    {
      company: "Routeware Pvt Ltd",
      role: "Lead iOS & IoT Engineer",
      period: "March 2025 – Present",
      projectSlug: "iot-enterprise-logistics",
      projectTitle: "IoT Enterprise Logistics & Hardware Manifest",
      summary:
        "Leading iOS, CoreNFC/CoreBluetooth hardware scanning architecture, Arduino payload simulation, asynchronous Python API optimization, and Xcode Instruments profiling.",
    },
    {
      company: "Remunance Services (Savva.ai)",
      role: "Senior Mobile Architect",
      period: "April 2025 – December 2025",
      projectSlug: "savva-ai",
      projectTitle: "Savva.ai (AI & Cross-Platform Integration)",
      summary:
        "Architected privacy-focused on-device LLM inference via llama.cpp (Qwen models), C++/Swift interop, JNI integration, SwiftUI/SwiftData, and Jetpack Compose/Room.",
    },
    {
      company: "KoinBX (Kooz Technology)",
      role: "Senior iOS Architecture Engineer",
      period: "July 2024 – November 2024",
      projectSlug: "koinbx-crypto-trading",
      projectTitle: "KoinBX Crypto Trading",
      summary:
        "Led end-to-end iOS architecture, real-time WebSocket market feeds, and delivered a 20% scrolling performance boost profiled with Xcode Instruments.",
    },
    {
      company: "Apolis (SalesCAM)",
      role: "Senior iOS Engineer / Trainer",
      period: "November 2022 – April 2024",
      projectSlug: "salescam-enterprise",
      projectTitle: "SalesCAM Enterprise Solution",
      summary:
        "Engineered Core Data offline-first enterprise CRM workflows and mentored 5+ junior engineers on SDK fundamentals, XCTest, and Git.",
    },
    {
      company: "Dhawala Online Solutions (Suvich / Winni)",
      role: "iOS Developer",
      period: "July 2020 – November 2021",
      projectSlug: "suvich-astrology",
      projectTitle: "Suvich & Winni",
      summary:
        "Shipped two distinct consumer applications: Suvich (live streaming & video communication) and Winni (e-commerce, MapKit location features, and live delivery tracking).",
    },
    {
      company: "Firminiq Systems (OMRON Client)",
      role: "iOS & BLE Integration Engineer",
      period: "March 2020 – June 2020",
      projectSlug: "omron-health-iot",
      projectTitle: "OMRON Health IoT",
      summary:
        "Implemented CoreBluetooth communication layers for medical hardware devices, parsing hexadecimal payloads into real-time mobile health metrics.",
    },
    {
      company: "Ennovations Techserv Pvt Ltd",
      role: "iOS & Android Developer",
      period: "February 2016 – February 2020",
      projectSlug: "multi-domain-client-apps",
      projectTitle: "Multi-Domain Client Applications",
      summary:
        "Delivered native iOS and Android applications across e-commerce, media, and services while migrating legacy Objective-C codebases to Swift.",
    },
  ],

  strengths: [
    "11+ years of mobile application engineering",
    "Deep specialization in native iOS development",
    "SwiftUI and UIKit architecture",
    "4+ years of Python backend experience",
    "Cross-platform mobile engineering exposure",
    "IoT and BLE hardware integration",
    "On-device LLM integration",
    "Healthcare and Fintech domain experience",
    "Performance optimization",
    "Technical leadership and mentoring",
  ],
};

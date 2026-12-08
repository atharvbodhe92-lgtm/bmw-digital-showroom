import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Search,
  Calendar,
  Sliders,
  X,
  Check,
  Zap,
  Shield,
  Calculator,
  MessageCircle,
  Menu,
  Cookie,
  ArrowUpRight,
  Volume2,
  Sun,
  Power,
  Gauge,
  Flame,
  RotateCcw,
  ArrowLeftRight,
  SlidersHorizontal,
  ShieldAlert,
  Sparkles,
  BatteryCharging,
  Leaf,
  ChevronDown,
  RefreshCw,
  User,
  Lock,
  LogOut,
  Wrench,
  PhoneCall,
  Building2,
  FileText,
  Trash2,
  CheckCircle2,
  Users,
  Car,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const WHATSAPP_NUMBER = "917972314674";

const DRIVE_MODES = {
  executive: {
    id: "executive",
    label: "EXECUTIVE",
    accent: "#1C69D4",
    glow: "rgba(28, 105, 212, 0.35)",
    bgTint: "#06080E",
  },
  sport: {
    id: "sport",
    label: "M SPORT",
    accent: "#E22718",
    glow: "rgba(226, 39, 24, 0.38)",
    bgTint: "#0B0507",
  },
  electric: {
    id: "electric",
    label: "ELECTRIC i",
    accent: "#00B4D8",
    glow: "rgba(0, 180, 216, 0.38)",
    bgTint: "#040A0E",
  },
};

const BMW_MODELS = [
  {
    id: "bmw-7",
    tag: "THE NEW BMW",
    badge: "7",
    name: "BMW 7 Series Sedan.",
    shortName: "BMW 7 Series",
    category: "Sedan",
    fuel: "Petrol / Diesel",
    soundType: "i6",
    maxRpm: 7200,
    priceDisplay: "₹1,95,00,000*",
    priceNum: 19500000,
    power: "381 hp",
    hpNum: 381,
    zeroToHundred: "5.4 s",
    zeroNum: 5.4,
    topSpeed: 250,
    torque: "520 Nm",
    image: "/cars/bmw-7.jpg",
    accent: "#1C69D4",
    tagline:
      "Executive Lounge luxury meets 31.3-inch 8K Theatre Screen and Iconic Glow illuminated kidney grille.",
    featured: true,
    isHero: true,
  },
  {
    id: "bmw-i5",
    tag: "THE FIRST EVER BMW i5",
    badge: "i5 LWB",
    name: "Long Wheelbase.",
    shortName: "BMW i5 Long Wheelbase",
    category: "Electric",
    fuel: "100% Electric",
    soundType: "ev",
    maxRpm: 14000,
    priceDisplay: "₹79,60,000*",
    priceNum: 7960000,
    power: "340 hp",
    hpNum: 340,
    zeroToHundred: "6.0 s",
    zeroNum: 6.0,
    topSpeed: 193,
    torque: "430 Nm",
    image: "/cars/bmw-i5.jpg",
    accent: "#00B4D8",
    tagline:
      "All-electric business athlete engineered with Hans Zimmer IconicSounds and extended rear legroom.",
    featured: true,
  },
  {
    id: "bmw-x1",
    tag: "THE NEW X1.",
    badge: "X1 LWB",
    name: "Long Wheelbase.",
    shortName: "BMW X1 Long Wheelbase",
    category: "X Series",
    fuel: "Petrol / Diesel / Electric",
    soundType: "i6",
    maxRpm: 6800,
    priceDisplay: "₹49,90,000*",
    priceNum: 4990000,
    power: "204 hp",
    hpNum: 204,
    zeroToHundred: "7.4 s",
    zeroNum: 7.4,
    topSpeed: 225,
    torque: "300 Nm",
    image: "/cars/bmw-x1.jpg",
    accent: "#2563EB",
    tagline:
      "Commanding SAV stance with panoramic glass roof, Widescreen Curved Display, and dynamic agility.",
    featured: true,
  },
  {
    id: "bmw-x6-m60i",
    tag: "THE X6 M60i",
    badge: "M60i",
    name: "The New BMW X6 M60i",
    shortName: "BMW X6 M60i",
    category: "M Series",
    fuel: "V8 Mild-Hybrid",
    soundType: "v8",
    maxRpm: 7800,
    priceDisplay: "₹1,77,90,000*",
    priceNum: 17790000,
    power: "530 hp",
    hpNum: 530,
    zeroToHundred: "4.3 s",
    zeroNum: 4.3,
    topSpeed: 250,
    torque: "750 Nm",
    image: "/cars/bmw-x6.jpg",
    accent: "#E22718",
    tagline:
      "Coupe-SUV fury powered by an M TwinPower Turbo 4.4L V8 engine, M Sport exhaust, and active roll stabilisation.",
    featured: true,
  },
];

const ALL_BMW_CATALOG = [
  {
    id: "ix1-lwb",
    name: "BMW iX1 LWB",
    badge: "New",
    body: "SUV",
    series: "X",
    drivetrain: "100% Electric",
    isM: false,
    special: null,
    priceNum: 4900000,
    priceDisplay: "₹49,00,000*",
    power: "204 hp",
    zeroToHundred: "8.6 s",
    torque: "250 Nm",
    maxRpm: 14000,
    image: "/cars/bmw-x1.jpg",
    soundType: "ev",
    tagline: "Grand all-electric Long Wheelbase family SAV engineered for everyday active comfort.",
  },
  {
    id: "i7-edrive50",
    name: "BMW i7",
    badge: "New",
    body: "Sedan",
    series: "7",
    drivetrain: "100% Electric",
    isM: false,
    special: null,
    priceNum: 20500000,
    priceDisplay: "₹2,05,00,000*",
    power: "455 hp",
    zeroToHundred: "5.5 s",
    torque: "650 Nm",
    maxRpm: 15000,
    image: "/cars/bmw-7.jpg",
    soundType: "ev",
    tagline: "First-ever fully electric luxury flagship combining 603 km WLTP range and Theatre Screen.",
  },
  {
    id: "i5-m60",
    name: "BMW i5 M60",
    badge: "M Model",
    body: "Sedan",
    series: "5",
    drivetrain: "100% Electric",
    isM: true,
    special: null,
    priceNum: 11950000,
    priceDisplay: "₹1,19,50,000*",
    power: "601 hp",
    zeroToHundred: "3.8 s",
    torque: "795 Nm",
    maxRpm: 16000,
    image: "/cars/bmw-i5.jpg",
    soundType: "ev",
    tagline: "Where BMW i ingenuity meets BMW M fury — 100% electric executive thriller.",
  },
  {
    id: "i5-lwb",
    name: "BMW i5 LWB",
    badge: "New",
    body: "Sedan",
    series: "5",
    drivetrain: "100% Electric",
    isM: false,
    special: null,
    priceNum: 7960000,
    priceDisplay: "₹79,60,000*",
    power: "340 hp",
    zeroToHundred: "6.0 s",
    torque: "430 Nm",
    maxRpm: 14000,
    image: "/cars/bmw-i5.jpg",
    soundType: "ev",
    tagline: "First-ever BMW i5 Long Wheelbase with silent zero-emission executive comfort.",
  },
  {
    id: "m5-phev",
    name: "BMW M5",
    badge: "M Hybrid",
    body: "Sedan",
    series: "5",
    drivetrain: "Plug-in Hybrid",
    isM: true,
    special: null,
    priceNum: 19900000,
    priceDisplay: "₹1,99,00,000*",
    power: "727 hp",
    zeroToHundred: "3.5 s",
    torque: "1,000 Nm",
    maxRpm: 8000,
    image: "/cars/bmw-m5.jpg",
    soundType: "v8",
    tagline: "M HYBRID V8 super-sedan delivering 727 hp and pure electric city stealth.",
  },
  {
    id: "x7-petrol",
    name: "BMW X7",
    badge: "Models",
    body: "SUV",
    series: "X",
    drivetrain: "Petrol",
    isM: false,
    special: null,
    priceNum: 13100000,
    priceDisplay: "₹1,31,00,000*",
    power: "381 hp",
    zeroToHundred: "5.8 s",
    torque: "520 Nm",
    maxRpm: 7000,
    image: "/cars/bmw-x7.jpg",
    soundType: "i6",
    tagline: "Flagship 3-row luxury Sports Activity Vehicle with sky lounge panoramic roof.",
  },
  {
    id: "x6-m60i",
    name: "BMW X6 M60i",
    badge: "New · M Model",
    body: "SUV",
    series: "X",
    drivetrain: "Petrol",
    isM: true,
    special: null,
    priceNum: 17790000,
    priceDisplay: "₹1,77,90,000*",
    power: "530 hp",
    zeroToHundred: "4.3 s",
    torque: "750 Nm",
    maxRpm: 7800,
    image: "/cars/bmw-x6.jpg",
    soundType: "v8",
    tagline: "SAV coupe silhouette driven by an M TwinPower Turbo 8-cylinder powerhouse.",
  },
  {
    id: "x5-petrol",
    name: "BMW X5",
    badge: "Models",
    body: "SUV",
    series: "X",
    drivetrain: "Petrol",
    isM: false,
    special: null,
    priceNum: 9700000,
    priceDisplay: "₹97,00,000*",
    power: "381 hp",
    zeroToHundred: "5.4 s",
    torque: "520 Nm",
    maxRpm: 7000,
    image: "/cars/bmw-x7.jpg",
    soundType: "i6",
    tagline: "The boss of SAVs with adaptive air suspension and curved cockpit.",
  },
  {
    id: "x3-new-petrol",
    name: "The New BMW X3",
    badge: "New",
    body: "SUV",
    series: "X",
    drivetrain: "Petrol",
    isM: false,
    special: null,
    priceNum: 7580000,
    priceDisplay: "₹75,80,000*",
    power: "190 hp",
    zeroToHundred: "7.8 s",
    torque: "310 Nm",
    maxRpm: 6800,
    image: "/cars/bmw-x1.jpg",
    soundType: "i6",
    tagline: "Next-generation X3 with bold monolithic design and BMW Operating System 9.",
  },
  {
    id: "x3-classic-petrol",
    name: "BMW X3 xDrive",
    badge: "Models",
    body: "SUV",
    series: "X",
    drivetrain: "Petrol",
    isM: false,
    special: null,
    priceNum: 7250000,
    priceDisplay: "₹72,50,000*",
    power: "252 hp",
    zeroToHundred: "6.6 s",
    torque: "350 Nm",
    maxRpm: 6800,
    image: "/cars/bmw-x1.jpg",
    soundType: "i6",
    tagline: "Balanced all-wheel-drive dynamics built for city poise and highway pace.",
  },
  {
    id: "7-series-petrol",
    name: "BMW 7 Series",
    badge: "New",
    body: "Sedan",
    series: "7",
    drivetrain: "Petrol",
    isM: false,
    special: null,
    priceNum: 19500000,
    priceDisplay: "₹1,95,00,000*",
    power: "381 hp",
    zeroToHundred: "5.4 s",
    torque: "520 Nm",
    maxRpm: 7200,
    image: "/cars/bmw-7.jpg",
    soundType: "i6",
    tagline: "Executive Lounge luxury with Iconic Glow grille and crystal headlights.",
  },
  {
    id: "5-lwb-petrol",
    name: "BMW 5 Series LWB",
    badge: "Models",
    body: "Sedan",
    series: "5",
    drivetrain: "Petrol",
    isM: false,
    special: null,
    priceNum: 7290000,
    priceDisplay: "₹72,90,000*",
    power: "258 hp",
    zeroToHundred: "6.5 s",
    torque: "400 Nm",
    maxRpm: 7000,
    image: "/cars/bmw-i5.jpg",
    soundType: "i6",
    tagline: "Long Wheelbase business sedan crafted specifically for rear-seat opulence.",
  },
  {
    id: "4-series-cabrio",
    name: "BMW 4 Series Cabrio",
    badge: "M Models",
    body: "Convertible",
    series: "4",
    drivetrain: "Petrol",
    isM: true,
    special: null,
    priceNum: 10800000,
    priceDisplay: "₹1,08,00,000*",
    power: "374 hp",
    zeroToHundred: "4.9 s",
    torque: "500 Nm",
    maxRpm: 7500,
    image: "/cars/bmw-3.jpg",
    soundType: "v8",
    tagline: "Open-top grand touring thrill with sculpted soft-top roof and M dynamics.",
  },
  {
    id: "m4-coupe",
    name: "BMW M4 Competition",
    badge: "M Model",
    body: "Coupé",
    series: "4",
    drivetrain: "Petrol",
    isM: true,
    special: null,
    priceNum: 15300000,
    priceDisplay: "₹1,53,00,000*",
    power: "530 hp",
    zeroToHundred: "3.5 s",
    torque: "650 Nm",
    maxRpm: 8000,
    image: "/cars/bmw-m4.jpg",
    soundType: "v8",
    tagline: "Track-honed M xDrive coupé with carbon roof and motorsport telemetry.",
  },
  {
    id: "3-series-m",
    name: "BMW M340i / 3 Series",
    badge: "M Models",
    body: "Sedan",
    series: "3",
    drivetrain: "Petrol",
    isM: true,
    special: null,
    priceNum: 7490000,
    priceDisplay: "₹74,90,000*",
    power: "374 hp",
    zeroToHundred: "4.4 s",
    torque: "500 Nm",
    maxRpm: 7400,
    image: "/cars/bmw-3.jpg",
    soundType: "i6",
    tagline: "India's favourite straight-six M Performance sports sedan.",
  },
  {
    id: "m2-coupe",
    name: "BMW M2",
    badge: "M Model",
    body: "Coupé",
    series: "2",
    drivetrain: "Petrol",
    isM: true,
    special: null,
    priceNum: 10300000,
    priceDisplay: "₹1,03,00,000*",
    power: "480 hp",
    zeroToHundred: "4.0 s",
    torque: "600 Nm",
    maxRpm: 7800,
    image: "/cars/bmw-m4.jpg",
    soundType: "v8",
    tagline: "Pure rear-wheel-drive compact M icon built for raw cornering precision.",
  },
  {
    id: "2-series-gc",
    name: "BMW 2 Series Gran Coupé",
    badge: "New",
    body: "Coupé",
    series: "2",
    drivetrain: "Petrol",
    isM: false,
    special: null,
    priceNum: 4440000,
    priceDisplay: "₹44,40,000*",
    power: "176 hp",
    zeroToHundred: "7.1 s",
    torque: "280 Nm",
    maxRpm: 6600,
    image: "/cars/bmw-3.jpg",
    soundType: "i6",
    tagline: "Frameless doors and sporty silhouette — your gateway into BMW ownership.",
  },
  {
    id: "x7-diesel",
    name: "BMW X7 xDrive40d",
    badge: "Diesel",
    body: "SUV",
    series: "X",
    drivetrain: "Diesel",
    isM: false,
    special: null,
    priceNum: 13300000,
    priceDisplay: "₹1,33,00,000*",
    power: "340 hp",
    zeroToHundred: "5.9 s",
    torque: "700 Nm",
    maxRpm: 5500,
    image: "/cars/bmw-x7.jpg",
    soundType: "i6",
    tagline: "Effortless 700 Nm diesel torque for cross-country luxury cruising.",
  },
  {
    id: "x7-m-diesel",
    name: "BMW X7 M Sport Diesel",
    badge: "M Model",
    body: "SUV",
    series: "X",
    drivetrain: "Diesel",
    isM: true,
    special: null,
    priceNum: 13600000,
    priceDisplay: "₹1,36,00,000*",
    power: "340 hp",
    zeroToHundred: "5.9 s",
    torque: "700 Nm",
    maxRpm: 5500,
    image: "/cars/bmw-x7.jpg",
    soundType: "v8",
    tagline: "M Sport aerodynamics paired with high-torque 6-cylinder diesel refinement.",
  },
  {
    id: "x5-diesel",
    name: "BMW X5 xDrive30d",
    badge: "Diesel",
    body: "SUV",
    series: "X",
    drivetrain: "Diesel",
    isM: false,
    special: null,
    priceNum: 9850000,
    priceDisplay: "₹98,50,000*",
    power: "286 hp",
    zeroToHundred: "6.1 s",
    torque: "650 Nm",
    maxRpm: 5400,
    image: "/cars/bmw-x1.jpg",
    soundType: "i6",
    tagline: "Commanding highway range with TwinPower Turbo diesel efficiency.",
  },
  {
    id: "x3-diesel",
    name: "BMW X3 xDrive20d",
    badge: "Diesel",
    body: "SUV",
    series: "X",
    drivetrain: "Diesel",
    isM: false,
    special: null,
    priceNum: 7780000,
    priceDisplay: "₹77,80,000*",
    power: "197 hp",
    zeroToHundred: "7.7 s",
    torque: "400 Nm",
    maxRpm: 5200,
    image: "/cars/bmw-x1.jpg",
    soundType: "i6",
    tagline: "All-terrain xDrive intelligence paired with frugal long-distance diesel punch.",
  },
  {
    id: "x1-diesel",
    name: "BMW X1 sDrive18d",
    badge: "Diesel",
    body: "SUV",
    series: "X",
    drivetrain: "Diesel",
    isM: false,
    special: null,
    priceNum: 5250000,
    priceDisplay: "₹52,50,000*",
    power: "150 hp",
    zeroToHundred: "8.9 s",
    torque: "360 Nm",
    maxRpm: 5000,
    image: "/cars/bmw-x1.jpg",
    soundType: "i6",
    tagline: "Versatile compact luxury SUV offering exceptional mileage and curved digital cockpit.",
  },
  {
    id: "neue-klasse-m",
    name: "BMW M Concept Neue Klasse",
    badge: "Concept Car",
    body: "Sedan",
    series: "3",
    drivetrain: "100% Electric",
    isM: true,
    special: "Concept Cars",
    priceNum: 0,
    priceDisplay: "Future Vision",
    power: "Quad-Motor EV",
    zeroToHundred: "< 3.0 s",
    torque: "Next-Gen M",
    maxRpm: 18000,
    image: "/cars/bmw-neue-klasse.jpg",
    soundType: "ev",
    tagline: "A glimpse into tomorrow's all-electric BMW M architecture and Panoramic Vision HUD.",
  },
  {
    id: "vision-alpina",
    name: "Vision BMW ALPINA",
    badge: "Concept Car",
    body: "Coupé",
    series: "7",
    drivetrain: "Petrol",
    isM: false,
    special: "Concept Cars",
    priceNum: 0,
    priceDisplay: "Bespoke Concept",
    power: "Bespoke GT",
    zeroToHundred: "TBA",
    torque: "Handcrafted",
    maxRpm: 7600,
    image: "/cars/bmw-7.jpg",
    soundType: "v8",
    tagline: "Connoisseur craftsmanship blending effortless grand-touring speed with timeless elegance.",
  },
  {
    id: "the-7-protection",
    name: "The 7 Protection",
    badge: "VR9 Armoured",
    body: "Sedan",
    series: "7",
    drivetrain: "Petrol",
    isM: false,
    special: "Protection Cars",
    priceNum: 0,
    priceDisplay: "On Private Request",
    power: "530 hp V8",
    zeroToHundred: "6.6 s",
    torque: "750 Nm",
    maxRpm: 7400,
    image: "/cars/bmw-7.jpg",
    soundType: "v8",
    tagline: "VR9 certified ballistic protection seamlessly integrated into BMW 7 Series luxury.",
  },
];

const ELECTRIC_SHOWCASE = [
  {
    id: "i5-m60",
    title: "The BMW i5 M60.",
    short: "The i5",
    image: "/cars/bmw-i5.jpg",
    wltpKm: 516,
    tenMinChargeKm: 146,
    consumption: "20.6 – 18.2 kWh/100 km (WLTP)",
    financePlan: "BMW 360° Finance Plan",
    soundType: "ev",
    maxRpm: 16000,
    power: "601 hp",
    torque: "795 Nm",
    desc: "Drive into a world where the ingenuity of BMW i and the power of BMW M connect. Introducing the first-ever BMW i5 M60, a 100% electric marvel engineered for unbridled excitement and unparalleled thrills.",
  },
  {
    id: "ix-xdrive50",
    title: "The BMW iX xDrive50.",
    short: "The iX",
    image: "/cars/bmw-ix.jpg",
    wltpKm: 635,
    tenMinChargeKm: 145,
    consumption: "20.7 – 18.7 kWh/100 km (WLTP)",
    financePlan: "BMW 360° Finance Plan",
    soundType: "ev",
    maxRpm: 15000,
    power: "523 hp",
    torque: "765 Nm",
    desc: "The all-electric BMW iX xDrive50 is a first of its kind in a future-oriented generation of automobiles — combining minimalist monolithic design with up to 635 km WLTP range.",
  },
  {
    id: "i7-edrive50",
    title: "The BMW i7 eDrive50.",
    short: "The i7",
    image: "/cars/bmw-7.jpg",
    wltpKm: 603,
    tenMinChargeKm: 159,
    consumption: "22.14 kWh/100 km (WLTP)",
    financePlan: "BMW 360° Finance Plan",
    soundType: "ev",
    maxRpm: 15000,
    power: "455 hp",
    torque: "650 Nm",
    desc: "The first-ever fully electric BMW i7 combines whisper-quiet electric performance and multisensory rear Theatre Screen entertainment for an unforgettable motoring experience.",
  },
  {
    id: "ix1-lwb",
    title: "The BMW iX1 LWB.",
    short: "The iX1 LWB",
    image: "/cars/bmw-x1.jpg",
    wltpKm: 531,
    tenMinChargeKm: 120,
    consumption: "15.5 kWh/100 km (MIDC)",
    financePlan: "BMW Smart Finance",
    soundType: "ev",
    maxRpm: 14000,
    power: "204 hp",
    torque: "250 Nm",
    desc: "Step up to this grand, all-electric Long Wheelbase family experience — packed with connected comfort and engineered to uplift every journey, every day.",
  },
];

const EV_FAQS = [
  {
    group: "BMW Electric Cars",
    q: "What is an electric car?",
    a: "A BMW electric car is powered 100% by a high-voltage lithium-ion battery and electric motor(s) instead of an internal combustion engine — delivering instant torque, near-silent cruising, and 0 g/km tailpipe CO2 emissions.",
  },
  {
    group: "BMW Electric Cars",
    q: "What advantages does an electric car have?",
    a: "Zero local emissions, instant standstill acceleration, significantly lower running and maintenance costs, and effortless home overnight charging.",
  },
  {
    group: "BMW Electric Cars",
    q: "What factors affect the performance of the high-voltage battery?",
    a: "Extreme ambient temperatures, frequent ultra-fast DC charging to 100%, and prolonged storage at very high or very low states of charge can affect battery efficiency. BMW's thermal management automatically protects battery health.",
  },
  {
    group: "BMW Electric Cars",
    q: "What should I consider if my electric car is parked for a longer period?",
    a: "For extended parking, keep the battery state of charge between 30% and 50% in a shaded or temperature-stable space rather than leaving it fully charged at 100% or nearly empty.",
  },
  {
    group: "Electric Range",
    q: "Why do the ranges vary?",
    a: "Official WLTP and MIDC figures are measured under standardised laboratory test cycles. Real-world range varies depending on speed, elevation, climate control usage, tyre pressure, and wheel size.",
  },
  {
    group: "Electric Range",
    q: "How does my driving style affect the range of my electric car?",
    a: "Smooth acceleration, using Adaptive Recuperation, and cruising in Efficient Mode maximize range, whereas sustained high-speed highway sprints draw more kWh per 100 km.",
  },
  {
    group: "Electric Range",
    q: "What factors influence the range of an electric car?",
    a: "Primary factors include route topography, ambient temperature, cabin AC/heating load, vehicle payload, aerodynamic drag, and selected BMW My Mode.",
  },
  {
    group: "Electric Range",
    q: "How does the BMW range indicator calculate remaining distance?",
    a: "The intelligent BMW range indicator continuously adapts using your recent driving efficiency, active navigation elevation profile, and live climate settings to give a realistic km estimate.",
  },
];

const PAINT_OPTIONS = [
  { id: "sapphire", name: "Black Sapphire Metallic", hex: "#14161A", price: 0 },
  { id: "mineral", name: "Mineral White Metallic", hex: "#EAECEF", price: 0 },
  { id: "tanzanite", name: "BMW Individual Tanzanite Blue", hex: "#162A4C", price: 185000 },
  { id: "dravit", name: "Frozen Pure Grey Metallic", hex: "#43464B", price: 215000 },
  { id: "isle", name: "M Isle of Man Green", hex: "#144235", price: 240000 },
];

const ALLOY_OPTIONS = [
  { id: "20-star", name: '20" M Star-Spoke Alloy Wheels (Bicolour)', price: 0 },
  { id: "21-aero", name: '21" BMW Individual Aerodynamic Alloy Wheels', price: 210000 },
  { id: "22-forged", name: '22" M Performance Forged Double-Spoke Alloys', price: 360000 },
];

const INTERIOR_OPTIONS = [
  { id: "merino-black", name: "BMW Individual Merino Leather Black", price: 0 },
  { id: "tartufo", name: "Merino Leather Tartufo / Espresso", price: 145000 },
  { id: "smoke-white", name: "Cashmere Wool & Smoke White Leather", price: 290000 },
];

const FOOTER_COLUMNS = [
  {
    title: "Contact & Info",
    links: ["Customer support", "Online Genius (FAQ)", "Accident Support", "Request for Offer"],
  },
  {
    title: "Experience BMW",
    links: ["About us", "BMW careers", "BMW.com", "BMW Group", "BMW Chennai Plant"],
  },
  {
    title: "Assistance & Services",
    links: ["Book a Service Appointment", "MY BMW App", "BMW ConnectedDrive", "Warranties"],
  },
  {
    title: "Choose & Buy",
    links: ["Build your Own", "New Cars Search", "BMW Financial Services", "BMW Offers", "Book a Test Drive"],
  },
  {
    title: "Models",
    links: [
      "BMW X series",
      "BMW 7 series",
      "BMW 5 series",
      "BMW 4 series",
      "BMW 3 series",
      "BMW 2 series",
      "BMW M series",
      "BMW Protection Vehicles",
      "GKL Cars",
    ],
  },
  {
    title: "BMW Electric Cars",
    links: ["BMW Electric Vehicles", "BMW i5 Long Wheelbase", "BMW i7", "BMW iX", "Charging Solutions"],
  },
];

// RICH CONTENT FOR EVERY FOOTER INFO / SERVICE LINK
const FOOTER_INFO_PAGES = {
  "Customer support": {
    eyebrow: "BMW INDIA CONCIERGE",
    title: "24×7 Customer Support",
    summary:
      "Connect directly with BMW India Customer Interaction Centre for sales assistance, service bookings, finance guidance, or ownership enquiries.",
    highlights: [
      { label: "Toll-Free Concierge", value: "1800 102 2269" },
      { label: "Support Email", value: "contact.india@bmw.in" },
      { label: "Working Hours", value: "Mon – Sun · 9:00 AM – 8:00 PM" },
      { label: "WhatsApp Genius", value: "Instant Live Chat Available" },
    ],
    cta: "Book Test Drive / Enquiry",
  },
  "Online Genius (FAQ)": {
    eyebrow: "BMW ONLINE GENIUS",
    title: "Frequently Asked Questions",
    summary:
      "Quick answers on BMW India vehicle warranty, BSI service inclusive packages, electric charging setup, and online reservations.",
    highlights: [
      { label: "Standard Warranty", value: "2 Years Unlimited Kilometres (Extendable to 10 yrs)" },
      { label: "EV Battery Warranty", value: "8 Years / 1,60,000 km High-Voltage Coverage" },
      { label: "Home Wallbox Charger", value: "Complimentary Installation Survey with BMW i" },
      { label: "BMW 360° Finance", value: "Assured Buyback + Flexible End-of-Term Upgrade" },
    ],
    cta: "Ask BMW Genius on WhatsApp",
  },
  "Accident Support": {
    eyebrow: "24×7 EMERGENCY RESPONSE",
    title: "BMW Roadside & Accident Support",
    summary:
      "Immediate pan-India roadside assistance, flatbed towing to the nearest BMW Authorised Bodyshop, and cashless insurance coordination.",
    highlights: [
      { label: "24×7 RSA Helpline", value: "1800 103 2211" },
      { label: "Emergency Police / Ambulance", value: "Dial 112 (All India)" },
      { label: "Flatbed Recovery", value: "Zero-damage hydraulic carrier across highways" },
      { label: "Replacement Mobility", value: "Courtesy vehicle & hotel stay assistance" },
    ],
    cta: "Contact Emergency Desk",
  },
  "About us": {
    eyebrow: "BMW GROUP INDIA",
    title: "Sheer Driving Pleasure Since 2006 in India",
    summary:
      "Headquartered in Gurugram with a state-of-the-art manufacturing plant in Chennai, BMW Group India leads the luxury mobility segment across BMW, MINI, and BMW Motorrad.",
    highlights: [
      { label: "India Operations", value: "Gurugram HQ · Chennai Plant · Pune Parts Warehouse" },
      { label: "Dealer Network", value: "80+ Touchpoints across 35+ Indian Cities" },
      { label: "Sustainability", value: "100% Green Electricity at Chennai Plant" },
      { label: "Digital Showroom", value: "Crafted by Student Web Solutions" },
    ],
    cta: "Explore All Models",
  },
  "BMW careers": {
    eyebrow: "WORK AT BMW GROUP",
    title: "BMW Careers — Shape Future Mobility",
    summary:
      "Join engineering, AI & autonomous software, electric powertrain, and luxury retail teams across Munich, Chennai, Pune, and Bengaluru.",
    highlights: [
      { label: "Software & AI/ML", value: "BMW TechWorks India — Autonomous & OS 9" },
      { label: "Manufacturing", value: "Production & Quality Engineering (Chennai)" },
      { label: "Retail & Genius", value: "BMW Product Genius & Sales Consultants" },
      { label: "Student Internships", value: "6-Month Engineering & UI/UX Tracks" },
    ],
    cta: "Send Career Enquiry",
  },
  "BMW.com": {
    eyebrow: "GLOBAL MAGAZINE",
    title: "BMW.com — Design, Innovation & Culture",
    summary:
      "Discover global stories behind Vision Neue Klasse, M Motorsport heritage at Nürburgring, and sustainable circular vehicle engineering.",
    highlights: [
      { label: "Neue Klasse", value: "Next-gen 800V architecture & Panoramic Vision HUD" },
      { label: "BMW M Heritage", value: "Over 50 Years of Motorsport Engineering" },
      { label: "Designworks", value: "Future cabin materials & Shy-Tech minimalism" },
      { label: "Global Portal", value: "Official International BMW Showcase" },
    ],
    cta: "View Concept Cars",
  },
  "BMW Group": {
    eyebrow: "CORPORATE OVERVIEW",
    title: "The BMW Group",
    summary:
      "With its four brands — BMW, MINI, Rolls-Royce, and BMW Motorrad — the BMW Group is the world's leading premium manufacturer of automobiles and motorcycles.",
    highlights: [
      { label: "Automotive Brands", value: "BMW · MINI · Rolls-Royce Motor Cars" },
      { label: "Two-Wheelers", value: "BMW Motorrad" },
      { label: "Financial Arm", value: "BMW India Financial Services Pvt. Ltd." },
      { label: "Global Footprint", value: "30+ Production Sites Worldwide" },
    ],
    cta: "Explore BMW Lineup",
  },
  "BMW Chennai Plant": {
    eyebrow: "MAKE IN INDIA",
    title: "BMW Group Plant Chennai",
    summary:
      "Operating since 2007 at Mahindra World City, Chennai, the plant locally produces flagship BMW models including the 2 Series, 3 Series LWB, 5 Series LWB, 7 Series, X1, X3, X5, X7, and M340i.",
    highlights: [
      { label: "Location", value: "Mahindra World City, Chengalpattu, Tamil Nadu" },
      { label: "Local Models", value: "10+ Locally Produced Luxury Sedans & SAVs" },
      { label: "Green Energy", value: "100% Renewable Electricity Powered" },
      { label: "Precision QC", value: "German DIN Standards & Laser Alignment" },
    ],
    cta: "Explore Locally Produced Models",
  },
  "MY BMW App": {
    eyebrow: "DIGITAL KEY & REMOTE",
    title: "My BMW App Ecosystem",
    summary:
      "Lock or unlock doors remotely, pre-cool the cabin before stepping out in Indian summers, check live EV battery percentage, and book service visits straight from your smartphone.",
    highlights: [
      { label: "Remote 3D View", value: "Live 360° surround camera check from phone" },
      { label: "Digital Key Plus", value: "Unlock & start your BMW using Smartphone UWB" },
      { label: "Remote Climate", value: "Pre-condition AC cabin temperature anytime" },
      { label: "EV Charge Planner", value: "Track kWh, charging curve & nearby DC chargers" },
    ],
    cta: "Explore Electric Fleet",
  },
  "BMW ConnectedDrive": {
    eyebrow: "INTELLIGENT COCKPIT",
    title: "BMW ConnectedDrive & OS 9",
    summary:
      "Seamless over-the-air software upgrades, BMW Intelligent Personal Assistant ('Hey BMW'), real-time traffic navigation, and wireless Apple CarPlay & Android Auto.",
    highlights: [
      { label: "Voice Genius", value: "Natural 'Hey BMW' cabin & navigation control" },
      { label: "OTA Upgrades", value: "Remote Software Upgrades directly over 5G" },
      { label: "Intelligent eCall", value: "Automatic emergency SOS in severe impact" },
      { label: "Curved Display", value: "12.3\" Instrument Cluster + 14.9\" Control Screen" },
    ],
    cta: "Open Launch Cockpit",
  },
  Warranties: {
    eyebrow: "PEACE OF MIND",
    title: "BMW Repair Inclusive & BSI Packages",
    summary:
      "Comprehensive maintenance and extended repair packages designed to keep your BMW performing at factory specification with 100% genuine BMW OEM parts.",
    highlights: [
      { label: "Standard Warranty", value: "2 Years / Unlimited Kilometres" },
      { label: "Repair Inclusive (BRI)", value: "Extendable up to 10 Years / 2,00,000 km" },
      { label: "Service Inclusive (BSI)", value: "Covers oil, filters, brake pads & labour" },
      { label: "High-Voltage Battery", value: "8 Years / 1,60,000 km Warranty on BMW i" },
    ],
    cta: "Book a Service Appointment",
  },
  "Legal Disclaimer/Imprint": {
    eyebrow: "LEGAL NOTICE",
    title: "Legal Disclaimer & Imprint",
    summary:
      "This interactive web experience is an independent luxury concept showcase created by Student Web Solutions. Prices shown are indicative ex-showroom India figures and subject to dealership terms.",
    highlights: [
      { label: "Showcase Type", value: "Interactive Concept Portfolio Demo" },
      { label: "Pricing Note", value: "Ex-showroom India (RTO, Insurance & TCS extra)" },
      { label: "Trademarks", value: "BMW, M, and i marks belong to BMW AG" },
      { label: "Developer", value: "Student Web Solutions · Vita, Maharashtra" },
    ],
    cta: "Back to Showroom",
  },
  "Privacy Policy": {
    eyebrow: "DATA PROTECTION",
    title: "Privacy Policy",
    summary:
      "All account logins, test drive enquiries, saved configurations, and service requests in this demo are stored locally inside your own browser's localStorage and are never sold to third parties.",
    highlights: [
      { label: "Storage Method", value: "Local Browser Storage (Client-Side Only)" },
      { label: "WhatsApp Redirect", value: "Triggered only when you click Confirm" },
      { label: "Cookie Consent", value: "Editable or revocable anytime" },
      { label: "User Control", value: "Delete leads anytime from Admin Portal" },
    ],
    cta: "Close Policy",
  },
  "Cookie Policy": {
    eyebrow: "PREFERENCES",
    title: "Cookie Policy & Consent",
    summary:
      "We store only essential browser preferences such as your cookie banner choice, logged-in session, and saved garage configurations.",
    highlights: [
      { label: "Essential Storage", value: "Session state & saved BMW builds" },
      { label: "Analytics Cookies", value: "Disabled in local concept mode" },
      { label: "Reset Consent", value: "You can re-open the Cookie Banner below" },
      { label: "Compliance", value: "Transparent opt-in / reject controls" },
    ],
    cta: "Reset Cookie Banner",
  },
  "Contact Us": {
    eyebrow: "GET IN TOUCH",
    title: "Contact BMW Showroom & Developer",
    summary:
      "Have a question about any BMW model, finance plan, or want a custom interactive website like this built for your business?",
    highlights: [
      { label: "BMW Concierge", value: "1800 102 2269 · contact.india@bmw.in" },
      { label: "WhatsApp Desk", value: "+91 79723 14674" },
      { label: "Location", value: "Maharashtra, India" },
      { label: "Built By", value: "Student Web Solutions" },
    ],
    cta: "Message on WhatsApp",
  },
};

const MARQUEE_ITEMS = [
  "THE ULTIMATE DRIVING MACHINE",
  "///M POWER ENGINEERING",
  "#BORNELECTRIC",
  "BMW 7 SERIES ICONIC GLOW",
  "VISION NEUE KLASSE",
  "X6 M60i V8 TWINPOWER",
  "ZERO LOCAL EMISSIONS",
];

const TELEMETRY_STATS = [
  { target: 727, decimals: 0, suffix: " HP", label: "Peak BMW M Hybrid Output" },
  { target: 3.5, decimals: 1, suffix: " s", label: "Fastest 0–100 km/h Sprint" },
  { target: 635, decimals: 0, suffix: " km", label: "Max WLTP Electric Range" },
  { target: 25, decimals: 0, suffix: "+", label: "2026 BMW India Lineup" },
];

const DEFAULT_LEADS = [
  {
    id: "TD-101",
    model: "BMW 7 Series",
    name: "Rohan Deshmukh",
    phone: "+91 98220 11223",
    city: "Pune",
    date: "2026-12-12",
    userEmail: "user@bmw.in",
    status: "Approved",
    createdAt: "Today, 10:15 AM",
  },
  {
    id: "TD-102",
    model: "BMW X6 M60i",
    name: "Siddharth Kulkarni",
    phone: "+91 97650 88412",
    city: "Mumbai",
    date: "2026-12-15",
    userEmail: "siddharth@mail.com",
    status: "Pending",
    createdAt: "Today, 02:40 PM",
  },
];

const DEFAULT_SERVICES = [
  {
    id: "SRV-501",
    model: "BMW X1 Long Wheelbase",
    regNo: "MH 10 DX 7468",
    serviceType: "Periodic BSI Maintenance",
    name: "Atharv Bodhe",
    phone: "+91 79723 14674",
    date: "2026-12-18",
    userEmail: "user@bmw.in",
    status: "Scheduled",
  },
];

const DEFAULT_USERS = [
  { name: "Atharv Bodhe", email: "user@bmw.in", pass: "bmw123", role: "user", city: "Vita, MH" },
  { name: "BMW Admin", email: "admin@bmw.in", pass: "admin123", role: "admin", city: "Pune HQ" },
];

function loadLS(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

// ==========================================
// LOUD & HEAVY WEB AUDIO ENGINE SYNTHESIZER
// ==========================================
let audioCtx = null;
let compressorNode = null;

function ensureAudioCtx() {
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    audioCtx = new AudioCtx();
    compressorNode = audioCtx.createDynamicsCompressor();
    compressorNode.threshold.setValueAtTime(-16, audioCtx.currentTime);
    compressorNode.knee.setValueAtTime(18, audioCtx.currentTime);
    compressorNode.ratio.setValueAtTime(6, audioCtx.currentTime);
    compressorNode.attack.setValueAtTime(0.004, audioCtx.currentTime);
    compressorNode.release.setValueAtTime(0.18, audioCtx.currentTime);
    compressorNode.connect(audioCtx.destination);
  }
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function getMasterOut(c) {
  return compressorNode || c.destination;
}

function playIgnitionSound(type = "v8") {
  const c = ensureAudioCtx();
  if (!c) return;
  const now = c.currentTime;
  const out = getMasterOut(c);

  if (type === "ev") {
    [165, 246.94, 329.63, 493.88, 659.25].forEach((freq, i) => {
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = i % 2 === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq * 0.55, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.12, now + 0.75);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.85, now + 1.5);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.24 / (i * 0.6 + 1), now + 0.25);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);
      osc.connect(gain);
      gain.connect(out);
      osc.start(now);
      osc.stop(now + 1.65);
    });
    return;
  }

  const baseFreq = type === "v8" ? 44 : 58;
  const filter = c.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(280, now);
  filter.frequency.exponentialRampToValueAtTime(1450, now + 0.28);
  filter.frequency.exponentialRampToValueAtTime(340, now + 1.45);
  filter.Q.setValueAtTime(3.2, now);

  const master = c.createGain();
  master.gain.setValueAtTime(0.001, now);
  master.gain.exponentialRampToValueAtTime(0.68, now + 0.09);
  master.gain.setValueAtTime(0.58, now + 0.42);
  master.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);

  filter.connect(master);
  master.connect(out);

  const sub = c.createOscillator();
  const subGain = c.createGain();
  sub.type = "sine";
  sub.frequency.setValueAtTime(38, now);
  sub.frequency.exponentialRampToValueAtTime(92, now + 0.22);
  sub.frequency.exponentialRampToValueAtTime(42, now + 1.4);
  subGain.gain.setValueAtTime(0.001, now);
  subGain.gain.exponentialRampToValueAtTime(0.65, now + 0.08);
  subGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);
  sub.connect(subGain);
  subGain.connect(out);
  sub.start(now);
  sub.stop(now + 1.55);

  [baseFreq, baseFreq * 1.5, baseFreq * 2.01, baseFreq * 3.02].forEach((f, idx) => {
    const osc = c.createOscillator();
    osc.type = idx < 2 ? "sawtooth" : "square";
    osc.frequency.setValueAtTime(f * 0.75, now);
    osc.frequency.exponentialRampToValueAtTime(f * 2.75, now + 0.3);
    osc.frequency.exponentialRampToValueAtTime(f * 1.15, now + 1.45);
    osc.connect(filter);
    osc.start(now);
    osc.stop(now + 1.55);
  });
}

function playExhaustBurble() {
  const c = ensureAudioCtx();
  if (!c) return;
  const out = getMasterOut(c);
  for (let i = 0; i < 4; i++) {
    const t = c.currentTime + i * (0.09 + Math.random() * 0.08);
    const osc = c.createOscillator();
    const filter = c.createBiquadFilter();
    const gain = c.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(115 + Math.random() * 60, t);
    osc.frequency.exponentialRampToValueAtTime(36, t + 0.08);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(900, t);

    gain.gain.setValueAtTime(0.001, t);
    gain.gain.exponentialRampToValueAtTime(0.45, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.085);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(out);

    osc.start(t);
    osc.stop(t + 0.095);
  }
}

function playLaunchSweep(type = "v8", durationSec = 2.6) {
  const c = ensureAudioCtx();
  if (!c) return;
  const now = c.currentTime;
  const out = getMasterOut(c);

  const filter = c.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(type === "ev" ? 650 : 380, now);
  filter.frequency.exponentialRampToValueAtTime(type === "ev" ? 3100 : 1950, now + durationSec);

  const gain = c.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(type === "ev" ? 0.32 : 0.55, now + 0.18);
  gain.gain.setValueAtTime(type === "ev" ? 0.28 : 0.5, now + durationSec - 0.35);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec + 0.15);

  filter.connect(gain);
  gain.connect(out);

  const freqs = type === "ev" ? [140, 280, 420] : type === "v8" ? [56, 84, 112] : [70, 105, 140];
  freqs.forEach((startF, idx) => {
    const osc = c.createOscillator();
    osc.type = type === "ev" ? "sine" : idx === 0 ? "sawtooth" : "square";
    osc.frequency.setValueAtTime(startF, now);
    if (type !== "ev") {
      osc.frequency.exponentialRampToValueAtTime(startF * 3.2, now + durationSec * 0.48);
      osc.frequency.setValueAtTime(startF * 2.1, now + durationSec * 0.51);
      osc.frequency.exponentialRampToValueAtTime(startF * 3.9, now + durationSec);
    } else {
      osc.frequency.exponentialRampToValueAtTime(startF * 3.5, now + durationSec);
    }
    osc.connect(filter);
    osc.start(now);
    osc.stop(now + durationSec + 0.2);
  });
}

// ==========================================
// UI & CINEMATIC COMPONENTS
// ==========================================
function BmwRoundel({ className = "w-10 h-10" }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-label="BMW Logo">
      <circle cx="50" cy="50" r="48" fill="#0B0C0F" stroke="#D1D5DB" strokeWidth="3.5" />
      <circle cx="50" cy="50" r="32" fill="#FFFFFF" stroke="#9CA3AF" strokeWidth="1.5" />
      <path d="M50 50 L50 18 A32 32 0 0 0 18 50 Z" fill="#1C69D4" />
      <path d="M50 50 L82 50 A32 32 0 0 1 50 82 Z" fill="#1C69D4" />
      <text x="50" y="15" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" letterSpacing="2">
        BMW
      </text>
    </svg>
  );
}

function SafeCarImg({ src, alt, className = "", badge = "BMW" }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#101520] via-[#07090E] to-black p-4">
        <span className="text-3xl font-black tracking-[0.3em] text-white/15 uppercase">{badge}</span>
        <span className="text-[10px] tracking-[0.22em] text-white/40 uppercase mt-2">
          Save {src}
        </span>
      </div>
    );
  }

  return <img src={src} alt={alt} onError={() => setFailed(true)} className={className} />;
}

function TiltCard({ children, onClick, className = "", glowColor = "#1C69D4" }) {
  const cardRef = useRef(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    gsap.to(el, {
      rotateX: (0.5 - py) * 9,
      rotateY: (px - 0.5) * 9,
      transformPerspective: 1000,
      duration: 0.35,
      ease: "power2.out",
    });
    setSpot({ x: px * 100, y: py * 100, active: true });
  };

  const handleLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    gsap.to(el, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: "elastic.out(1, 0.5)",
    });
    setSpot((s) => ({ ...s, active: false }));
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ transformStyle: "preserve-3d" }}
      className={`relative will-change-transform car-sheen ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 z-10"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, ${glowColor}26, transparent 60%)`,
        }}
      />
      {children}
    </div>
  );
}

function CinematicFX({ accent = "#1C69D4", modeId = "executive" }) {
  const canvasRef = useRef(null);
  const cursorRingRef = useRef(null);
  const cursorDotRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let rafId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const speedMultiplier = modeId === "sport" ? 2.4 : modeId === "electric" ? 1.5 : 0.9;
    const particles = Array.from({ length: 48 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      len: Math.random() * 45 + 14,
      speed: (Math.random() * 1.4 + 0.4) * speedMultiplier,
      alpha: Math.random() * 0.28 + 0.06,
      size: Math.random() * 1.5 + 0.5,
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.speed;
        if (p.x - p.len > canvas.width) {
          p.x = -p.len;
          p.y = Math.random() * canvas.height;
        }
        const grad = ctx.createLinearGradient(p.x - p.len, p.y, p.x, p.y);
        grad.addColorStop(0, "transparent");
        grad.addColorStop(1, accent);
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.strokeStyle = grad;
        ctx.lineWidth = p.size;
        ctx.beginPath();
        ctx.moveTo(p.x - p.len, p.y);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
        ctx.restore();
      }
      rafId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [accent, modeId]);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const ring = cursorRingRef.current;
    const dot = cursorDotRef.current;
    if (!ring || !dot) return;

    const xRing = gsap.quickTo(ring, "x", { duration: 0.32, ease: "power3" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.32, ease: "power3" });
    const xDot = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power2" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power2" });

    const onMove = (e) => {
      xRing(e.clientX);
      yRing(e.clientY);
      xDot(e.clientX);
      yDot(e.clientY);
    };

    const onOver = (e) => {
      if (e.target.closest("button, a, select, input")) {
        gsap.to(ring, { scale: 1.75, borderColor: accent, duration: 0.25 });
      }
    };

    const onOut = (e) => {
      if (e.target.closest("button, a, select, input")) {
        gsap.to(ring, { scale: 1, borderColor: "rgba(255,255,255,0.45)", duration: 0.25 });
      }
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
    };
  }, [accent]);

  return (
    <>
      <canvas ref={canvasRef} className="fixed inset-0 z-[1] pointer-events-none opacity-80" aria-hidden="true" />
      <div
        ref={cursorRingRef}
        className="hidden lg:block fixed top-0 left-0 w-9 h-9 -ml-[18px] -mt-[18px] rounded-full border border-white/45 pointer-events-none z-[90] mix-blend-screen"
        style={{ boxShadow: `0 0 22px ${accent}55` }}
      />
      <div
        ref={cursorDotRef}
        className="hidden lg:block fixed top-0 left-0 w-1.5 h-1.5 -ml-[3px] -mt-[3px] rounded-full pointer-events-none z-[90]"
        style={{ backgroundColor: accent }}
      />
    </>
  );
}

function IgnitionPreloader() {
  const [phase, setPhase] = useState("ready");

  const triggerIgnition = (withSound = true) => {
    if (phase !== "ready") return;
    if (withSound) playIgnitionSound("v8");
    setPhase("launching");
    setTimeout(() => setPhase("done"), 900);
  };

  useEffect(() => {
    const timer = setTimeout(() => triggerIgnition(false), 5000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className={`fixed inset-0 z-[80] flex flex-col items-center justify-center bg-[#040508] transition-all duration-700 ${
        phase === "launching" ? "opacity-0 scale-110 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bmw-m-stripe opacity-40" />
      <p className="text-[11px] uppercase tracking-[0.42em] text-white/55 mb-8">
        BMW INDIA · DIGITAL FLAGSHIP
      </p>

      <button
        onClick={() => triggerIgnition(true)}
        className="group relative w-36 h-36 rounded-full bg-gradient-to-b from-[#2A2D34] to-[#0E1015] p-2.5 shadow-[0_0_70px_rgba(226,39,24,0.45)] border border-white/20 hover:scale-105 transition-transform cursor-pointer"
      >
        <div className="w-full h-full rounded-full bg-gradient-to-b from-[#E22718] via-[#B91C1C] to-[#7F1D1D] flex flex-col items-center justify-center border border-white/25 shadow-inner">
          <span className="text-[9px] font-bold tracking-[0.26em] text-white/85 uppercase">START</span>
          <Power className="w-6 h-6 text-white my-1 group-hover:scale-110 transition-transform" />
          <span className="text-[9px] font-bold tracking-[0.26em] text-white/85 uppercase">ENGINE</span>
        </div>
        <span className="absolute inset-0 rounded-full border border-[#E22718]/60 animate-ping opacity-40 pointer-events-none" />
      </button>

      <p className="mt-8 text-xs uppercase tracking-[0.3em] text-white/75">
        Tap Ignition for Loud V8 Cold Start 🔊
      </p>
      <button
        onClick={() => triggerIgnition(false)}
        className="mt-3 text-[10px] uppercase tracking-[0.25em] text-white/35 hover:text-white cursor-pointer"
      >
        Skip Silent →
      </button>
    </div>
  );
}

// ==========================================
// CAR RPM METER & RACE PEDAL MODAL
// ==========================================
function CarRpmModal({ car, onClose, accent }) {
  const maxRpm = car.maxRpm || (car.soundType === "ev" ? 14000 : 7600);
  const idleRpm = car.soundType === "ev" ? 0 : 900;

  const [rpm, setRpm] = useState(idleRpm);
  const [racing, setRacing] = useState(false);

  const racingRef = useRef(false);
  const rpmRef = useRef(idleRpm);
  const synthRef = useRef(null);

  const startLiveSynth = () => {
    const c = ensureAudioCtx();
    if (!c) return null;
    const out = getMasterOut(c);

    const filter = c.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(car.soundType === "ev" ? 450 : 280, c.currentTime);
    filter.Q.setValueAtTime(3.0, c.currentTime);

    const gain = c.createGain();
    gain.gain.setValueAtTime(0.001, c.currentTime);
    gain.gain.exponentialRampToValueAtTime(car.soundType === "ev" ? 0.28 : 0.58, c.currentTime + 0.08);

    filter.connect(gain);
    gain.connect(out);

    const baseFreqs =
      car.soundType === "ev"
        ? [130, 260, 390]
        : car.soundType === "v8"
        ? [46, 69, 92, 138]
        : [60, 90, 120, 180];

    const oscs = baseFreqs.map((f, idx) => {
      const osc = c.createOscillator();
      osc.type = car.soundType === "ev" ? (idx === 0 ? "sine" : "triangle") : idx < 2 ? "sawtooth" : "square";
      osc.frequency.setValueAtTime(f, c.currentTime);
      osc.connect(filter);
      osc.start();
      return { osc, base: f };
    });

    return { c, oscs, filter, gain };
  };

  const stopLiveSynth = () => {
    if (!synthRef.current) return;
    const { c, oscs, gain } = synthRef.current;
    try {
      gain.gain.setTargetAtTime(0.0001, c.currentTime, 0.06);
      setTimeout(() => {
        oscs.forEach(({ osc }) => {
          try {
            osc.stop();
            osc.disconnect();
          } catch {
            // ignore
          }
        });
      }, 180);
    } catch {
      // ignore
    }
    synthRef.current = null;
  };

  const pressThrottle = () => {
    if (racingRef.current) return;
    racingRef.current = true;
    setRacing(true);
    if (!synthRef.current) synthRef.current = startLiveSynth();
  };

  const releaseThrottle = () => {
    if (!racingRef.current) return;
    racingRef.current = false;
    setRacing(false);
    const wasHighRpm = rpmRef.current > maxRpm * 0.58;
    stopLiveSynth();
    if (wasHighRpm && car.soundType !== "ev") playExhaustBurble();
  };

  useEffect(() => {
    playIgnitionSound(car.soundType);
    let rafId;
    const loop = () => {
      if (racingRef.current) {
        const step = (maxRpm - idleRpm) * 0.032;
        rpmRef.current = Math.min(maxRpm, rpmRef.current + step);
        if (rpmRef.current >= maxRpm - 60) {
          rpmRef.current = maxRpm - Math.random() * 260;
        }
      } else {
        const drop = (maxRpm - idleRpm) * 0.042;
        rpmRef.current = Math.max(idleRpm, rpmRef.current - drop);
      }

      const cur = Math.round(rpmRef.current);
      setRpm(cur);

      if (synthRef.current) {
        const { c, oscs, filter } = synthRef.current;
        const ratio = (cur - idleRpm) / Math.max(1, maxRpm - idleRpm);
        const mult = car.soundType === "ev" ? 1 + ratio * 3.2 : 1 + ratio * 3.6;
        oscs.forEach(({ osc, base }) => {
          osc.frequency.setTargetAtTime(base * mult, c.currentTime, 0.02);
        });
        filter.frequency.setTargetAtTime(
          car.soundType === "ev" ? 450 + ratio * 2800 : 280 + ratio * 2100,
          c.currentTime,
          0.02
        );
      }
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    const onKeyDown = (e) => {
      if (e.code === "Space" || e.key === "w" || e.key === "W" || e.key === "ArrowUp") {
        e.preventDefault();
        pressThrottle();
      } else if (e.key === "Escape") {
        onClose();
      }
    };
    const onKeyUp = (e) => {
      if (e.code === "Space" || e.key === "w" || e.key === "W" || e.key === "ArrowUp") {
        releaseThrottle();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      stopLiveSynth();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [car]);

  const rpmRatio = Math.min(1, Math.max(0, (rpm - idleRpm) / Math.max(1, maxRpm - idleRpm)));
  const needleAngle = -130 + rpmRatio * 260;
  const isRedline = rpmRatio > 0.82;
  const gearLabel =
    car.soundType === "ev"
      ? racing
        ? "E-BOOST"
        : "D"
      : rpm < idleRpm + 400
      ? "N"
      : rpmRatio < 0.45
      ? "M1"
      : rpmRatio < 0.78
      ? "M2"
      : "M3";
  const activeColor = isRedline ? "#E22718" : accent;

  return (
    <div onClick={onClose} className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl">
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl bg-gradient-to-b from-[#0D1119] to-[#05060A] border border-white/20 overflow-hidden shadow-[0_0_90px_rgba(0,0,0,0.95)]"
      >
        <div className="bmw-m-stripe h-[3px] w-full" />
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.32em]" style={{ color: activeColor }}>
              BMW LIVE DYNO &amp; RPM TACHOMETER
            </p>
            <h3 className="text-xl sm:text-2xl font-light mt-0.5">{car.name || car.shortName || car.title}</h3>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 border border-white/25 hover:bg-white hover:text-black flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid md:grid-cols-12 gap-6 p-6 sm:p-8 items-center">
          <div className="md:col-span-5 space-y-4">
            <div
              className="relative h-52 border overflow-hidden transition-all duration-200"
              style={{
                borderColor: racing ? activeColor : "rgba(255,255,255,0.15)",
                boxShadow: racing ? `0 0 45px ${activeColor}66` : "none",
              }}
            >
              <SafeCarImg
                src={car.image}
                alt={car.name || car.shortName || "BMW"}
                className={`w-full h-full object-cover transition-transform duration-150 ${racing ? "scale-105" : "scale-100"}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px]">
                <span className="px-2.5 py-0.5 bg-black/75 border border-white/20 uppercase tracking-widest">
                  {car.power || "BMW M"}
                </span>
                <span className="px-2.5 py-0.5 bg-black/75 border border-white/20 uppercase tracking-widest">
                  {car.torque || "TwinPower"}
                </span>
              </div>
            </div>

            <button
              onClick={() => playIgnitionSound(car.soundType)}
              className="w-full py-3 border border-white/25 hover:border-white text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" /> Cold Start Ignition Sound
            </button>

            <p className="text-[11px] text-white/50 text-center">
              Tip: Hold <strong className="text-white">RACE</strong> button or press{" "}
              <strong className="text-white">SPACEBAR</strong> on keyboard!
            </p>
          </div>

          <div className="md:col-span-7 flex flex-col items-center">
            <div className="flex items-center gap-2 mb-4">
              {Array.from({ length: 10 }).map((_, idx) => {
                const lit = rpmRatio >= (idx + 1) / 10;
                const ledColor = idx < 4 ? "#1C69D4" : idx < 7 ? "#F59E0B" : "#E22718";
                return (
                  <span
                    key={idx}
                    className={`w-4 h-2 rounded-xs transition-all duration-75 ${lit && isRedline ? "animate-ping" : ""}`}
                    style={{
                      backgroundColor: lit ? ledColor : "rgba(255,255,255,0.12)",
                      boxShadow: lit ? `0 0 12px ${ledColor}` : "none",
                    }}
                  />
                );
              })}
            </div>

            <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
              <svg viewBox="0 0 240 240" className="w-full h-full">
                <circle cx="120" cy="120" r="108" fill="#07090F" stroke="rgba(255,255,255,0.14)" strokeWidth="2" />
                <circle
                  cx="120"
                  cy="120"
                  r="94"
                  fill="none"
                  stroke={activeColor}
                  strokeWidth="10"
                  strokeDasharray={`${rpmRatio * 425} 600`}
                  strokeLinecap="round"
                  transform="rotate(140 120 120)"
                />
                {Array.from({ length: 9 }).map((_, i) => {
                  const deg = -130 + (i / 8) * 260;
                  const rad = ((deg - 90) * Math.PI) / 180;
                  const x1 = 120 + Math.cos(rad) * 76;
                  const y1 = 120 + Math.sin(rad) * 76;
                  const x2 = 120 + Math.cos(rad) * 86;
                  const y2 = 120 + Math.sin(rad) * 86;
                  const tx = 120 + Math.cos(rad) * 62;
                  const ty = 120 + Math.sin(rad) * 62;
                  const labelNum = Math.round(((i / 8) * maxRpm) / 1000);
                  return (
                    <g key={i}>
                      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={i >= 7 ? "#E22718" : "rgba(255,255,255,0.6)"} strokeWidth="2" />
                      <text x={tx} y={ty + 3} textAnchor="middle" fill={i >= 7 ? "#FF6B60" : "rgba(255,255,255,0.75)"} fontSize="10" fontWeight="600">
                        {labelNum}
                      </text>
                    </g>
                  );
                })}
                <g transform={`rotate(${needleAngle} 120 120)`}>
                  <polygon points="118,120 122,120 120,34" fill={activeColor} />
                </g>
                <circle cx="120" cy="120" r="24" fill="#0E121B" stroke="rgba(255,255,255,0.25)" strokeWidth="2" />
                <text x="120" y="124" textAnchor="middle" fill={activeColor} fontSize="12" fontWeight="800">
                  {gearLabel}
                </text>
              </svg>

              <div className="absolute bottom-4 text-center">
                <p className="text-2xl sm:text-3xl font-bold tabular-nums tracking-tight text-white">
                  {rpm.toLocaleString("en-IN")}
                </p>
                <p className="text-[9px] uppercase tracking-[0.28em] text-white/50">
                  {car.soundType === "ev" ? "E-MOTOR RPM" : "RPM × 1000"}
                </p>
              </div>
            </div>

            <button
              onMouseDown={pressThrottle}
              onMouseUp={releaseThrottle}
              onMouseLeave={releaseThrottle}
              onTouchStart={(e) => {
                e.preventDefault();
                pressThrottle();
              }}
              onTouchEnd={releaseThrottle}
              className="mt-4 w-full max-w-sm py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.26em] text-white select-none transition-transform active:scale-95 flex items-center justify-center gap-2.5 cursor-pointer"
              style={{
                backgroundColor: racing ? "#E22718" : activeColor,
                boxShadow: racing ? "0 0 45px rgba(226,39,24,0.75)" : `0 0 28px ${activeColor}55`,
              }}
            >
              <Flame className="w-5 h-5" />
              {racing ? "FULL THROTTLE — REVVING!" : "HOLD TO RACE (ACCELERATE)"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// USER & ADMIN LOGIN + DASHBOARD PORTAL
// ==========================================
function AuthPortalPage({
  accent,
  initialTab = "user",
  currentUser,
  users,
  leads,
  services,
  savedBuilds,
  subscribers,
  onLogin,
  onRegister,
  onLogout,
  onUpdateLeadStatus,
  onDeleteLead,
  onDeleteService,
  onBackHome,
}) {
  const [roleTab, setRoleTab] = useState(initialTab); // "user" | "admin"
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState(initialTab === "admin" ? "admin@bmw.in" : "user@bmw.in");
  const [password, setPassword] = useState(initialTab === "admin" ? "admin123" : "bmw123");
  const [fullName, setFullName] = useState("");
  const [city, setCity] = useState("Vita, Maharashtra");
  const [error, setError] = useState("");
  const [adminView, setAdminView] = useState("leads"); // leads | services | users

  useEffect(() => {
    setRoleTab(initialTab);
    setIsSignup(false);
    setError("");
    if (initialTab === "admin") {
      setEmail("admin@bmw.in");
      setPassword("admin123");
    } else {
      setEmail("user@bmw.in");
      setPassword("bmw123");
    }
  }, [initialTab]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (roleTab === "user" && isSignup) {
      if (!fullName.trim()) {
        setError("Please enter your full name.");
        return;
      }
      const res = onRegister({ name: fullName.trim(), email: email.trim(), pass: password, city });
      if (!res.ok) setError(res.msg);
      return;
    }

    const res = onLogin(email.trim(), password, roleTab);
    if (!res.ok) setError(res.msg);
  };

  // --- LOGGED-IN ADMIN DASHBOARD ---
  if (currentUser?.role === "admin") {
    return (
      <div className="pt-28 pb-24 px-5 sm:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6 mb-8">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#E22718]/20 border border-[#E22718]/50 text-[#FF7A70] text-[10px] font-bold uppercase tracking-[0.28em]">
              <Shield className="w-3.5 h-3.5" /> BMW DEALERSHIP ADMIN CONSOLE
            </span>
            <h1 className="text-chrome text-3xl sm:text-5xl font-light mt-2">
              Welcome, {currentUser.name}
            </h1>
          </div>
          <div className="flex gap-3">
            <button
              onClick={onBackHome}
              className="px-5 py-2.5 border border-white/25 hover:border-white text-xs uppercase tracking-[0.18em] cursor-pointer"
            >
              View Showroom
            </button>
            <button
              onClick={onLogout}
              className="px-5 py-2.5 bg-[#E22718] hover:bg-[#B91C1C] text-xs font-semibold uppercase tracking-[0.18em] flex items-center gap-2 cursor-pointer"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>

        {/* Admin Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {[
            { label: "Test Drive Leads", val: leads.length, icon: Car },
            { label: "Service Bookings", val: services.length, icon: Wrench },
            { label: "Registered Users", val: users.filter((u) => u.role === "user").length, icon: Users },
            { label: "Newsletter Signups", val: subscribers.length, icon: CheckCircle2 },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="p-6 bg-white/[0.03] border border-white/10">
                <div className="flex items-center justify-between text-white/50 mb-3">
                  <span className="text-[10px] uppercase tracking-[0.22em]">{stat.label}</span>
                  <Icon className="w-4 h-4" style={{ color: accent }} />
                </div>
                <p className="text-4xl font-light text-white tabular-nums">{stat.val}</p>
              </div>
            );
          })}
        </div>

        {/* Admin Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {[
            { id: "leads", label: `Test Drive Leads (${leads.length})` },
            { id: "services", label: `Service Appointments (${services.length})` },
            { id: "users", label: `Users & Subscribers (${users.length})` },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setAdminView(t.id)}
              className={`px-5 py-2.5 text-xs uppercase tracking-[0.18em] border cursor-pointer ${
                adminView === t.id
                  ? "bg-white text-black border-white font-semibold"
                  : "border-white/15 text-white/70 hover:border-white/50"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Admin Data Tables */}
        {adminView === "leads" && (
          <div className="bg-white/[0.03] border border-white/10 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-white/10 text-[10px] uppercase tracking-[0.2em] text-white/50 bg-black/40">
                <tr>
                  <th className="p-4">ID</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Model</th>
                  <th className="p-4">City &amp; Date</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {leads.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-white/50">
                      No test drive requests yet.
                    </td>
                  </tr>
                ) : (
                  leads.map((l) => (
                    <tr key={l.id} className="hover:bg-white/[0.02]">
                      <td className="p-4 font-mono text-white/60">{l.id}</td>
                      <td className="p-4">
                        <p className="font-semibold text-white">{l.name}</p>
                        <p className="text-white/50">{l.phone}</p>
                      </td>
                      <td className="p-4 font-medium" style={{ color: accent }}>
                        {l.model}
                      </td>
                      <td className="p-4 text-white/70">
                        {l.city} · {l.date || "Flexible"}
                      </td>
                      <td className="p-4">
                        <span
                          className={`px-2.5 py-1 text-[10px] uppercase tracking-wider font-semibold ${
                            l.status === "Completed"
                              ? "bg-emerald-500/20 text-emerald-300"
                              : l.status === "Approved"
                              ? "bg-[#1C69D4]/25 text-[#6EB2FF]"
                              : "bg-amber-500/20 text-amber-300"
                          }`}
                        >
                          {l.status}
                        </span>
                      </td>
                      <td className="p-4 text-right space-x-2 whitespace-nowrap">
                        <select
                          value={l.status}
                          onChange={(e) => onUpdateLeadStatus(l.id, e.target.value)}
                          className="bg-black border border-white/20 px-2.5 py-1 text-[11px] text-white"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Approved">Approved</option>
                          <option value="Completed">Completed</option>
                        </select>
                        <button
                          onClick={() => onDeleteLead(l.id)}
                          className="p-1.5 border border-white/15 hover:border-[#E22718] hover:text-[#E22718] inline-flex cursor-pointer"
                          title="Delete Lead"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {adminView === "services" && (
          <div className="bg-white/[0.03] border border-white/10 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-white/10 text-[10px] uppercase tracking-[0.2em] text-white/50 bg-black/40">
                <tr>
                  <th className="p-4">ID</th>
                  <th className="p-4">Owner</th>
                  <th className="p-4">Vehicle &amp; Reg No</th>
                  <th className="p-4">Service Type</th>
                  <th className="p-4">Date</th>
                  <th className="p-4 text-right">Remove</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {services.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-white/50">
                      No service bookings yet.
                    </td>
                  </tr>
                ) : (
                  services.map((s) => (
                    <tr key={s.id} className="hover:bg-white/[0.02]">
                      <td className="p-4 font-mono text-white/60">{s.id}</td>
                      <td className="p-4">
                        <p className="font-semibold text-white">{s.name}</p>
                        <p className="text-white/50">{s.phone}</p>
                      </td>
                      <td className="p-4">
                        <p className="text-white">{s.model}</p>
                        <p className="text-[11px] font-mono text-white/50">{s.regNo}</p>
                      </td>
                      <td className="p-4 text-white/80">{s.serviceType}</td>
                      <td className="p-4 text-white/70">{s.date}</td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => onDeleteService(s.id)}
                          className="p-1.5 border border-white/15 hover:border-[#E22718] hover:text-[#E22718] inline-flex cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {adminView === "users" && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/[0.03] border border-white/10 p-6 space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-[0.22em]">Registered Accounts</h3>
              <div className="space-y-3">
                {users.map((u) => (
                  <div key={u.email} className="p-3.5 bg-black/40 border border-white/10 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-semibold text-white">{u.name}</p>
                      <p className="text-white/50">{u.email} · {u.city}</p>
                    </div>
                    <span className="px-2.5 py-0.5 border border-white/20 text-[10px] uppercase tracking-wider">
                      {u.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/[0.03] border border-white/10 p-6 space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-[0.22em]">Newsletter Subscribers</h3>
              {subscribers.length === 0 ? (
                <p className="text-xs text-white/50">No newsletter signups yet.</p>
              ) : (
                <div className="space-y-2">
                  {subscribers.map((sub, i) => (
                    <div key={i} className="p-3 bg-black/40 border border-white/10 text-xs text-white/80">
                      {sub}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  // --- LOGGED-IN USER GARAGE DASHBOARD ---
  if (currentUser?.role === "user") {
    const myLeads = leads.filter((l) => !l.userEmail || l.userEmail === currentUser.email);
    const myServices = services.filter((s) => !s.userEmail || s.userEmail === currentUser.email);

    return (
      <div className="pt-28 pb-24 px-5 sm:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6 mb-10">
          <div>
            <span
              className="inline-flex items-center gap-2 px-3 py-1 border text-[10px] font-bold uppercase tracking-[0.28em]"
              style={{ borderColor: `${accent}80`, backgroundColor: `${accent}20` }}
            >
              <User className="w-3.5 h-3.5" /> MY BMW ID · MEMBER GARAGE
            </span>
            <h1 className="text-chrome text-3xl sm:text-5xl font-light mt-2">
              Hello, {currentUser.name}
            </h1>
            <p className="text-xs text-white/55 mt-1">{currentUser.email} · {currentUser.city}</p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onBackHome}
              className="px-5 py-2.5 border border-white/25 hover:border-white text-xs uppercase tracking-[0.18em] cursor-pointer"
            >
              Explore Cars
            </button>
            <button
              onClick={onLogout}
              className="px-5 py-2.5 bg-white/10 hover:bg-[#E22718] text-xs font-semibold uppercase tracking-[0.18em] flex items-center gap-2 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* My Test Drives */}
          <div className="p-6 bg-white/[0.03] border border-white/10 space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-[0.22em] flex items-center gap-2">
              <Calendar className="w-4 h-4" style={{ color: accent }} /> My Test Drives ({myLeads.length})
            </h3>
            {myLeads.length === 0 ? (
              <p className="text-xs text-white/50">No test drives booked yet.</p>
            ) : (
              myLeads.map((l) => (
                <div key={l.id} className="p-4 bg-black/45 border border-white/10 space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="font-semibold text-white">{l.model}</span>
                    <span className="text-[10px] uppercase tracking-wider" style={{ color: accent }}>
                      {l.status}
                    </span>
                  </div>
                  <p className="text-white/55">{l.city} · {l.date || "Flexible"}</p>
                </div>
              ))
            )}
          </div>

          {/* My Saved Configurator Builds */}
          <div className="p-6 bg-white/[0.03] border border-white/10 space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-[0.22em] flex items-center gap-2">
              <Sliders className="w-4 h-4" style={{ color: accent }} /> Saved Custom Builds ({savedBuilds.length})
            </h3>
            {savedBuilds.length === 0 ? (
              <p className="text-xs text-white/50">Configure any BMW and click Save/WhatsApp to store it here.</p>
            ) : (
              savedBuilds.map((b, idx) => (
                <div key={idx} className="p-4 bg-black/45 border border-white/10 space-y-1 text-xs">
                  <p className="font-semibold text-white">{b.model}</p>
                  <p className="text-white/60">{b.paint} · {b.alloy}</p>
                  <p className="font-semibold mt-1" style={{ color: accent }}>
                    ₹{b.total.toLocaleString("en-IN")}*
                  </p>
                </div>
              ))
            )}
          </div>

          {/* My Service Appointments */}
          <div className="p-6 bg-white/[0.03] border border-white/10 space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-[0.22em] flex items-center gap-2">
              <Wrench className="w-4 h-4" style={{ color: accent }} /> Service History ({myServices.length})
            </h3>
            {myServices.length === 0 ? (
              <p className="text-xs text-white/50">No service appointments scheduled.</p>
            ) : (
              myServices.map((s) => (
                <div key={s.id} className="p-4 bg-black/45 border border-white/10 space-y-1 text-xs">
                  <p className="font-semibold text-white">{s.model} ({s.regNo})</p>
                  <p className="text-white/60">{s.serviceType}</p>
                  <p className="text-[11px] text-emerald-400">{s.date} · {s.status}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    );
  }

  // --- LOGIN / REGISTER SCREEN ---
  return (
    <div className="pt-28 pb-24 px-5 sm:px-8 max-w-xl mx-auto">
      <div className="bg-[#0B0E15] border border-white/15 overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.85)]">
        <div className="bmw-m-stripe h-[3px] w-full" />

        {/* Role Switcher Tabs */}
        <div className="grid grid-cols-2 border-b border-white/10">
          <button
            onClick={() => {
              setRoleTab("user");
              setIsSignup(false);
              setError("");
              setEmail("user@bmw.in");
              setPassword("bmw123");
            }}
            className={`py-4 text-xs font-semibold uppercase tracking-[0.22em] flex items-center justify-center gap-2 cursor-pointer transition-colors ${
              roleTab === "user" ? "bg-white/10 text-white" : "text-white/50 hover:text-white"
            }`}
          >
            <User className="w-4 h-4" /> User Login
          </button>
          <button
            onClick={() => {
              setRoleTab("admin");
              setIsSignup(false);
              setError("");
              setEmail("admin@bmw.in");
              setPassword("admin123");
            }}
            className={`py-4 text-xs font-semibold uppercase tracking-[0.22em] flex items-center justify-center gap-2 cursor-pointer transition-colors ${
              roleTab === "admin" ? "bg-[#E22718]/20 text-white" : "text-white/50 hover:text-white"
            }`}
          >
            <Lock className="w-4 h-4" /> Admin Login
          </button>
        </div>

        <div className="p-7 sm:p-10 space-y-6">
          <div className="text-center">
            <BmwRoundel className="w-12 h-12 mx-auto mb-3" />
            <h1 className="text-2xl sm:text-3xl font-light">
              {roleTab === "admin"
                ? "BMW Dealership Admin"
                : isSignup
                ? "Create Your BMW ID"
                : "Sign in with BMW ID"}
            </h1>
            <p className="text-xs text-white/55 mt-1.5">
              {roleTab === "admin"
                ? "Manage test drive leads, service slots & registered customers."
                : "Access your saved builds, booked test drives & service history."}
            </p>
          </div>

          {error && (
            <div className="p-3 bg-[#E22718]/15 border border-[#E22718]/50 text-xs text-[#FF857B]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {roleTab === "user" && isSignup && (
              <>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.22em] text-white/55 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full bg-black/50 border border-white/20 px-4 py-3 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.22em] text-white/55 mb-1.5">
                    City
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City, State"
                    className="w-full bg-black/50 border border-white/20 px-4 py-3 text-sm text-white"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-[10px] uppercase tracking-[0.22em] text-white/55 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-black/50 border border-white/20 px-4 py-3 text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.22em] text-white/55 mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-black/50 border border-white/20 px-4 py-3 text-sm text-white"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 text-xs font-bold uppercase tracking-[0.22em] text-white cursor-pointer"
              style={{ backgroundColor: roleTab === "admin" ? "#E22718" : accent }}
            >
              {roleTab === "admin"
                ? "Enter Admin Console"
                : isSignup
                ? "Create BMW Account"
                : "Sign In to My BMW"}
            </button>
          </form>

          {/* Demo credentials helper */}
          <div className="p-3.5 bg-white/[0.03] border border-white/10 text-[11px] text-white/60 space-y-1">
            <p className="text-white/85 font-semibold uppercase tracking-wider text-[10px]">
              Quick Demo Login Credentials:
            </p>
            <p>User: <code className="text-white">user@bmw.in</code> / <code className="text-white">bmw123</code></p>
            <p>Admin: <code className="text-white">admin@bmw.in</code> / <code className="text-white">admin123</code></p>
          </div>

          {roleTab === "user" && (
            <p className="text-center text-xs text-white/60">
              {isSignup ? "Already have a BMW ID?" : "New to BMW India?"}{" "}
              <button
                type="button"
                onClick={() => {
                  setIsSignup(!isSignup);
                  setError("");
                  if (!isSignup) {
                    setEmail("");
                    setPassword("");
                  }
                }}
                className="text-white font-semibold underline underline-offset-4 cursor-pointer"
              >
                {isSignup ? "Sign In" : "Create Account"}
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function BmwMarquee({ accent = "#1C69D4" }) {
  const wrapRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const nums = wrapRef.current?.querySelectorAll(".stat-counter");
      nums?.forEach((el) => {
        const target = parseFloat(el.dataset.target || "0");
        const decimals = parseInt(el.dataset.decimals || "0", 10);
        const obj = { val: 0 };

        gsap.to(obj, {
          val: target,
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 85%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = obj.val.toFixed(decimals);
          },
        });
      });
    }, wrapRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={wrapRef} className="relative z-10 border-y border-white/10 bg-black/50 backdrop-blur-md">
      <div className="overflow-hidden py-4 border-b border-white/10">
        <div className="animate-bmw-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((txt, idx) => (
            <span
              key={idx}
              className="mx-8 text-xs sm:text-sm font-semibold uppercase tracking-[0.34em] text-white/75 flex items-center gap-8 whitespace-nowrap"
            >
              {txt}
              <span
                className="w-2 h-2 rounded-full inline-block animate-glow-pulse"
                style={{ backgroundColor: accent, boxShadow: `0 0 12px ${accent}` }}
              />
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 grid grid-cols-2 lg:grid-cols-4 gap-8">
        {TELEMETRY_STATS.map((s) => (
          <div key={s.label} className="text-center lg:text-left border-l border-white/10 pl-5">
            <div className="flex items-baseline justify-center lg:justify-start gap-1">
              <span
                className="stat-counter text-4xl sm:text-5xl font-extralight text-chrome tabular-nums"
                data-target={s.target}
                data-decimals={s.decimals}
              >
                0
              </span>
              <span className="text-lg font-semibold" style={{ color: accent }}>
                {s.suffix}
              </span>
            </div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-white/50 mt-2">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function LaunchControlCockpit({ accent }) {
  const [selectedId, setSelectedId] = useState("bmw-x6-m60i");
  const [speed, setSpeed] = useState(0);
  const [rpm, setRpm] = useState(900);
  const [gear, setGear] = useState("P");
  const [gForce, setGForce] = useState(0.0);
  const [elapsed, setElapsed] = useState(0.0);
  const [running, setRunning] = useState(false);
  const rafRef = useRef(null);

  const car = BMW_MODELS.find((m) => m.id === selectedId) || BMW_MODELS[3];

  const resetCluster = () => {
    cancelAnimationFrame(rafRef.current);
    setRunning(false);
    setSpeed(0);
    setRpm(car.soundType === "ev" ? 0 : 900);
    setGear("P");
    setGForce(0.0);
    setElapsed(0.0);
  };

  useEffect(() => {
    resetCluster();
    return () => cancelAnimationFrame(rafRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId]);

  const startLaunch = () => {
    if (running) return;
    setRunning(true);
    const visualDurationMs = car.zeroNum * 480;
    playLaunchSweep(car.soundType, visualDurationMs / 1000);
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / visualDurationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 1.65);

      const curSpeed = Math.round(eased * 100);
      const curTime = +(progress * car.zeroNum).toFixed(2);
      const curG =
        progress < 0.92 ? +(0.55 + Math.sin(progress * Math.PI) * (car.hpNum / 900)).toFixed(2) : 0.12;

      let curGear = "D1";
      let curRpm = 1400;
      if (car.soundType === "ev") {
        curGear = "E-DRIVE";
        curRpm = Math.round(eased * 14000);
      } else if (curSpeed < 38) {
        curGear = "M1";
        curRpm = Math.round(2800 + (curSpeed / 38) * 4400);
      } else if (curSpeed < 72) {
        curGear = "M2";
        curRpm = Math.round(4100 + ((curSpeed - 38) / 34) * 3200);
      } else {
        curGear = "M3";
        curRpm = Math.round(4600 + ((curSpeed - 72) / 28) * 2800);
      }

      setSpeed(curSpeed);
      setElapsed(curTime);
      setGForce(curG);
      setGear(curGear);
      setRpm(curRpm);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setRunning(false);
        if (car.soundType !== "ev") playExhaustBurble();
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  const maxRpm = car.soundType === "ev" ? 14000 : 7600;
  const rpmPct = Math.min((rpm / maxRpm) * 100, 100);

  return (
    <section id="cockpit" className="cine-reveal py-24 px-5 sm:px-8 max-w-7xl mx-auto border-t border-white/10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs uppercase tracking-[0.34em] flex items-center gap-2" style={{ color: accent }}>
            <Gauge className="w-4 h-4" /> BMW LIVE COCKPIT PROFESSIONAL
          </p>
          <h2 className="text-chrome text-3xl sm:text-5xl font-light mt-2">
            Launch Control <span className="font-semibold">Simulator</span>
          </h2>
          <p className="text-xs sm:text-sm text-white/55 mt-2">
            Pick a BMW, fire the exhaust note, and test real 0–100 km/h launch telemetry live.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {BMW_MODELS.map((m) => (
            <button
              key={m.id}
              onClick={() => setSelectedId(m.id)}
              className={`px-4 py-2 text-xs uppercase tracking-[0.16em] border transition-all cursor-pointer ${
                m.id === selectedId
                  ? "bg-white text-black border-white font-semibold"
                  : "border-white/15 text-white/65 hover:border-white/45"
              }`}
            >
              {m.badge}
            </button>
          ))}
        </div>
      </div>

      <div className="relative rounded-2xl bg-gradient-to-b from-[#0E121A] to-[#050609] border border-white/15 p-6 sm:p-10 overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.8)]">
        <div className="bmw-m-stripe h-[3px] absolute top-0 inset-x-0" />
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 text-center lg:text-left">
            <p className="text-[11px] uppercase tracking-[0.3em] text-white/45">VELOCITY</p>
            <div className="flex items-baseline justify-center lg:justify-start gap-2 mt-1">
              <span className="text-7xl sm:text-8xl font-extralight tabular-nums tracking-tighter text-white">
                {speed}
              </span>
              <span className="text-sm uppercase tracking-[0.22em] text-white/50">km/h</span>
            </div>
            <div className="mt-4 inline-flex items-center gap-3 px-4 py-1.5 bg-white/5 border border-white/10 text-xs">
              <span className="text-white/50 uppercase tracking-widest">GEAR</span>
              <span className="font-bold text-base" style={{ color: accent }}>
                {gear}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.22em]">
              <span className="text-white/55">{car.shortName}</span>
              <span className="text-white/85 font-semibold">
                {car.power} · {car.torque}
              </span>
            </div>

            <div>
              <div className="flex justify-between text-[11px] uppercase tracking-[0.2em] text-white/50 mb-2">
                <span>{car.soundType === "ev" ? "E-POWER OUTPUT" : "ENGINE RPM"}</span>
                <span className="tabular-nums text-white">{rpm.toLocaleString("en-IN")}</span>
              </div>
              <div className="h-3.5 w-full bg-white/10 overflow-hidden p-[2px]">
                <div
                  className="h-full transition-all duration-75"
                  style={{
                    width: `${rpmPct}%`,
                    background:
                      rpmPct > 80
                        ? "linear-gradient(90deg, #1C69D4, #E22718)"
                        : `linear-gradient(90deg, ${accent}, #60A5FA)`,
                  }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-black/50 border border-white/10">
                <p className="text-[10px] uppercase tracking-[0.24em] text-white/45">0–100 TIMER</p>
                <p className="text-2xl font-semibold tabular-nums mt-1">
                  {elapsed.toFixed(2)} <span className="text-xs font-normal text-white/50">sec</span>
                </p>
              </div>
              <div className="p-4 bg-black/50 border border-white/10">
                <p className="text-[10px] uppercase tracking-[0.24em] text-white/45">PEAK G-FORCE</p>
                <p className="text-2xl font-semibold tabular-nums mt-1">
                  {gForce.toFixed(2)} <span className="text-xs font-normal text-white/50">G</span>
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-3">
            <button
              onClick={startLaunch}
              disabled={running}
              className="w-full py-4 text-xs font-bold uppercase tracking-[0.24em] text-white transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              style={{ backgroundColor: accent, boxShadow: `0 0 36px ${accent}55` }}
            >
              <Flame className="w-4 h-4" /> {running ? "LAUNCHING..." : "LAUNCH 0–100"}
            </button>

            <button
              onClick={() => playIgnitionSound(car.soundType)}
              className="w-full py-3 border border-white/25 hover:border-white text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" /> Rev Exhaust / Synth
            </button>

            <button
              onClick={resetCluster}
              className="w-full py-2.5 text-[11px] uppercase tracking-[0.2em] text-white/45 hover:text-white flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Telemetry
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function CompareArena({ accent, onConfigure, onOpenRpm }) {
  const [leftId, setLeftId] = useState("bmw-7");
  const [rightId, setRightId] = useState("bmw-x6-m60i");

  const left = BMW_MODELS.find((m) => m.id === leftId) || BMW_MODELS[0];
  const right = BMW_MODELS.find((m) => m.id === rightId) || BMW_MODELS[3];

  const rows = [
    { label: "Horsepower", lVal: left.power, rVal: right.power, lPct: (left.hpNum / 560) * 100, rPct: (right.hpNum / 560) * 100 },
    { label: "0–100 km/h (Faster = Longer)", lVal: left.zeroToHundred, rVal: right.zeroToHundred, lPct: ((9 - left.zeroNum) / 5.5) * 100, rPct: ((9 - right.zeroNum) / 5.5) * 100 },
    { label: "Top Speed", lVal: `${left.topSpeed} km/h`, rVal: `${right.topSpeed} km/h`, lPct: (left.topSpeed / 260) * 100, rPct: (right.topSpeed / 260) * 100 },
  ];

  return (
    <section className="cine-reveal py-24 px-5 sm:px-8 max-w-7xl mx-auto border-t border-white/10">
      <div className="text-center mb-12">
        <p className="text-xs uppercase tracking-[0.34em] inline-flex items-center gap-2" style={{ color: accent }}>
          <ArrowLeftRight className="w-4 h-4" /> HEAD-TO-HEAD SPEC ARENA
        </p>
        <h2 className="text-chrome text-3xl sm:text-5xl font-light mt-2">Compare Any Two BMWs</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {[
          { val: leftId, set: setLeftId, car: left, side: "CONTENDER A" },
          { val: rightId, set: setRightId, car: right, side: "CONTENDER B" },
        ].map((slot) => (
          <div key={slot.side} className="bg-white/[0.03] border border-white/10 p-5">
            <p className="text-[10px] uppercase tracking-[0.28em] text-white/45 mb-2">{slot.side}</p>
            <select
              value={slot.val}
              onChange={(e) => slot.set(e.target.value)}
              className="w-full bg-[#0C1018] border border-white/20 px-4 py-2.5 text-sm text-white mb-4"
            >
              {BMW_MODELS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.shortName} ({m.priceDisplay})
                </option>
              ))}
            </select>

            <div onClick={() => onOpenRpm(slot.car)} className="h-44 overflow-hidden border border-white/10 bg-black cursor-pointer relative group">
              <SafeCarImg
                src={slot.car.image}
                alt={slot.car.shortName}
                badge={slot.car.badge}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 bg-black/80 border border-white/25 text-[10px] uppercase tracking-widest flex items-center gap-1">
                <Gauge className="w-3 h-3" /> Open RPM Meter
              </span>
            </div>
            <div className="mt-4 flex items-center justify-between gap-2">
              <div>
                <h3 className="text-lg font-medium">{slot.car.shortName}</h3>
                <p className="text-xs text-white/60">
                  {slot.car.fuel} · {slot.car.torque}
                </p>
              </div>
              <button
                onClick={() => onConfigure(slot.car)}
                className="px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white cursor-pointer"
                style={{ backgroundColor: accent }}
              >
                Configure
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white/[0.03] border border-white/10 p-6 sm:p-8 space-y-6">
        {rows.map((r) => (
          <div key={r.label}>
            <div className="flex justify-between text-xs mb-2">
              <span className="font-semibold text-white">{r.lVal}</span>
              <span className="uppercase tracking-[0.22em] text-white/50">{r.label}</span>
              <span className="font-semibold text-white">{r.rVal}</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="h-2.5 bg-white/10 flex justify-end overflow-hidden">
                <div className="h-full transition-all duration-700" style={{ width: `${Math.min(r.lPct, 100)}%`, backgroundColor: accent }} />
              </div>
              <div className="h-2.5 bg-white/10 overflow-hidden">
                <div className="h-full bg-white transition-all duration-700" style={{ width: `${Math.min(r.rPct, 100)}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function AllModelsPage({ accent, initialFilter, onConfigure, onBookTestDrive, onOpenRpm }) {
  const [body, setBody] = useState("All");
  const [series, setSeries] = useState("All");
  const [drivetrain, setDrivetrain] = useState("All");
  const [onlyM, setOnlyM] = useState(false);
  const [furtherCat, setFurtherCat] = useState("All");
  const [maxPriceCr, setMaxPriceCr] = useState(2.5);

  useEffect(() => {
    if (!initialFilter) return;
    setBody(initialFilter.body || "All");
    setSeries(initialFilter.series || "All");
    setDrivetrain(initialFilter.drivetrain || "All");
    setOnlyM(Boolean(initialFilter.onlyM));
    setFurtherCat(initialFilter.furtherCat || "All");
    setMaxPriceCr(2.5);
  }, [initialFilter]);

  const resetAll = () => {
    setBody("All");
    setSeries("All");
    setDrivetrain("All");
    setOnlyM(false);
    setFurtherCat("All");
    setMaxPriceCr(2.5);
  };

  const filtered = ALL_BMW_CATALOG.filter((car) => {
    if (body !== "All" && car.body !== body) return false;
    if (series !== "All" && car.series !== series) return false;
    if (drivetrain !== "All" && car.drivetrain !== drivetrain) return false;
    if (onlyM && !car.isM) return false;
    if (furtherCat !== "All" && car.special !== furtherCat) return false;
    if (car.priceNum > 0 && car.priceNum > maxPriceCr * 10000000) return false;
    return true;
  });

  const groups = [
    { title: "Full electric", items: filtered.filter((c) => c.drivetrain === "100% Electric" && !c.special) },
    { title: "Plug-in hybrid", items: filtered.filter((c) => c.drivetrain === "Plug-in Hybrid" && !c.special) },
    { title: "Petrol", items: filtered.filter((c) => c.drivetrain === "Petrol" && !c.special) },
    { title: "Diesel", items: filtered.filter((c) => c.drivetrain === "Diesel" && !c.special) },
    { title: "Concept cars", items: filtered.filter((c) => c.special === "Concept Cars") },
    { title: "Protection vehicles", items: filtered.filter((c) => c.special === "Protection Cars") },
  ].filter((g) => g.items.length > 0);

  return (
    <div className="pt-28 pb-24 px-5 sm:px-8 max-w-7xl mx-auto">
      <div className="border-b border-white/10 pb-8 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.34em]" style={{ color: accent }}>
            BMW INDIA MODEL RANGE 2026
          </p>
          <h1 className="text-chrome text-4xl sm:text-6xl font-light tracking-tight mt-2">
            Discover all BMW models.
          </h1>
          <p className="text-sm text-white/60 mt-2 max-w-2xl">
            Click on <strong className="text-white">any BMW car</strong> below to open its Live RPM Tachometer &amp; Race its engine!
          </p>
        </div>
        <div className="text-xs uppercase tracking-[0.22em] text-white/60">
          Showing <span className="text-white font-semibold">{filtered.length}</span> of {ALL_BMW_CATALOG.length} Models
        </div>
      </div>

      <div className="bg-white/[0.03] border border-white/10 p-6 sm:p-8 mb-14 space-y-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <span className="text-xs font-semibold uppercase tracking-[0.26em] flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4" style={{ color: accent }} /> Filter Lineup
          </span>
          <button onClick={resetAll} className="text-xs uppercase tracking-[0.2em] text-white/60 hover:text-white flex items-center gap-1.5 cursor-pointer">
            <RotateCcw className="w-3.5 h-3.5" /> Reset all
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-white/45 mb-2.5">Categories</p>
            <div className="flex flex-wrap gap-1.5">
              {["All", "SUV", "Sedan", "Coupé", "Convertible"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setBody(cat)}
                  className={`px-3 py-1.5 text-xs border cursor-pointer transition-colors ${
                    body === cat ? "bg-white text-black border-white font-semibold" : "border-white/15 text-white/70 hover:border-white/45"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-white/45 mb-2.5">Series</p>
            <div className="flex flex-wrap gap-1.5">
              {["All", "X", "7", "5", "4", "3", "2"].map((s) => (
                <button
                  key={s}
                  onClick={() => setSeries(s)}
                  className={`px-3 py-1.5 text-xs border cursor-pointer transition-colors ${
                    series === s ? "text-white font-semibold" : "border-white/15 text-white/70 hover:border-white/45"
                  }`}
                  style={series === s ? { backgroundColor: accent, borderColor: accent } : undefined}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-white/45 mb-2.5">Drivetrain variants</p>
            <div className="flex flex-wrap gap-1.5">
              {["All", "100% Electric", "Plug-in Hybrid", "Petrol", "Diesel"].map((d) => (
                <button
                  key={d}
                  onClick={() => setDrivetrain(d)}
                  className={`px-2.5 py-1.5 text-[11px] border cursor-pointer ${
                    drivetrain === d ? "bg-white text-black border-white font-semibold" : "border-white/15 text-white/70 hover:border-white/45"
                  }`}
                >
                  {d}
                </button>
              ))}
              <button
                onClick={() => setOnlyM(!onlyM)}
                className={`px-3 py-1.5 text-[11px] font-bold border cursor-pointer ${
                  onlyM ? "bg-[#E22718] border-[#E22718] text-white" : "border-[#E22718]/50 text-[#FF6B60] hover:bg-[#E22718]/20"
                }`}
              >
                ///M BMW M
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-[10px] uppercase tracking-[0.2em] text-white/50 mb-1.5">
                <span>Price Up To</span>
                <span className="text-white font-semibold">₹{maxPriceCr.toFixed(1)} Cr</span>
              </div>
              <input
                type="range"
                min={0.5}
                max={2.5}
                step={0.1}
                value={maxPriceCr}
                onChange={(e) => setMaxPriceCr(Number(e.target.value))}
                className="w-full cursor-pointer"
                style={{ accentColor: accent }}
              />
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-white/45 mb-1.5">Further categories</p>
              <div className="flex flex-wrap gap-1.5">
                {["All", "Concept Cars", "Protection Cars"].map((fc) => (
                  <button
                    key={fc}
                    onClick={() => setFurtherCat(fc)}
                    className={`px-2.5 py-1 text-[11px] border cursor-pointer ${
                      furtherCat === fc ? "bg-white text-black border-white font-semibold" : "border-white/15 text-white/70 hover:border-white/45"
                    }`}
                  >
                    {fc}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {groups.length === 0 ? (
        <div className="py-20 text-center border border-white/10 bg-white/[0.02]">
          <p className="text-xl font-light text-white/80">No BMW models match your current filter.</p>
          <button onClick={resetAll} className="mt-5 px-6 py-2.5 text-xs uppercase tracking-[0.2em] text-white cursor-pointer" style={{ backgroundColor: accent }}>
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="space-y-16">
          {groups.map((grp) => (
            <section key={grp.title}>
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-2xl sm:text-3xl font-light">
                  {grp.title} <span className="text-white/45 text-lg">({grp.items.length})</span>
                </h2>
                <span className="h-[1px] flex-1 bg-white/10" />
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {grp.items.map((car) => (
                  <TiltCard
                    key={car.id}
                    onClick={() => onOpenRpm(car)}
                    glowColor={accent}
                    className="bg-white/[0.03] border border-white/10 hover:border-white/45 transition-colors flex flex-col overflow-hidden group cursor-pointer"
                  >
                    <div className="h-44 relative overflow-hidden bg-black">
                      <SafeCarImg
                        src={car.image}
                        alt={car.name}
                        badge={car.series}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                      />
                      <div className="absolute top-3 left-3 flex gap-1.5 z-20">
                        <span className="px-2.5 py-0.5 bg-black/80 border border-white/15 text-[10px] uppercase tracking-[0.16em]">
                          {car.body}
                        </span>
                        {car.badge && (
                          <span
                            className="px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white"
                            style={{ backgroundColor: car.isM ? "#E22718" : car.special ? "#111827" : accent }}
                          >
                            {car.badge}
                          </span>
                        )}
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenRpm(car);
                        }}
                        className="absolute bottom-3 right-3 z-20 px-2.5 py-1 rounded-full bg-black/80 border border-white/30 flex items-center gap-1 text-[10px] uppercase tracking-wider hover:bg-white hover:text-black transition-colors cursor-pointer"
                      >
                        <Gauge className="w-3 h-3" /> RPM
                      </button>
                    </div>

                    <div className="p-5 flex-1 flex flex-col relative z-20">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-lg font-medium leading-snug">{car.name}</h3>
                        {car.special === "Concept Cars" && <Sparkles className="w-4 h-4 text-[#00B4D8] shrink-0 mt-1" />}
                        {car.special === "Protection Cars" && <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-1" />}
                      </div>

                      <p className="text-sm font-semibold mt-1" style={{ color: accent }}>
                        {car.priceDisplay}
                      </p>
                      <p className="text-[11px] uppercase tracking-[0.16em] text-white/50 mt-2">
                        {car.drivetrain} · {car.power} · {car.zeroToHundred}
                      </p>
                      <p className="text-xs text-white/60 mt-2.5 line-clamp-2 flex-1">{car.tagline}</p>

                      <div className="mt-5 pt-4 border-t border-white/10 flex items-center gap-2">
                        {car.priceNum > 0 ? (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onConfigure({
                                ...car,
                                shortName: car.name,
                                badge: car.badge || car.series,
                                fuel: car.drivetrain,
                              });
                            }}
                            className="flex-1 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white cursor-pointer"
                            style={{ backgroundColor: accent }}
                          >
                            Configure
                          </button>
                        ) : (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onBookTestDrive(car.name);
                            }}
                            className="flex-1 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white cursor-pointer"
                            style={{ backgroundColor: accent }}
                          >
                            Enquire
                          </button>
                        )}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenRpm(car);
                          }}
                          className="px-3 py-2 border border-white/25 hover:border-white text-[11px] uppercase tracking-[0.14em] cursor-pointer flex items-center gap-1"
                        >
                          <Flame className="w-3 h-3" /> Race
                        </button>
                      </div>
                    </div>
                  </TiltCard>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

function ElectricPage({ onBookTestDrive, onOpenRpm }) {
  const [chargeMinutes, setChargeMinutes] = useState(10);
  const [selectedEvId, setSelectedEvId] = useState("ix-xdrive50");
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  const activeEv = ELECTRIC_SHOWCASE.find((e) => e.id === selectedEvId) || ELECTRIC_SHOWCASE[1];
  const addedRangeKm = Math.min(activeEv.wltpKm, Math.round((activeEv.tenMinChargeKm / 10) * chargeMinutes));
  const batteryPct = Math.min(100, Math.round((addedRangeKm / activeEv.wltpKm) * 100));

  return (
    <div className="pt-20 pb-24">
      <section className="relative min-h-[82vh] flex items-center overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0">
          <SafeCarImg src="/cars/bmw-i5.jpg" alt="BMW Electric Cars" badge="BMW i" className="w-full h-full object-cover opacity-75" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#02080D] via-[#02080D]/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-20 w-full">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#00B4D8]/15 border border-[#00B4D8]/50 text-[#5CE1FF] text-[11px] font-semibold uppercase tracking-[0.3em] mb-5">
            <Zap className="w-3.5 h-3.5" /> #BORNELECTRIC
          </span>

          <h1 className="text-chrome text-5xl sm:text-7xl lg:text-8xl font-extralight tracking-tight leading-[0.98] max-w-4xl">
            BMW Electric Cars.
          </h1>
          <p className="mt-4 text-xl sm:text-2xl font-light text-[#5CE1FF]">
            100% electric. 100% driving pleasure. 100% BMW.
          </p>
          <p className="mt-4 text-sm sm:text-base text-white/70 max-w-2xl leading-relaxed">
            Experience an entirely new sensation of sheer driving pleasure — gliding almost silently
            through urban or rural traffic with instant torque, standstill acceleration, and zero local emissions.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <button
              onClick={() => onBookTestDrive("BMW Electric Range")}
              className="px-8 py-3.5 bg-[#00B4D8] hover:bg-[#0096C7] text-black font-bold text-xs uppercase tracking-[0.22em] transition-colors cursor-pointer"
            >
              Book a Test Drive
            </button>
            <button
              onClick={() => onOpenRpm(ELECTRIC_SHOWCASE[0])}
              className="px-7 py-3.5 border border-[#00B4D8]/55 text-[#5CE1FF] hover:bg-[#00B4D8]/15 text-xs uppercase tracking-[0.2em] flex items-center gap-2 cursor-pointer"
            >
              <Gauge className="w-4 h-4" /> Test Electric RPM &amp; Sound
            </button>
          </div>
        </div>
      </section>

      <section id="charging-sim" className="py-20 px-5 sm:px-8 max-w-7xl mx-auto">
        <div className="rounded-2xl bg-gradient-to-br from-[#061822] via-[#040B11] to-black border border-[#00B4D8]/35 p-7 sm:p-11">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs uppercase tracking-[0.3em] text-[#00B4D8] flex items-center gap-2">
                <BatteryCharging className="w-4 h-4" /> LIVE HIGH-POWER CHARGING SIMULATOR
              </p>
              <h2 className="text-3xl sm:text-4xl font-light">
                10 Minutes of Charge. <br />
                <span className="font-semibold text-[#5CE1FF]">Up to 159 km Added.</span>
              </h2>
              <p className="text-xs sm:text-sm text-white/65">
                Pick a BMW Electric model and slide charging time at a DC High-Power Charging station to preview real WLTP range recovery.
              </p>

              <div className="flex flex-wrap gap-2">
                {ELECTRIC_SHOWCASE.map((ev) => (
                  <button
                    key={ev.id}
                    onClick={() => setSelectedEvId(ev.id)}
                    className={`px-4 py-2 text-xs uppercase tracking-[0.18em] border cursor-pointer ${
                      selectedEvId === ev.id
                        ? "bg-[#00B4D8] text-black border-[#00B4D8] font-bold"
                        : "border-white/20 text-white/75 hover:border-[#00B4D8]"
                    }`}
                  >
                    {ev.short}
                  </button>
                ))}
              </div>

              <div className="pt-2">
                <div className="flex justify-between text-xs mb-2">
                  <span className="uppercase tracking-[0.2em] text-white/60">High-Power Charge Time</span>
                  <span className="font-semibold text-[#5CE1FF]">{chargeMinutes} Minutes</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={40}
                  step={5}
                  value={chargeMinutes}
                  onChange={(e) => setChargeMinutes(Number(e.target.value))}
                  className="w-full accent-[#00B4D8] cursor-pointer"
                />
              </div>
            </div>

            <div className="lg:col-span-6 bg-black/55 border border-white/10 p-6 sm:p-8 space-y-5">
              <div className="flex items-baseline justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-white/45">RANGE ADDED IN {chargeMinutes} MIN</p>
                  <p className="text-5xl sm:text-6xl font-light text-[#5CE1FF] tabular-nums mt-1">
                    +{addedRangeKm} <span className="text-lg text-white/60">km*</span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-white/45">MAX WLTP</p>
                  <p className="text-2xl font-semibold text-white">{activeEv.wltpKm} km</p>
                </div>
              </div>

              <div className="h-3.5 bg-white/10 overflow-hidden p-[2px]">
                <div
                  className="h-full bg-gradient-to-r from-[#0077B6] via-[#00B4D8] to-[#90E0EF] transition-all duration-300"
                  style={{ width: `${batteryPct}%` }}
                />
              </div>

              <div className="flex justify-between text-xs text-white/65 pt-2 border-t border-white/10">
                <span>Consumption: {activeEv.consumption}</span>
                <span className="text-emerald-400 font-semibold">CO2: 0 g/km</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 px-5 sm:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center mb-10">
          <p className="text-xs uppercase tracking-[0.34em] text-[#00B4D8]">THE ALL-ELECTRIC FLEET</p>
          <h2 className="text-chrome text-3xl sm:text-5xl font-light mt-2">Find your BMW electric car.</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-7">
          {ELECTRIC_SHOWCASE.map((ev) => (
            <TiltCard
              key={ev.id}
              onClick={() => onOpenRpm(ev)}
              glowColor="#00B4D8"
              className="bg-white/[0.03] border border-white/10 hover:border-[#00B4D8]/60 transition-colors overflow-hidden flex flex-col group cursor-pointer"
            >
              <div className="h-60 relative overflow-hidden">
                <SafeCarImg
                  src={ev.image}
                  alt={ev.title}
                  badge={ev.short}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-4 left-4 z-20 px-3 py-1 bg-black/75 border border-[#00B4D8]/40 text-[10px] uppercase tracking-[0.22em] text-[#5CE1FF]">
                  Up to {ev.wltpKm} km Range
                </span>
              </div>

              <div className="p-7 flex-1 flex flex-col relative z-20">
                <h3 className="text-2xl font-light">{ev.title}</h3>
                <p className="text-xs sm:text-sm text-white/65 mt-3 leading-relaxed flex-1">{ev.desc}</p>

                <div className="mt-5 grid grid-cols-2 gap-3 text-xs bg-black/40 p-4 border border-white/10">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-white/45">10-Min Recharge</p>
                    <p className="font-semibold text-[#5CE1FF] mt-0.5">+{ev.tenMinChargeKm} km*</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-white/45">Power Consumption</p>
                    <p className="font-semibold text-white mt-0.5">{ev.consumption}</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onBookTestDrive(ev.title);
                    }}
                    className="flex-1 py-3 bg-[#00B4D8] hover:bg-[#0096C7] text-black font-bold text-xs uppercase tracking-[0.18em] cursor-pointer"
                  >
                    Book A Test Drive
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenRpm(ev);
                    }}
                    className="px-4 py-3 border border-white/25 hover:border-white text-xs uppercase tracking-[0.16em] flex items-center gap-1.5 cursor-pointer"
                  >
                    <Gauge className="w-3.5 h-3.5" /> RPM / Race
                  </button>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </section>

      <section className="py-20 px-5 sm:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-7">
          <div className="p-8 bg-white/[0.03] border border-white/10 space-y-4">
            <Zap className="w-6 h-6 text-[#00B4D8]" />
            <h3 className="text-2xl font-light">The Joy Of Electric Driving.</h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li>✦ Completely new, emotionally charged driving experience</li>
              <li>✦ Smooth instant acceleration from a standing start</li>
              <li>✦ Electrifying dynamics with relaxed, near-silent gliding</li>
            </ul>
          </div>

          <div className="p-8 bg-white/[0.03] border border-white/10 space-y-4">
            <Leaf className="w-6 h-6 text-emerald-400" />
            <h3 className="text-2xl font-light">Why a BMW Electric car suits your lifestyle.</h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li>✦ Emission-free sheer driving pleasure (0 g/km CO2)</li>
              <li>✦ Optimal everyday utility due to long WLTP &amp; MIDC ranges</li>
              <li>✦ Convenient long journeys with rapidly expanding fast-charging networks</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 px-5 sm:px-8 max-w-7xl mx-auto border-t border-white/10">
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.34em] text-[#00B4D8] flex items-center gap-2">
            <RefreshCw className="w-4 h-4" /> FLEXIBLE OWNERSHIP
          </p>
          <h2 className="text-chrome text-3xl sm:text-5xl font-light mt-2">
            Explore the BMW range with BMW 360° Finance.
          </h2>
          <p className="text-sm text-white/65 mt-2">
            End-of-term flexibility to Upgrade, Return, Retain, or Refinance your electric BMW.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ELECTRIC_SHOWCASE.map((ev) => (
            <div key={ev.id} className="p-6 bg-white/[0.03] border border-white/10 flex flex-col">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#5CE1FF]">{ev.financePlan}</p>
              <h3 className="text-xl font-medium mt-2">{ev.title}</h3>
              <ul className="mt-4 space-y-2 text-xs text-white/65 flex-1">
                <li>• Own your dream BMW with {ev.financePlan}.</li>
                <li>• End of term flexibility to upgrade, return, retain or refinance.</li>
              </ul>
              <button
                onClick={() => onBookTestDrive(`${ev.title} (${ev.financePlan})`)}
                className="mt-6 w-full py-2.5 border border-[#00B4D8]/60 text-[#5CE1FF] hover:bg-[#00B4D8] hover:text-black font-semibold text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer"
              >
                Book A Test Drive
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 px-5 sm:px-8 max-w-5xl mx-auto border-t border-white/10">
        <div className="text-center mb-10">
          <p className="text-xs uppercase tracking-[0.34em] text-[#00B4D8]">ONLINE GENIUS</p>
          <h2 className="text-3xl sm:text-4xl font-light mt-2">FAQ: BMW Electric Cars &amp; Range</h2>
        </div>

        <div className="space-y-3">
          {EV_FAQS.map((item, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={item.q} className="border border-white/15 bg-white/[0.02]">
                <button onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)} className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#00B4D8] block">{item.group}</span>
                    <span className="text-sm sm:text-base font-medium text-white">{item.q}</span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-white/60 transition-transform shrink-0 ${isOpen ? "rotate-180 text-[#00B4D8]" : ""}`} />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-xs sm:text-sm text-white/65 leading-relaxed border-t border-white/10 pt-4">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

// ==========================================
// MAIN APP
// ==========================================
export default function App() {
  const pageRef = useRef(null);
  const progressRef = useRef(null);

  // Pages: "home" | "models" | "electric" | "auth"
  const [activePage, setActivePage] = useState("home");
  const [authInitialTab, setAuthInitialTab] = useState("user");
  const [modelsInitialFilter, setModelsInitialFilter] = useState(null);

  const [driveModeKey, setDriveModeKey] = useState("executive");
  const [iconicGlow, setIconicGlow] = useState(true);
  const [mobileMenu, setMobileMenu] = useState(false);

  // Persisted Portal States (User + Admin Sync)
  const [users, setUsers] = useState(() => loadLS("bmw_users_v1", DEFAULT_USERS));
  const [currentUser, setCurrentUser] = useState(() => loadLS("bmw_current_user_v1", null));
  const [leads, setLeads] = useState(() => loadLS("bmw_leads_v1", DEFAULT_LEADS));
  const [services, setServices] = useState(() => loadLS("bmw_services_v1", DEFAULT_SERVICES));
  const [savedBuilds, setSavedBuilds] = useState(() => loadLS("bmw_builds_v1", []));
  const [subscribers, setSubscribers] = useState(() => loadLS("bmw_subs_v1", ["atharv@studentwebsolutions.in"]));

  // Modals
  const [rpmCar, setRpmCar] = useState(null);
  const [detailModel, setDetailModel] = useState(null);
  const [configModel, setConfigModel] = useState(null);
  const [testDriveOpen, setTestDriveOpen] = useState(false);
  const [testDriveModel, setTestDriveModel] = useState(BMW_MODELS[0].shortName);
  const [infoModalKey, setInfoModalKey] = useState(null);
  const [serviceModalOpen, setServiceModalOpen] = useState(false);

  // Configurator
  const [selectedPaint, setSelectedPaint] = useState(PAINT_OPTIONS[0]);
  const [selectedAlloy, setSelectedAlloy] = useState(ALLOY_OPTIONS[0]);
  const [selectedInterior, setSelectedInterior] = useState(INTERIOR_OPTIONS[0]);

  // EMI Estimator
  const [emiModelId, setEmiModelId] = useState("bmw-x1");
  const [downPaymentPct, setDownPaymentPct] = useState(25);
  const [tenureMonths, setTenureMonths] = useState(60);

  // Forms & Cookies
  const [tdForm, setTdForm] = useState({ name: "", phone: "", city: "Pune / Vita", date: "" });
  const [tdSubmitted, setTdSubmitted] = useState(false);
  const [srvForm, setSrvForm] = useState({
    model: "BMW X1 Long Wheelbase",
    regNo: "MH 10 ",
    serviceType: "Periodic BSI Maintenance",
    name: "",
    phone: "",
    date: "",
  });
  const [srvDone, setSrvDone] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterDone, setNewsletterDone] = useState(false);
  const [cookieStatus, setCookieStatus] = useState(() => {
    try {
      return localStorage.getItem("bmw_cookie_consent") || "";
    } catch {
      return "";
    }
  });

  // Persist to localStorage whenever portal data changes
  useEffect(() => {
    try {
      localStorage.setItem("bmw_users_v1", JSON.stringify(users));
      localStorage.setItem("bmw_current_user_v1", JSON.stringify(currentUser));
      localStorage.setItem("bmw_leads_v1", JSON.stringify(leads));
      localStorage.setItem("bmw_services_v1", JSON.stringify(services));
      localStorage.setItem("bmw_builds_v1", JSON.stringify(savedBuilds));
      localStorage.setItem("bmw_subs_v1", JSON.stringify(subscribers));
    } catch {
      // ignore
    }
  }, [users, currentUser, leads, services, savedBuilds, subscribers]);

  const mode = DRIVE_MODES[driveModeKey];
  const heroCar = BMW_MODELS[0];
  const showcaseCars = BMW_MODELS.filter((m) => m.featured && !m.isHero);

  const navigateTo = (page, filterObj = null) => {
    setActivePage(page);
    setMobileMenu(false);
    if (page === "models") setModelsInitialFilter(filterObj || { body: "All", series: "All", drivetrain: "All", onlyM: false, furtherCat: "All" });
    if (page === "electric") setDriveModeKey("electric");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openAuthPortal = (tab = "user") => {
    setAuthInitialTab(tab);
    setActivePage("auth");
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLogin = (email, pass, requiredRole) => {
    const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.pass === pass);
    if (!found) return { ok: false, msg: "Invalid email or password. Try the demo credentials below." };
    if (requiredRole === "admin" && found.role !== "admin") {
      return { ok: false, msg: "This account does not have Admin privileges. Use admin@bmw.in / admin123." };
    }
    setCurrentUser(found);
    return { ok: true };
  };

  const handleRegister = ({ name, email, pass, city }) => {
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, msg: "An account with this email already exists. Please Sign In." };
    }
    const newUser = { name, email, pass, role: "user", city: city || "Maharashtra" };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    return { ok: true };
  };

  const openTestDrive = (modelName = BMW_MODELS[0].shortName) => {
    setTestDriveModel(modelName);
    setTdSubmitted(false);
    setTestDriveOpen(true);
  };

  const openConfigurator = (model) => {
    setConfigModel(model);
    setSelectedPaint(PAINT_OPTIONS[0]);
    setSelectedAlloy(ALLOY_OPTIONS[0]);
    setSelectedInterior(INTERIOR_OPTIONS[0]);
  };

  // HANDLE EVERY SINGLE FOOTER LINK CLICK
  const handleFooterClick = (lnk) => {
    const key = lnk.trim();

    // Models & Series direct filters
    if (key === "BMW X series") return navigateTo("models", { series: "X" });
    if (key === "BMW 7 series" || key === "GKL Cars") return navigateTo("models", { series: "7" });
    if (key === "BMW 5 series") return navigateTo("models", { series: "5" });
    if (key === "BMW 4 series") return navigateTo("models", { series: "4" });
    if (key === "BMW 3 series") return navigateTo("models", { series: "3" });
    if (key === "BMW 2 series") return navigateTo("models", { series: "2" });
    if (key === "BMW M series") return navigateTo("models", { onlyM: true });
    if (key === "BMW Protection Vehicles") return navigateTo("models", { furtherCat: "Protection Cars" });
    if (key === "New Cars Search") return navigateTo("models");

    // Electric Links
    if (key === "BMW Electric Vehicles") return navigateTo("electric");
    if (key === "BMW i5 Long Wheelbase") return setRpmCar(ALL_BMW_CATALOG.find((c) => c.id === "i5-lwb") || ELECTRIC_SHOWCASE[0]);
    if (key === "BMW i7") return setRpmCar(ALL_BMW_CATALOG.find((c) => c.id === "i7-edrive50") || ELECTRIC_SHOWCASE[2]);
    if (key === "BMW iX") return setRpmCar(ELECTRIC_SHOWCASE[1]);
    if (key === "Charging Solutions") {
      navigateTo("electric");
      setTimeout(() => document.getElementById("charging-sim")?.scrollIntoView({ behavior: "smooth" }), 180);
      return;
    }

    // Choose & Buy
    if (key === "Build your Own") return openConfigurator(BMW_MODELS[0]);
    if (key === "Book a Test Drive" || key === "Request for Offer") return openTestDrive(BMW_MODELS[0].shortName);
    if (key === "BMW Financial Services" || key === "BMW Offers") {
      navigateTo("home");
      setTimeout(() => document.getElementById("offers")?.scrollIntoView({ behavior: "smooth" }), 180);
      return;
    }

    // Service Appointment Form
    if (key === "Book a Service Appointment") {
      setSrvDone(false);
      setServiceModalOpen(true);
      return;
    }

    // All other Info / Support / Legal Modals
    if (FOOTER_INFO_PAGES[key]) {
      setInfoModalKey(key);
      return;
    }

    navigateTo("home");
  };

  const handleInfoCta = (key) => {
    setInfoModalKey(null);
    if (key === "Cookie Policy") {
      setCookieStatus("");
      try {
        localStorage.removeItem("bmw_cookie_consent");
      } catch {
        // ignore
      }
      return;
    }
    if (key === "Warranties") {
      setSrvDone(false);
      setServiceModalOpen(true);
      return;
    }
    if (key === "BMW.com") return navigateTo("models", { furtherCat: "Concept Cars" });
    if (key === "MY BMW App") return navigateTo("electric");
    if (key === "BMW ConnectedDrive") {
      navigateTo("home");
      setTimeout(() => document.getElementById("cockpit")?.scrollIntoView({ behavior: "smooth" }), 150);
      return;
    }
    if (key === "About us" || key === "BMW Group" || key === "BMW Chennai Plant") return navigateTo("models");
    if (key === "Contact Us" || key === "Online Genius (FAQ)" || key === "Accident Support" || key === "BMW careers") {
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20BMW%20India%20Desk!%20Enquiry%20regarding%20${encodeURIComponent(key)}`, "_blank");
      return;
    }
    if (key === "Customer support") return openTestDrive(BMW_MODELS[0].shortName);
  };

  const emiCar = BMW_MODELS.find((m) => m.id === emiModelId) || BMW_MODELS[2];
  const loanPrincipal = emiCar.priceNum * (1 - downPaymentPct / 100);
  const monthlyRate = 9.25 / 12 / 100;
  const calculatedEmi = Math.round(
    (loanPrincipal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) /
      (Math.pow(1 + monthlyRate, tenureMonths) - 1)
  );

  const configuredTotal = configModel
    ? configModel.priceNum + selectedPaint.price + selectedAlloy.price + selectedInterior.price
    : 0;

  const handleCookie = (choice) => {
    setCookieStatus(choice);
    try {
      localStorage.setItem("bmw_cookie_consent", choice);
    } catch {
      // ignore
    }
  };

  const handleTestDriveSubmit = (e) => {
    e.preventDefault();
    const newLead = {
      id: `TD-${Math.floor(100 + Math.random() * 900)}`,
      model: testDriveModel,
      name: tdForm.name || currentUser?.name || "Customer",
      phone: tdForm.phone,
      city: tdForm.city || "Pune / Vita",
      date: tdForm.date || "Flexible",
      userEmail: currentUser?.email || "guest@bmw.in",
      status: "Pending",
      createdAt: "Just now",
    };
    setLeads((prev) => [newLead, ...prev]);

    const msg = `Hello BMW Showroom!%0A%0ATest Drive Request (${newLead.id}):%0A*Model:* ${newLead.model}%0A*Name:* ${newLead.name}%0A*Phone:* ${newLead.phone}%0A*City:* ${newLead.city}%0A*Preferred Date:* ${newLead.date}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
    setTdSubmitted(true);
  };

  const handleServiceSubmit = (e) => {
    e.preventDefault();
    const newSrv = {
      id: `SRV-${Math.floor(500 + Math.random() * 499)}`,
      ...srvForm,
      name: srvForm.name || currentUser?.name || "BMW Owner",
      userEmail: currentUser?.email || "guest@bmw.in",
      status: "Scheduled",
    };
    setServices((prev) => [newSrv, ...prev]);
    setSrvDone(true);
  };

  const handleConfigWhatsApp = () => {
    if (!configModel) return;
    setSavedBuilds((prev) => [
      {
        model: configModel.shortName,
        paint: selectedPaint.name,
        alloy: selectedAlloy.name,
        interior: selectedInterior.name,
        total: configuredTotal,
      },
      ...prev,
    ]);
    const msg = `Hello BMW Online Shop!%0A%0ACustom BMW Build:%0A*Model:* ${configModel.shortName}%0A*Paint:* ${selectedPaint.name}%0A*Alloy Wheels:* ${selectedAlloy.name}%0A*Interior:* ${selectedInterior.name}%0A*Configured Ex-Showroom Price:* ₹${configuredTotal.toLocaleString("en-IN")}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (progressRef.current) {
        gsap.to(progressRef.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: pageRef.current, start: "top top", end: "bottom bottom", scrub: 0.3 },
        });
      }

      if (pageRef.current?.querySelector(".hero-parallax-img")) {
        gsap.to(".hero-parallax-img", {
          yPercent: 16,
          scale: 1.12,
          ease: "none",
          scrollTrigger: { trigger: "#top", start: "top top", end: "bottom top", scrub: true },
        });
      }

      gsap.utils.toArray(".cine-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 55, opacity: 0, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.95,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 86%", once: true },
          }
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, [activePage]);

  const activeInfo = infoModalKey ? FOOTER_INFO_PAGES[infoModalKey] : null;

  return (
    <div ref={pageRef} style={{ backgroundColor: mode.bgTint }} className="min-h-screen text-white transition-colors duration-700">
      <IgnitionPreloader />
      <CinematicFX accent={mode.accent} modeId={mode.id} />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#1C69D4] focus:text-white"
      >
        Skip to main content
      </a>

      <div
        className="fixed top-[-200px] right-[-150px] w-[520px] h-[520px] rounded-full blur-[160px] pointer-events-none transition-colors duration-700 z-0"
        style={{ backgroundColor: mode.glow }}
      />

      {/* TOP NAVBAR */}
      <header className="fixed top-0 inset-x-0 z-40 bg-black/80 backdrop-blur-xl border-b border-white/10">
        <div className="bmw-m-stripe h-[2px] w-full" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <button onClick={() => navigateTo("home")} className="flex items-center gap-3 group cursor-pointer text-left">
              <BmwRoundel className="w-10 h-10 group-hover:rotate-12 transition-transform duration-500" />
              <div className="hidden sm:block">
                <p className="text-xs font-semibold tracking-[0.26em] uppercase text-white">BMW India</p>
                <p className="text-[10px] tracking-[0.18em] text-white/50">The Ultimate Driving Machine</p>
              </div>
            </button>

            <nav className="hidden xl:flex items-center gap-5 text-xs uppercase tracking-[0.18em]">
              <button
                onClick={() => navigateTo("models")}
                className={`cursor-pointer pb-1 border-b-2 transition-colors ${
                  activePage === "models" ? "text-white border-white font-semibold" : "text-white/75 border-transparent hover:text-white"
                }`}
              >
                All Models
              </button>
              <button
                onClick={() => navigateTo("electric")}
                className={`cursor-pointer pb-1 border-b-2 flex items-center gap-1.5 transition-colors ${
                  activePage === "electric" ? "text-[#5CE1FF] border-[#00B4D8] font-semibold" : "text-white/75 border-transparent hover:text-[#5CE1FF]"
                }`}
              >
                <Zap className="w-3.5 h-3.5 text-[#00B4D8]" /> Electric
              </button>
              <button onClick={() => openConfigurator(BMW_MODELS[0])} className="text-white/75 hover:text-white cursor-pointer">
                Online Shop
              </button>
              <button onClick={() => setRpmCar(BMW_MODELS[3])} className="text-white/75 hover:text-white cursor-pointer flex items-center gap-1">
                <Gauge className="w-3.5 h-3.5" style={{ color: mode.accent }} /> RPM Studio
              </button>
            </nav>
          </div>

          {/* Drive Modes */}
          <div className="hidden lg:flex items-center bg-white/5 border border-white/15 p-1">
            {Object.values(DRIVE_MODES).map((dm) => (
              <button
                key={dm.id}
                onClick={() => {
                  setDriveModeKey(dm.id);
                  playIgnitionSound(dm.id === "electric" ? "ev" : dm.id === "sport" ? "v8" : "i6");
                }}
                className={`px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] transition-all cursor-pointer ${
                  driveModeKey === dm.id ? "text-white" : "text-white/50 hover:text-white"
                }`}
                style={driveModeKey === dm.id ? { backgroundColor: dm.accent } : undefined}
              >
                {dm.label}
              </button>
            ))}
          </div>

          {/* Right Auth & CTA */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => openAuthPortal(currentUser?.role === "admin" ? "admin" : "user")}
              className={`px-3.5 py-2 border text-[11px] font-semibold uppercase tracking-[0.16em] flex items-center gap-1.5 transition-colors cursor-pointer ${
                activePage === "auth"
                  ? "bg-white text-black border-white"
                  : "border-white/25 hover:border-white text-white"
              }`}
            >
              {currentUser?.role === "admin" ? <Lock className="w-3.5 h-3.5 text-[#E22718]" /> : <User className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">
                {currentUser ? (currentUser.role === "admin" ? "Admin Panel" : currentUser.name.split(" ")[0]) : "Login"}
              </span>
            </button>

            <button
              onClick={() => openTestDrive(BMW_MODELS[0].shortName)}
              className="hidden sm:inline-flex items-center px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white cursor-pointer"
              style={{ backgroundColor: mode.accent }}
            >
              Test Drive
            </button>

            <button onClick={() => setMobileMenu(!mobileMenu)} className="xl:hidden p-2 text-white/80 cursor-pointer" aria-label="Toggle Menu">
              {mobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <div ref={progressRef} className="h-[2px] w-full origin-left scale-x-0" style={{ backgroundColor: mode.accent }} />

        {mobileMenu && (
          <div className="xl:hidden bg-[#0A0C10] border-t border-white/10 px-6 py-5 space-y-4 text-xs uppercase tracking-[0.2em]">
            <button onClick={() => navigateTo("home")} className="block w-full text-left cursor-pointer">Home</button>
            <button onClick={() => navigateTo("models")} className="block w-full text-left cursor-pointer">All Models (25+)</button>
            <button onClick={() => navigateTo("electric")} className="block w-full text-left text-[#5CE1FF] cursor-pointer">⚡ Electric (#BornElectric)</button>
            <button onClick={() => openAuthPortal("user")} className="block w-full text-left cursor-pointer">👤 User Login / My BMW</button>
            <button onClick={() => openAuthPortal("admin")} className="block w-full text-left text-[#FF7A70] cursor-pointer">🔐 Admin Login Portal</button>
            <button
              onClick={() => {
                setMobileMenu(false);
                openTestDrive();
              }}
              className="w-full py-3 text-white font-semibold cursor-pointer"
              style={{ backgroundColor: mode.accent }}
            >
              Book a Test Drive
            </button>
          </div>
        )}
      </header>

      <main id="main-content" className="relative z-10">
        {activePage === "auth" ? (
          <AuthPortalPage
            accent={mode.accent}
            initialTab={authInitialTab}
            currentUser={currentUser}
            users={users}
            leads={leads}
            services={services}
            savedBuilds={savedBuilds}
            subscribers={subscribers}
            onLogin={handleLogin}
            onRegister={handleRegister}
            onLogout={() => setCurrentUser(null)}
            onUpdateLeadStatus={(id, status) =>
              setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)))
            }
            onDeleteLead={(id) => setLeads((prev) => prev.filter((l) => l.id !== id))}
            onDeleteService={(id) => setServices((prev) => prev.filter((s) => s.id !== id))}
            onBackHome={() => navigateTo("home")}
          />
        ) : activePage === "models" ? (
          <AllModelsPage
            accent={mode.accent}
            initialFilter={modelsInitialFilter}
            onConfigure={openConfigurator}
            onBookTestDrive={openTestDrive}
            onOpenRpm={(car) => setRpmCar(car)}
          />
        ) : activePage === "electric" ? (
          <ElectricPage onBookTestDrive={openTestDrive} onOpenRpm={(car) => setRpmCar(car)} />
        ) : (
          <>
            {/* HERO */}
            <section id="top" className="relative min-h-screen flex items-end pb-20 pt-32 overflow-hidden">
              <div className="absolute inset-0 z-0">
                <SafeCarImg
                  src={heroCar.image}
                  alt={heroCar.name}
                  badge="THE 7"
                  className={`hero-parallax-img w-full h-full object-cover transition-all duration-700 ${
                    iconicGlow ? "brightness-110 contrast-110 scale-105" : "brightness-50 saturate-50 scale-100"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/65 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06070A] via-transparent to-black/45" />
              </div>

              <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full">
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <span className="px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.28em] border" style={{ borderColor: `${mode.accent}80`, backgroundColor: `${mode.accent}25` }}>
                    {mode.label} MODE
                  </span>
                  <button
                    onClick={() => setIconicGlow(!iconicGlow)}
                    className="px-3 py-1 text-[10px] uppercase tracking-[0.24em] border border-white/25 bg-black/55 hover:border-white flex items-center gap-1.5 cursor-pointer"
                  >
                    <Sun className="w-3.5 h-3.5" /> Iconic Glow: {iconicGlow ? "ON" : "DIM"}
                  </button>
                  <button
                    onClick={() => setRpmCar(heroCar)}
                    className="px-3 py-1 text-[10px] uppercase tracking-[0.24em] border border-white/25 bg-black/55 hover:border-white flex items-center gap-1.5 cursor-pointer"
                  >
                    <Gauge className="w-3.5 h-3.5" /> Open 7 Series RPM Meter
                  </button>
                </div>

                <p className="text-xs uppercase tracking-[0.34em] text-white/65">Welcome to BMW – The Ultimate Driving Machine</p>
                <h1 className="text-chrome text-6xl sm:text-8xl lg:text-[7.5rem] font-extralight tracking-tight leading-[0.95] mt-2">
                  <span className="font-bold">7</span>{" "}
                  <span className="text-4xl sm:text-6xl lg:text-7xl block sm:inline">{heroCar.name}</span>
                </h1>
                <p className="mt-5 text-lg sm:text-2xl font-light text-white/85">
                  Price starting at <span className="font-semibold text-white">{heroCar.priceDisplay}</span>
                </p>
                <p className="mt-2.5 text-sm text-white/60 max-w-xl">{heroCar.tagline}</p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => setRpmCar(heroCar)}
                    className="px-8 py-3.5 text-white text-xs font-semibold uppercase tracking-[0.2em] cursor-pointer flex items-center gap-2"
                    style={{ backgroundColor: mode.accent }}
                  >
                    <Flame className="w-4 h-4" /> Rev Engine &amp; RPM
                  </button>
                  <button
                    onClick={() => navigateTo("models")}
                    className="px-8 py-3.5 border border-white/40 hover:bg-white hover:text-black text-xs font-semibold uppercase tracking-[0.2em] transition-colors cursor-pointer"
                  >
                    All 25+ Models
                  </button>
                  <button
                    onClick={() => navigateTo("electric")}
                    className="px-7 py-3.5 border border-[#00B4D8]/60 text-[#5CE1FF] hover:bg-[#00B4D8]/15 text-xs font-semibold uppercase tracking-[0.2em] cursor-pointer flex items-center gap-1.5"
                  >
                    <Zap className="w-4 h-4" /> Explore Electric
                  </button>
                </div>
              </div>
            </section>

            <BmwMarquee accent={mode.accent} />

            {/* SHOPPING HUB */}
            <section className="py-20 px-5 sm:px-8 max-w-7xl mx-auto">
              <div className="text-center mb-12 cine-reveal">
                <p className="text-xs uppercase tracking-[0.32em] text-white/50">SHOPPING TOOLS</p>
                <h2 className="text-chrome text-3xl sm:text-5xl font-light mt-2">Find your BMW.</h2>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    icon: Search,
                    title: "Find a new car.",
                    desc: "Click any of the 25+ BMW models to open its live RPM tachometer & exhaust sound.",
                    cta: "Search now",
                    action: () => navigateTo("models"),
                  },
                  {
                    icon: Calendar,
                    title: "Book a test drive.",
                    desc: "Schedule a private BMW showcase drive right via WhatsApp & track it in My BMW.",
                    cta: "Request a test drive",
                    action: () => openTestDrive(BMW_MODELS[0].shortName),
                  },
                  {
                    icon: Sliders,
                    title: "Build your own.",
                    desc: "Customise Individual paints, forged alloy wheels & leather live.",
                    cta: "Configure & Price",
                    action: () => openConfigurator(BMW_MODELS[0]),
                  },
                ].map((card) => {
                  const Icon = card.icon;
                  return (
                    <TiltCard
                      key={card.title}
                      glowColor={mode.accent}
                      className="cine-reveal p-8 bg-white/[0.03] border border-white/10 hover:border-white/35 transition-colors flex flex-col items-center text-center"
                    >
                      <div
                        className="w-14 h-14 rounded-full flex items-center justify-center mb-5 border relative z-20"
                        style={{ backgroundColor: `${mode.accent}20`, borderColor: `${mode.accent}60`, color: mode.accent }}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-medium relative z-20">{card.title}</h3>
                      <p className="text-xs text-white/60 mt-2 mb-6 relative z-20">{card.desc}</p>
                      <button
                        onClick={card.action}
                        className="mt-auto relative z-20 px-6 py-2.5 border border-white/30 hover:bg-white hover:text-black text-xs font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer"
                      >
                        {card.cta}
                      </button>
                    </TiltCard>
                  );
                })}
              </div>
            </section>

            {/* SHOWCASE BANNERS */}
            <section className="space-y-7 px-4 sm:px-8 max-w-7xl mx-auto">
              {showcaseCars.map((car) => (
                <TiltCard
                  key={car.id}
                  onClick={() => setRpmCar(car)}
                  glowColor={mode.accent}
                  className="cine-reveal relative min-h-[480px] sm:min-h-[560px] flex items-end overflow-hidden border border-white/10 hover:border-white/40 group cursor-pointer"
                >
                  <div className="absolute inset-0 z-0">
                    <SafeCarImg
                      src={car.image}
                      alt={car.shortName}
                      badge={car.badge}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
                  </div>

                  <div className="relative z-20 p-8 sm:p-14 max-w-2xl">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-white/70">{car.tag}</span>
                    <h2 className="text-chrome text-4xl sm:text-6xl font-light mt-1">{car.name}</h2>
                    <p className="mt-3 text-lg sm:text-xl text-white/90">
                      Price starting at <span className="font-semibold">{car.priceDisplay}</span>
                    </p>
                    <p className="mt-2 text-xs sm:text-sm text-white/65 max-w-lg">{car.tagline}</p>

                    <div className="mt-7 flex flex-wrap gap-3">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setRpmCar(car);
                        }}
                        className="px-7 py-3 bg-white text-black hover:bg-[#1C69D4] hover:text-white text-xs font-semibold uppercase tracking-[0.2em] transition-colors cursor-pointer flex items-center gap-2"
                      >
                        <Gauge className="w-4 h-4" /> RPM Meter &amp; Race
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openConfigurator(car);
                        }}
                        className="px-7 py-3 border border-white/35 hover:border-white text-xs font-semibold uppercase tracking-[0.2em] cursor-pointer"
                      >
                        Build Your Own
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setDetailModel(car);
                        }}
                        className="px-5 py-3 border border-white/25 bg-black/50 hover:border-white text-xs uppercase tracking-[0.18em] cursor-pointer"
                      >
                        Specs
                      </button>
                    </div>
                  </div>
                </TiltCard>
              ))}
            </section>

            <LaunchControlCockpit accent={mode.accent} />
            <CompareArena accent={mode.accent} onConfigure={openConfigurator} onOpenRpm={(car) => setRpmCar(car)} />

            {/* SPECIAL OFFERS & EMI */}
            <section id="offers" className="cine-reveal py-24 px-5 sm:px-8 border-y border-white/10 bg-black/35">
              <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-6 space-y-5">
                  <p className="text-xs uppercase tracking-[0.32em] flex items-center gap-2" style={{ color: mode.accent }}>
                    <Shield className="w-4 h-4" /> BMW FINANCIAL SERVICES
                  </p>
                  <h2 className="text-chrome text-4xl sm:text-5xl font-light">BMW Special Offers.</h2>
                  <p className="text-base sm:text-lg text-white/75 leading-relaxed">
                    Monthly EMI starting from <span className="text-white font-semibold">Rs.29,999/Month*</span>. Check out
                    similar BMW 360° finance offers across the entire BMW range.
                  </p>
                  <button
                    onClick={() => openTestDrive(emiCar.shortName)}
                    className="px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white cursor-pointer"
                    style={{ backgroundColor: mode.accent }}
                  >
                    Know more
                  </button>
                </div>

                <div className="lg:col-span-6 p-7 sm:p-9 bg-black/60 border border-white/15 space-y-6">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="text-xs uppercase tracking-[0.22em] text-white/75 flex items-center gap-2">
                      <Calculator className="w-4 h-4" style={{ color: mode.accent }} /> BMW EMI Estimator
                    </span>
                    <span className="text-[11px] text-white/45">9.25% p.a. indicative</span>
                  </div>

                  <select
                    value={emiModelId}
                    onChange={(e) => setEmiModelId(e.target.value)}
                    className="w-full bg-[#10141D] border border-white/20 px-4 py-3 text-sm text-white"
                  >
                    {BMW_MODELS.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.shortName} — {m.priceDisplay}
                      </option>
                    ))}
                  </select>

                  <div>
                    <div className="flex justify-between text-xs mb-2">
                      <span className="text-white/60 uppercase tracking-[0.16em]">Down Payment ({downPaymentPct}%)</span>
                      <span className="font-semibold">₹{Math.round((emiCar.priceNum * downPaymentPct) / 100).toLocaleString("en-IN")}</span>
                    </div>
                    <input
                      type="range"
                      min={15}
                      max={60}
                      step={5}
                      value={downPaymentPct}
                      onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                      className="w-full cursor-pointer"
                      style={{ accentColor: mode.accent }}
                    />
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {[36, 48, 60, 84].map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setTenureMonths(m)}
                        className={`py-2 text-xs border cursor-pointer ${tenureMonths === m ? "text-white font-semibold" : "border-white/15 text-white/70"}`}
                        style={tenureMonths === m ? { backgroundColor: mode.accent, borderColor: mode.accent } : undefined}
                      >
                        {m}M
                      </button>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-baseline justify-between">
                    <span className="text-xs uppercase tracking-[0.2em] text-white/60">Monthly EMI</span>
                    <span className="text-3xl font-semibold">
                      ₹{calculatedEmi.toLocaleString("en-IN")}
                      <span className="text-xs font-normal text-white/50"> /mo*</span>
                    </span>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {/* NEWSLETTER */}
        <section className="py-16 px-5 sm:px-8 max-w-7xl mx-auto">
          <div className="p-8 sm:p-12 bg-white/[0.03] border border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl sm:text-3xl font-light">Stay up to date with the latest news from BMW.</h3>
              <p className="text-xs text-white/55 mt-1.5">Exclusive M launches, electric i-models, and BMW India special finance offers.</p>
            </div>
            {newsletterDone ? (
              <div className="flex items-center gap-2 text-sm font-medium" style={{ color: mode.accent }}>
                <Check className="w-4 h-4" /> Subscribed to BMW India updates!
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (newsletterEmail.trim()) {
                    setSubscribers((prev) => [newsletterEmail.trim(), ...prev]);
                    setNewsletterDone(true);
                  }
                }}
                className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto"
              >
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="px-4 py-3 bg-black/50 border border-white/20 text-sm text-white sm:w-72"
                />
                <button
                  type="submit"
                  className="px-7 py-3 bg-white text-black hover:bg-[#1C69D4] hover:text-white text-xs font-semibold uppercase tracking-[0.2em] transition-colors cursor-pointer"
                >
                  Sign up
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      {/* 100% CLICKABLE OFFICIAL BMW FOOTER + USER/ADMIN PORTAL BAR */}
      <footer className="relative z-10 bg-[#07090D] border-t border-white/10 pt-16 pb-10 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 pb-14 border-b border-white/10">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white mb-4">{col.title}</h4>
                <ul className="space-y-2.5 text-xs text-white/55">
                  {col.links.map((lnk) => (
                    <li key={lnk}>
                      <button
                        onClick={() => handleFooterClick(lnk)}
                        className="hover:text-white hover:translate-x-1 transition-all text-left cursor-pointer"
                      >
                        {lnk}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Direct Account & Admin Portal Access Strip */}
          <div className="py-6 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-white/60">BMW Digital Account &amp; Dealership Portals</p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => openAuthPortal("user")}
                className="px-4 py-2 border border-white/25 hover:border-white text-[11px] uppercase tracking-[0.18em] flex items-center gap-1.5 cursor-pointer"
              >
                <User className="w-3.5 h-3.5" /> User Login / My BMW
              </button>
              <button
                onClick={() => openAuthPortal("admin")}
                className="px-4 py-2 border border-[#E22718]/60 text-[#FF7A70] hover:bg-[#E22718] hover:text-white text-[11px] uppercase tracking-[0.18em] flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" /> Admin Login Portal
              </button>
            </div>
          </div>

          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50">
            <p>Copyright © BMW AG 2026</p>
            <div className="flex flex-wrap justify-center gap-5">
              {["Legal Disclaimer/Imprint", "Privacy Policy", "Cookie Policy", "Contact Us"].map((legal) => (
                <button key={legal} onClick={() => handleFooterClick(legal)} className="hover:text-white transition-colors cursor-pointer">
                  {legal}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 text-center">
            <p className="text-[11px] uppercase tracking-[0.3em] text-white/55">
              ✦ Made by{" "}
              <a
                href="https://atharv-portfolio-flame.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="text-white font-semibold underline decoration-[#1C69D4] underline-offset-4"
              >
                Student Web Solutions
              </a>{" "}
              ✦
            </p>
          </div>
        </div>
      </footer>

      {/* LIVE CAR RPM & THROTTLE MODAL */}
      {rpmCar && <CarRpmModal car={rpmCar} onClose={() => setRpmCar(null)} accent={mode.accent} />}

      {/* FOOTER INFO / SUPPORT / LEGAL MODAL */}
      {activeInfo && (
        <div onClick={() => setInfoModalKey(null)} className="fixed inset-0 z-[65] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-2xl bg-[#0D1017] border border-white/20 overflow-hidden">
            <div className="bmw-m-stripe h-[3px] w-full" />
            <div className="p-7 sm:p-9 space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em]" style={{ color: mode.accent }}>
                    {activeInfo.eyebrow}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-light mt-1">{activeInfo.title}</h3>
                </div>
                <button onClick={() => setInfoModalKey(null)} className="w-9 h-9 border border-white/25 flex items-center justify-center cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-sm text-white/70 leading-relaxed">{activeInfo.summary}</p>

              <div className="grid sm:grid-cols-2 gap-3 pt-2">
                {activeInfo.highlights.map((h) => (
                  <div key={h.label} className="p-4 bg-white/[0.03] border border-white/10">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-white/45">{h.label}</p>
                    <p className="text-sm font-medium text-white mt-1">{h.value}</p>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-wrap gap-3">
                <button
                  onClick={() => handleInfoCta(infoModalKey)}
                  className="px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white cursor-pointer flex items-center gap-2"
                  style={{ backgroundColor: mode.accent }}
                >
                  {infoModalKey.includes("Support") || infoModalKey === "Contact Us" ? (
                    <PhoneCall className="w-4 h-4" />
                  ) : infoModalKey.includes("Plant") || infoModalKey === "BMW Group" ? (
                    <Building2 className="w-4 h-4" />
                  ) : (
                    <FileText className="w-4 h-4" />
                  )}
                  {activeInfo.cta}
                </button>
                <button
                  onClick={() => setInfoModalKey(null)}
                  className="px-5 py-3 border border-white/25 text-xs uppercase tracking-[0.18em] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* BOOK A SERVICE APPOINTMENT MODAL */}
      {serviceModalOpen && (
        <div onClick={() => setServiceModalOpen(false)} className="fixed inset-0 z-[65] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-lg bg-[#0C0F15] border border-white/20 p-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em]" style={{ color: mode.accent }}>
                  BMW AUTHORISED WORKSHOP
                </p>
                <h3 className="text-2xl font-light mt-0.5">Book a Service Appointment</h3>
              </div>
              <button onClick={() => setServiceModalOpen(false)} className="w-9 h-9 border border-white/25 flex items-center justify-center cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            {srvDone ? (
              <div className="py-6 text-center space-y-3">
                <Check className="w-8 h-8 mx-auto" style={{ color: mode.accent }} />
                <h4 className="text-xl">Service Slot Confirmed!</h4>
                <p className="text-xs text-white/60">
                  Saved in your My BMW User Dashboard &amp; Dealership Admin Console.
                </p>
                <button onClick={() => setServiceModalOpen(false)} className="px-6 py-2.5 bg-white text-black text-xs uppercase cursor-pointer">
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleServiceSubmit} className="space-y-4">
                <select
                  value={srvForm.model}
                  onChange={(e) => setSrvForm({ ...srvForm, model: e.target.value })}
                  className="w-full bg-black/60 border border-white/20 px-4 py-2.5 text-sm text-white"
                >
                  {BMW_MODELS.map((m) => (
                    <option key={m.id} value={m.shortName}>{m.shortName}</option>
                  ))}
                </select>
                <input
                  type="text"
                  required
                  value={srvForm.regNo}
                  onChange={(e) => setSrvForm({ ...srvForm, regNo: e.target.value })}
                  placeholder="Vehicle Reg No (e.g. MH 10 DX 7468)"
                  className="w-full bg-black/60 border border-white/20 px-4 py-2.5 text-sm text-white"
                />
                <select
                  value={srvForm.serviceType}
                  onChange={(e) => setSrvForm({ ...srvForm, serviceType: e.target.value })}
                  className="w-full bg-black/60 border border-white/20 px-4 py-2.5 text-sm text-white"
                >
                  <option>Periodic BSI Maintenance</option>
                  <option>High-Voltage EV Health Check</option>
                  <option>Brake Pad &amp; Wheel Alignment</option>
                  <option>Express Oil &amp; Filter Service</option>
                </select>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={srvForm.name}
                    onChange={(e) => setSrvForm({ ...srvForm, name: e.target.value })}
                    placeholder="Owner Name"
                    className="w-full bg-black/60 border border-white/20 px-4 py-2.5 text-sm text-white"
                  />
                  <input
                    type="tel"
                    required
                    value={srvForm.phone}
                    onChange={(e) => setSrvForm({ ...srvForm, phone: e.target.value })}
                    placeholder="Mobile Number"
                    className="w-full bg-black/60 border border-white/20 px-4 py-2.5 text-sm text-white"
                  />
                </div>
                <input
                  type="date"
                  required
                  value={srvForm.date}
                  onChange={(e) => setSrvForm({ ...srvForm, date: e.target.value })}
                  className="w-full bg-black/60 border border-white/20 px-4 py-2.5 text-sm text-white"
                />
                <button
                  type="submit"
                  className="w-full py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white cursor-pointer"
                  style={{ backgroundColor: mode.accent }}
                >
                  Confirm Workshop Slot
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* SPECS MODAL */}
      {detailModel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="w-full max-w-2xl bg-[#0D1017] border border-white/15 overflow-hidden">
            <div className="relative h-64">
              <SafeCarImg src={detailModel.image} alt={detailModel.shortName} badge={detailModel.badge} className="w-full h-full object-cover" />
              <button onClick={() => setDetailModel(null)} className="absolute top-4 right-4 w-9 h-9 bg-black/75 border border-white/25 flex items-center justify-center cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-7 space-y-4">
              <p className="text-[11px] uppercase tracking-[0.25em]" style={{ color: mode.accent }}>{detailModel.tag}</p>
              <h3 className="text-3xl font-light">{detailModel.shortName}</h3>
              <p className="text-lg font-semibold">{detailModel.priceDisplay}</p>
              <p className="text-sm text-white/70">{detailModel.tagline}</p>
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="p-3 bg-white/5 border border-white/10">
                  <p className="text-[10px] uppercase text-white/50">Power</p>
                  <p className="text-base font-semibold mt-1">{detailModel.power}</p>
                </div>
                <div className="p-3 bg-white/5 border border-white/10">
                  <p className="text-[10px] uppercase text-white/50">0–100 km/h</p>
                  <p className="text-base font-semibold mt-1">{detailModel.zeroToHundred}</p>
                </div>
                <div className="p-3 bg-white/5 border border-white/10">
                  <p className="text-[10px] uppercase text-white/50">Torque</p>
                  <p className="text-base font-semibold mt-1">{detailModel.torque}</p>
                </div>
              </div>
              <div className="pt-4 flex flex-wrap gap-3">
                <button
                  onClick={() => {
                    const m = detailModel;
                    setDetailModel(null);
                    openConfigurator(m);
                  }}
                  className="px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white cursor-pointer"
                  style={{ backgroundColor: mode.accent }}
                >
                  Build Your Own
                </button>
                <button
                  onClick={() => {
                    const m = detailModel;
                    setDetailModel(null);
                    setRpmCar(m);
                  }}
                  className="px-5 py-3 border border-white/30 text-xs uppercase tracking-[0.18em] flex items-center gap-1.5 cursor-pointer"
                >
                  <Gauge className="w-4 h-4" /> RPM &amp; Race
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CONFIGURATOR MODAL */}
      {configModel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0C0F15] border border-white/15 p-6 sm:p-9">
            <div className="flex items-center justify-between border-b border-white/10 pb-5 mb-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em]" style={{ color: mode.accent }}>BMW INDIVIDUAL CONFIGURATOR</p>
                <h3 className="text-2xl sm:text-3xl font-light mt-1">Configure {configModel.shortName}</h3>
              </div>
              <button onClick={() => setConfigModel(null)} className="w-9 h-9 border border-white/25 flex items-center justify-center cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid md:grid-cols-12 gap-8">
              <div className="md:col-span-5 space-y-4">
                <div className="h-56 border relative overflow-hidden" style={{ borderColor: `${selectedPaint.hex}99`, boxShadow: `0 0 40px ${selectedPaint.hex}55` }}>
                  <SafeCarImg src={configModel.image} alt={configModel.shortName} badge={configModel.badge} className="w-full h-full object-cover" />
                  <div className="absolute bottom-3 left-3 px-3 py-1 bg-black/80 border border-white/20 text-[10px] uppercase tracking-widest flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full border border-white/40" style={{ backgroundColor: selectedPaint.hex }} />
                    {selectedPaint.name}
                  </div>
                </div>

                <div className="p-4 bg-white/[0.03] border border-white/10 space-y-2 text-xs">
                  <div className="flex justify-between text-white/65">
                    <span>Base Ex-Showroom</span>
                    <span className="text-white">₹{configModel.priceNum.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-white/65">
                    <span>Alloy Wheels</span>
                    <span className="text-white">{selectedAlloy.price ? `+₹${selectedAlloy.price.toLocaleString("en-IN")}` : "Included"}</span>
                  </div>
                  <div className="flex justify-between text-white/65">
                    <span>Paint + Upholstery</span>
                    <span className="text-white">+₹{(selectedPaint.price + selectedInterior.price).toLocaleString("en-IN")}</span>
                  </div>
                  <div className="pt-3 border-t border-white/10 flex justify-between items-baseline">
                    <span className="uppercase tracking-widest text-white/70">Configured Total</span>
                    <span className="text-2xl font-semibold" style={{ color: mode.accent }}>
                      ₹{configuredTotal.toLocaleString("en-IN")}*
                    </span>
                  </div>
                </div>
              </div>

              <div className="md:col-span-7 space-y-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-white/60 mb-3">01 · Exterior Paint</p>
                  <div className="flex flex-wrap gap-2">
                    {PAINT_OPTIONS.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setSelectedPaint(p)}
                        className={`px-3 py-2 border text-xs flex items-center gap-2 cursor-pointer ${
                          selectedPaint.id === p.id ? "border-white bg-white/10 text-white" : "border-white/15 text-white/70"
                        }`}
                      >
                        <span className="w-4 h-4 rounded-full border border-white/30" style={{ backgroundColor: p.hex }} />
                        {p.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-white/60 mb-3">02 · Alloy Wheels</p>
                  <div className="space-y-2">
                    {ALLOY_OPTIONS.map((w) => (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => setSelectedAlloy(w)}
                        className={`w-full p-3 border text-left text-xs flex justify-between cursor-pointer ${
                          selectedAlloy.id === w.id ? "border-white bg-white/10" : "border-white/15 text-white/70"
                        }`}
                      >
                        <span>{w.name}</span>
                        <span className="font-semibold">{w.price ? `+₹${w.price.toLocaleString("en-IN")}` : "Standard"}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-white/60 mb-3">03 · Interior Leather</p>
                  <div className="space-y-2">
                    {INTERIOR_OPTIONS.map((u) => (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() => setSelectedInterior(u)}
                        className={`w-full p-3 border text-left text-xs flex justify-between cursor-pointer ${
                          selectedInterior.id === u.id ? "border-white bg-white/10" : "border-white/15 text-white/70"
                        }`}
                      >
                        <span>{u.name}</span>
                        <span className="font-semibold">{u.price ? `+₹${u.price.toLocaleString("en-IN")}` : "Standard"}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleConfigWhatsApp}
                  className="w-full py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white flex items-center justify-center gap-2 cursor-pointer"
                  style={{ backgroundColor: mode.accent }}
                >
                  <MessageCircle className="w-4 h-4" /> Save to Garage &amp; Send on WhatsApp <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TEST DRIVE MODAL */}
      {testDriveOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="w-full max-w-lg bg-[#0C0F15] border border-white/15 p-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.26em]" style={{ color: mode.accent }}>BMW PRIVATE SHOWCASE</p>
                <h3 className="text-2xl font-light mt-0.5">Request a Test Drive</h3>
              </div>
              <button onClick={() => setTestDriveOpen(false)} className="w-9 h-9 border border-white/25 flex items-center justify-center cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            {tdSubmitted ? (
              <div className="py-6 text-center space-y-3">
                <Check className="w-8 h-8 mx-auto" style={{ color: mode.accent }} />
                <h4 className="text-xl">Test Drive Sent &amp; Saved!</h4>
                <p className="text-xs text-white/60">Track status anytime inside User Login / Admin Console.</p>
                <button onClick={() => setTestDriveOpen(false)} className="px-6 py-2.5 bg-white text-black text-xs uppercase cursor-pointer">
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleTestDriveSubmit} className="space-y-4">
                <input
                  type="text"
                  value={testDriveModel}
                  onChange={(e) => setTestDriveModel(e.target.value)}
                  className="w-full bg-black/50 border border-white/20 px-4 py-2.5 text-sm text-white"
                />
                <input
                  type="text"
                  required
                  value={tdForm.name}
                  onChange={(e) => setTdForm({ ...tdForm, name: e.target.value })}
                  placeholder="Your Full Name"
                  className="w-full bg-black/50 border border-white/20 px-4 py-2.5 text-sm text-white"
                />
                <input
                  type="tel"
                  required
                  value={tdForm.phone}
                  onChange={(e) => setTdForm({ ...tdForm, phone: e.target.value })}
                  placeholder="Mobile Number"
                  className="w-full bg-black/50 border border-white/20 px-4 py-2.5 text-sm text-white"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={tdForm.city}
                    onChange={(e) => setTdForm({ ...tdForm, city: e.target.value })}
                    placeholder="City"
                    className="w-full bg-black/50 border border-white/20 px-4 py-2.5 text-sm text-white"
                  />
                  <input
                    type="date"
                    value={tdForm.date}
                    onChange={(e) => setTdForm({ ...tdForm, date: e.target.value })}
                    className="w-full bg-black/50 border border-white/20 px-4 py-2.5 text-sm text-white"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white cursor-pointer"
                  style={{ backgroundColor: mode.accent }}
                >
                  Confirm on WhatsApp &amp; Save Booking
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* COOKIE BANNER */}
      {!cookieStatus && (
        <div className="fixed bottom-4 inset-x-4 sm:left-auto sm:right-6 sm:max-w-md z-40 bg-[#0D1017]/95 backdrop-blur-xl border border-white/20 p-5 shadow-2xl">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] mb-2">
            <Cookie className="w-4 h-4" style={{ color: mode.accent }} /> Cookie Usage.
          </div>
          <p className="text-[11px] text-white/65 leading-relaxed">
            We use cookies, including third-party cookies, for analytical purposes and personalised
            advertising. By clicking &ldquo;Accept all&rdquo; you agree to further processing.
          </p>
          <div className="mt-4 flex gap-2.5">
            <button onClick={() => handleCookie("rejected")} className="flex-1 py-2.5 border border-white/25 text-[11px] uppercase cursor-pointer">
              Customise/reject
            </button>
            <button
              onClick={() => handleCookie("accepted")}
              className="flex-1 py-2.5 text-[11px] font-semibold uppercase text-white cursor-pointer"
              style={{ backgroundColor: mode.accent }}
            >
              Accept all
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  X,
  Check,
  Zap,
  MessageCircle,
  Menu,
  ArrowUpRight,
  Volume2,
  VolumeX,
  Gauge,
  Flame,
  RotateCcw,
  SlidersHorizontal,
  BatteryCharging,
  User,
  Lock,
  LogOut,
  Trash2,
  MoveHorizontal,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ArrowLeftRight,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const WHATSAPP_NUMBER = "917972314674";

// ==========================================
// DATA — FLAGSHIP, 22+ LINEUP & ELECTRIC
// ==========================================
const BMW_MODELS = [
  {
    id: "bmw-7",
    index: "01",
    tag: "FLAGSHIP SALOON",
    badge: "THE 7",
    name: "BMW 7 Series",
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
    torqueNum: 520,
    image: "/cars/bmw-7.jpg",
    tagline: "Executive Lounge luxury, 31.3-inch 8K Theatre Screen, and Iconic Glow crystal grille.",
  },
  {
    id: "bmw-i5",
    index: "02",
    tag: "ALL-ELECTRIC EXECUTIVE",
    badge: "i5 LWB",
    name: "BMW i5 Long Wheelbase",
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
    torqueNum: 430,
    image: "/cars/bmw-i5.jpg",
    tagline: "Zero-emission business athlete engineered with Hans Zimmer IconicSounds.",
  },
  {
    id: "bmw-x1",
    index: "03",
    tag: "COMPACT LUXURY SAV",
    badge: "X1 LWB",
    name: "BMW X1 Long Wheelbase",
    shortName: "BMW X1 Long Wheelbase",
    category: "X Series",
    fuel: "Petrol / Diesel / EV",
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
    torqueNum: 300,
    image: "/cars/bmw-x1.jpg",
    tagline: "Sculpted monolithic proportions with Widescreen Curved Display and panoramic glass roof.",
  },
  {
    id: "bmw-x6-m60i",
    index: "04",
    tag: "M TWINPOWER V8",
    badge: "X6 M60i",
    name: "BMW X6 M60i xDrive",
    shortName: "BMW X6 M60i",
    category: "M Series",
    fuel: "4.4L V8 Mild-Hybrid",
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
    torqueNum: 750,
    image: "/cars/bmw-x6.jpg",
    tagline: "Coupe-SUV precision powered by a 4.4-litre V8, M Sport exhaust, and active roll stabilisation.",
  },
];

const ALL_BMW_CATALOG = [
  { id: "ix1-lwb", name: "BMW iX1 LWB", badge: "New", body: "SUV", series: "X", drivetrain: "100% Electric", isM: false, special: null, priceNum: 4900000, priceDisplay: "₹49,00,000*", power: "204 hp", zeroToHundred: "8.6 s", torque: "250 Nm", maxRpm: 14000, image: "/cars/bmw-x1.jpg", soundType: "ev", tagline: "Grand all-electric Long Wheelbase SAV engineered for everyday comfort." },
  { id: "i7-edrive50", name: "BMW i7 eDrive50", badge: "New", body: "Sedan", series: "7", drivetrain: "100% Electric", isM: false, special: null, priceNum: 20500000, priceDisplay: "₹2,05,00,000*", power: "455 hp", zeroToHundred: "5.5 s", torque: "650 Nm", maxRpm: 15000, image: "/cars/bmw-7.jpg", soundType: "ev", tagline: "Fully electric flagship combining 603 km WLTP range and rear Theatre Screen." },
  { id: "i5-m60", name: "BMW i5 M60 xDrive", badge: "M Model", body: "Sedan", series: "5", drivetrain: "100% Electric", isM: true, special: null, priceNum: 11950000, priceDisplay: "₹1,19,50,000*", power: "601 hp", zeroToHundred: "3.8 s", torque: "795 Nm", maxRpm: 16000, image: "/cars/bmw-i5.jpg", soundType: "ev", tagline: "BMW i ingenuity meets BMW M fury — 100% electric executive thriller." },
  { id: "i5-lwb", name: "BMW i5 LWB", badge: "New", body: "Sedan", series: "5", drivetrain: "100% Electric", isM: false, special: null, priceNum: 7960000, priceDisplay: "₹79,60,000*", power: "340 hp", zeroToHundred: "6.0 s", torque: "430 Nm", maxRpm: 14000, image: "/cars/bmw-i5.jpg", soundType: "ev", tagline: "Long Wheelbase electric business sedan with silent poise." },
  { id: "m5-phev", name: "BMW M5 Hybrid", badge: "M Hybrid", body: "Sedan", series: "5", drivetrain: "Plug-in Hybrid", isM: true, special: null, priceNum: 19900000, priceDisplay: "₹1,99,00,000*", power: "727 hp", zeroToHundred: "3.5 s", torque: "1,000 Nm", maxRpm: 8000, image: "/cars/bmw-m5.jpg", soundType: "v8", tagline: "M HYBRID V8 super-sedan delivering 727 hp and pure electric city stealth." },
  { id: "x7-petrol", name: "BMW X7 xDrive40i", badge: "Flagship", body: "SUV", series: "X", drivetrain: "Petrol", isM: false, special: null, priceNum: 13100000, priceDisplay: "₹1,31,00,000*", power: "381 hp", zeroToHundred: "5.8 s", torque: "520 Nm", maxRpm: 7000, image: "/cars/bmw-x7.jpg", soundType: "i6", tagline: "Three-row luxury SAV with Sky Lounge panoramic glass roof." },
  { id: "x6-m60i", name: "BMW X6 M60i", badge: "M Model", body: "SUV", series: "X", drivetrain: "Petrol", isM: true, special: null, priceNum: 17790000, priceDisplay: "₹1,77,90,000*", power: "530 hp", zeroToHundred: "4.3 s", torque: "750 Nm", maxRpm: 7800, image: "/cars/bmw-x6.jpg", soundType: "v8", tagline: "Coupe-SUV silhouette driven by an M TwinPower Turbo V8." },
  { id: "x5-petrol", name: "BMW X5 xDrive40i", badge: "SAV", body: "SUV", series: "X", drivetrain: "Petrol", isM: false, special: null, priceNum: 9700000, priceDisplay: "₹97,00,000*", power: "381 hp", zeroToHundred: "5.4 s", torque: "520 Nm", maxRpm: 7000, image: "/cars/bmw-x7.jpg", soundType: "i6", tagline: "Adaptive air suspension paired with curved digital cockpit." },
  { id: "x3-new-petrol", name: "The New BMW X3", badge: "New", body: "SUV", series: "X", drivetrain: "Petrol", isM: false, special: null, priceNum: 7580000, priceDisplay: "₹75,80,000*", power: "190 hp", zeroToHundred: "7.8 s", torque: "310 Nm", maxRpm: 6800, image: "/cars/bmw-x1.jpg", soundType: "i6", tagline: "Monolithic next-generation X3 with BMW Operating System 9." },
  { id: "7-series-petrol", name: "BMW 7 Series 740i", badge: "New", body: "Sedan", series: "7", drivetrain: "Petrol", isM: false, special: null, priceNum: 19500000, priceDisplay: "₹1,95,00,000*", power: "381 hp", zeroToHundred: "5.4 s", torque: "520 Nm", maxRpm: 7200, image: "/cars/bmw-7.jpg", soundType: "i6", tagline: "Executive Lounge luxury with Iconic Glow grille and crystal headlights." },
  { id: "5-lwb-petrol", name: "BMW 5 Series LWB", badge: "Sedan", body: "Sedan", series: "5", drivetrain: "Petrol", isM: false, special: null, priceNum: 7290000, priceDisplay: "₹72,90,000*", power: "258 hp", zeroToHundred: "6.5 s", torque: "400 Nm", maxRpm: 7000, image: "/cars/bmw-i5.jpg", soundType: "i6", tagline: "Long Wheelbase business sedan crafted for rear-seat opulence." },
  { id: "4-series-cabrio", name: "BMW 4 Series Cabrio", badge: "M Model", body: "Convertible", series: "4", drivetrain: "Petrol", isM: true, special: null, priceNum: 10800000, priceDisplay: "₹1,08,00,000*", power: "374 hp", zeroToHundred: "4.9 s", torque: "500 Nm", maxRpm: 7500, image: "/cars/bmw-3.jpg", soundType: "v8", tagline: "Open-top grand touring thrill with sculpted soft-top roof." },
  { id: "m4-coupe", name: "BMW M4 Competition", badge: "M Model", body: "Coupé", series: "4", drivetrain: "Petrol", isM: true, special: null, priceNum: 15300000, priceDisplay: "₹1,53,00,000*", power: "530 hp", zeroToHundred: "3.5 s", torque: "650 Nm", maxRpm: 8000, image: "/cars/bmw-m4.jpg", soundType: "v8", tagline: "Track-honed M xDrive coupé with carbon roof and motorsport telemetry." },
  { id: "3-series-m", name: "BMW M340i xDrive", badge: "M Model", body: "Sedan", series: "3", drivetrain: "Petrol", isM: true, special: null, priceNum: 7490000, priceDisplay: "₹74,90,000*", power: "374 hp", zeroToHundred: "4.4 s", torque: "500 Nm", maxRpm: 7400, image: "/cars/bmw-3.jpg", soundType: "i6", tagline: "India's benchmark straight-six M Performance sports sedan." },
  { id: "m2-coupe", name: "BMW M2 Coupé", badge: "M Model", body: "Coupé", series: "2", drivetrain: "Petrol", isM: true, special: null, priceNum: 10300000, priceDisplay: "₹1,03,00,000*", power: "480 hp", zeroToHundred: "4.0 s", torque: "600 Nm", maxRpm: 7800, image: "/cars/bmw-m4.jpg", soundType: "v8", tagline: "Pure rear-wheel-drive compact M icon built for raw cornering precision." },
  { id: "2-series-gc", name: "BMW 2 Series Gran Coupé", badge: "New", body: "Coupé", series: "2", drivetrain: "Petrol", isM: false, special: null, priceNum: 4440000, priceDisplay: "₹44,40,000*", power: "176 hp", zeroToHundred: "7.1 s", torque: "280 Nm", maxRpm: 6600, image: "/cars/bmw-3.jpg", soundType: "i6", tagline: "Frameless doors and sporty silhouette — gateway into BMW ownership." },
  { id: "x7-diesel", name: "BMW X7 xDrive40d", badge: "Diesel", body: "SUV", series: "X", drivetrain: "Diesel", isM: false, special: null, priceNum: 13300000, priceDisplay: "₹1,33,00,000*", power: "340 hp", zeroToHundred: "5.9 s", torque: "700 Nm", maxRpm: 5500, image: "/cars/bmw-x7.jpg", soundType: "i6", tagline: "Effortless 700 Nm diesel torque for cross-country luxury cruising." },
  { id: "x5-diesel", name: "BMW X5 xDrive30d", badge: "Diesel", body: "SUV", series: "X", drivetrain: "Diesel", isM: false, special: null, priceNum: 9850000, priceDisplay: "₹98,50,000*", power: "286 hp", zeroToHundred: "6.1 s", torque: "650 Nm", maxRpm: 5400, image: "/cars/bmw-x1.jpg", soundType: "i6", tagline: "Commanding highway range with TwinPower Turbo diesel efficiency." },
  { id: "x3-diesel", name: "BMW X3 xDrive20d", badge: "Diesel", body: "SUV", series: "X", drivetrain: "Diesel", isM: false, special: null, priceNum: 7780000, priceDisplay: "₹77,80,000*", power: "197 hp", zeroToHundred: "7.7 s", torque: "400 Nm", maxRpm: 5200, image: "/cars/bmw-x1.jpg", soundType: "i6", tagline: "All-terrain xDrive intelligence paired with long-distance efficiency." },
  { id: "x1-diesel", name: "BMW X1 sDrive18d", badge: "Diesel", body: "SUV", series: "X", drivetrain: "Diesel", isM: false, special: null, priceNum: 5250000, priceDisplay: "₹52,50,000*", power: "150 hp", zeroToHundred: "8.9 s", torque: "360 Nm", maxRpm: 5000, image: "/cars/bmw-x1.jpg", soundType: "i6", tagline: "Versatile compact luxury SUV with curved digital cockpit." },
  { id: "neue-klasse-m", name: "BMW Vision Neue Klasse", badge: "Concept", body: "Sedan", series: "3", drivetrain: "100% Electric", isM: true, special: "Concept Cars", priceNum: 0, priceDisplay: "Future Vision", power: "Quad-Motor EV", zeroToHundred: "< 3.0 s", torque: "Next-Gen M", maxRpm: 18000, image: "/cars/bmw-neue-klasse.jpg", soundType: "ev", tagline: "Tomorrow's all-electric BMW architecture and Panoramic Vision HUD." },
  { id: "the-7-protection", name: "The 7 Protection", badge: "VR9 Armoured", body: "Sedan", series: "7", drivetrain: "Petrol", isM: false, special: "Protection Cars", priceNum: 0, priceDisplay: "On Private Request", power: "530 hp V8", zeroToHundred: "6.6 s", torque: "750 Nm", maxRpm: 7400, image: "/cars/bmw-7.jpg", soundType: "v8", tagline: "VR9 certified ballistic protection seamlessly integrated into 7 Series luxury." },
];

const ELECTRIC_SHOWCASE = [
  { id: "i5-m60", title: "BMW i5 M60 xDrive", short: "i5 M60", image: "/cars/bmw-i5.jpg", wltpKm: 516, tenMinChargeKm: 146, consumption: "18.2 kWh/100 km", soundType: "ev", maxRpm: 16000, power: "601 hp", torque: "795 Nm", desc: "Where BMW i ingenuity meets BMW M fury — 100% electric executive precision." },
  { id: "ix-xdrive50", title: "BMW iX xDrive50", short: "iX 50", image: "/cars/bmw-ix.jpg", wltpKm: 635, tenMinChargeKm: 145, consumption: "18.7 kWh/100 km", soundType: "ev", maxRpm: 15000, power: "523 hp", torque: "765 Nm", desc: "Minimalist monolithic SAV engineering delivering up to 635 km WLTP range." },
  { id: "i7-edrive50", title: "BMW i7 eDrive50", short: "i7", image: "/cars/bmw-7.jpg", wltpKm: 603, tenMinChargeKm: 159, consumption: "22.1 kWh/100 km", soundType: "ev", maxRpm: 15000, power: "455 hp", torque: "650 Nm", desc: "Whisper-quiet flagship saloon with rear Theatre Screen cinema." },
  { id: "ix1-lwb", title: "BMW iX1 Long Wheelbase", short: "iX1 LWB", image: "/cars/bmw-x1.jpg", wltpKm: 531, tenMinChargeKm: 120, consumption: "15.5 kWh/100 km", soundType: "ev", maxRpm: 14000, power: "204 hp", torque: "250 Nm", desc: "All-electric Long Wheelbase family SAV engineered for effortless daily range." },
];

const PAINT_OPTIONS = [
  { id: "sapphire", name: "Black Sapphire Metallic", hex: "#14161A", price: 0 },
  { id: "mineral", name: "Mineral White Metallic", hex: "#E5E7EB", price: 0 },
  { id: "tanzanite", name: "Individual Tanzanite Blue", hex: "#162A4C", price: 185000 },
  { id: "dravit", name: "Frozen Pure Grey", hex: "#52565E", price: 215000 },
  { id: "isle", name: "M Isle of Man Green", hex: "#144235", price: 240000 },
];

const ALLOY_OPTIONS = [
  { id: "20-star", name: '20" M Star-Spoke Bicolour', price: 0 },
  { id: "21-aero", name: '21" Individual Aerodynamic', price: 210000 },
  { id: "22-forged", name: '22" M Performance Forged', price: 360000 },
];

const INTERIOR_OPTIONS = [
  { id: "merino-black", name: "Merino Leather Black", price: 0 },
  { id: "tartufo", name: "Merino Leather Tartufo", price: 145000 },
  { id: "smoke-white", name: "Cashmere & Smoke White", price: 290000 },
];

const RIM_STYLES = [
  { id: "y-spoke", name: '22" M826 Forged Y-Spoke', finishLight: "#F4F4F5", finishMid: "#A1A1AA", finishDark: "#27272A", spokes: "10-Spoke Bi-Colour" },
  { id: "star", name: '20" M795 Twin-Star', finishLight: "#E4E4E7", finishMid: "#71717A", finishDark: "#18181B", spokes: "5-Twin Forged" },
  { id: "aero", name: '21" i-Aero Turbine', finishLight: "#CBD5E1", finishMid: "#64748B", finishDark: "#0F172A", spokes: "8-Blade Aero" },
];

const CALIPER_COLORS = [
  { id: "red", name: "M Compound Red", hex: "#C81E1E", light: "#EF4444" },
  { id: "blue", name: "M Sport Blue", hex: "#1557B0", light: "#3B82F6" },
  { id: "gold", name: "M Carbon Gold", hex: "#B45309", light: "#F59E0B" },
];

const FOOTER_COLUMNS = [
  { title: "Contact & Info", links: ["Customer support", "Online Genius (FAQ)", "Accident Support", "Request for Offer"] },
  { title: "Experience BMW", links: ["About us", "BMW careers", "BMW.com", "BMW Group", "BMW Chennai Plant"] },
  { title: "Assistance & Services", links: ["Book a Service Appointment", "MY BMW App", "BMW ConnectedDrive", "Warranties"] },
  { title: "Choose & Buy", links: ["Build your Own", "New Cars Search", "BMW Financial Services", "BMW Offers", "Book a Test Drive"] },
  { title: "Models", links: ["BMW X series", "BMW 7 series", "BMW 5 series", "BMW 4 series", "BMW 3 series", "BMW 2 series", "BMW M series", "BMW Protection Vehicles"] },
  { title: "BMW Electric Cars", links: ["BMW Electric Vehicles", "BMW i5 Long Wheelbase", "BMW i7", "BMW iX", "Charging Solutions"] },
];

const FOOTER_INFO_PAGES = {
  "Customer support": {
    eyebrow: "BMW INDIA CONCIERGE",
    title: "24×7 Customer Support",
    summary: "Direct concierge access for sales consultations, showroom visits, finance plans, and ownership care.",
    highlights: [
      { label: "Toll-Free Concierge", value: "1800 102 2269" },
      { label: "Email Desk", value: "contact.india@bmw.in" },
      { label: "Hours", value: "Mon – Sun · 9:00 AM – 8:00 PM" },
      { label: "WhatsApp Genius", value: "Instant Live Response" },
    ],
    cta: "Book Consultation",
  },
  "Online Genius (FAQ)": {
    eyebrow: "BMW ONLINE GENIUS",
    title: "Ownership & EV Answers",
    summary: "Key details on BMW India warranties, BSI maintenance, home wallbox chargers, and 360° Buyback finance.",
    highlights: [
      { label: "Vehicle Warranty", value: "2 Years Unlimited km (Up to 10 yrs)" },
      { label: "EV Battery Cover", value: "8 Years / 1,60,000 km" },
      { label: "Home Wallbox", value: "Included Installation Survey" },
      { label: "BMW 360° Plan", value: "Assured Buyback & Upgrade" },
    ],
    cta: "Ask on WhatsApp",
  },
  "Accident Support": {
    eyebrow: "24×7 EMERGENCY RESPONSE",
    title: "Roadside & Accident Support",
    summary: "Immediate flatbed towing to the nearest BMW Authorised Bodyshop and cashless insurance support.",
    highlights: [
      { label: "24×7 RSA Helpline", value: "1800 103 2211" },
      { label: "National Emergency", value: "Dial 112" },
      { label: "Recovery", value: "Zero-damage hydraulic flatbed" },
      { label: "Mobility Cover", value: "Courtesy car & stay support" },
    ],
    cta: "Contact Emergency Desk",
  },
  "About us": {
    eyebrow: "BMW GROUP INDIA",
    title: "Engineering Precision Since 2006",
    summary: "Headquartered in Gurugram with local production at Plant Chennai, leading India's luxury mobility market.",
    highlights: [
      { label: "Footprint", value: "Gurugram HQ · Chennai Plant" },
      { label: "Network", value: "80+ Touchpoints in 35+ Cities" },
      { label: "Green Energy", value: "100% Renewable Plant Power" },
      { label: "Digital Studio", value: "Crafted by Student Web Solutions" },
    ],
    cta: "Explore Models",
  },
  "BMW careers": {
    eyebrow: "CAREERS",
    title: "Shape Future Mobility",
    summary: "Software, AI/ML autonomous driving, EV powertrains, and retail engineering roles across India.",
    highlights: [
      { label: "BMW TechWorks", value: "AI/ML & Automotive Software" },
      { label: "Chennai Plant", value: "Manufacturing & Quality" },
      { label: "Product Genius", value: "Showroom Technology Specialists" },
      { label: "Internships", value: "6-Month Engineering Tracks" },
    ],
    cta: "Send Enquiry",
  },
  "BMW.com": {
    eyebrow: "GLOBAL EDITORIAL",
    title: "Vision Neue Klasse & Design",
    summary: "Inside BMW's next-generation 800V electric platform, circular materials, and M Motorsport heritage.",
    highlights: [
      { label: "Neue Klasse", value: "Panoramic Vision HUD" },
      { label: "M Division", value: "50+ Years of Track DNA" },
      { label: "Designworks", value: "Shy-Tech Minimalist Cabins" },
      { label: "Global", value: "Munich Innovation Hub" },
    ],
    cta: "View Concept Cars",
  },
  "BMW Group": {
    eyebrow: "CORPORATE",
    title: "The BMW Group",
    summary: "Four iconic brands — BMW, MINI, Rolls-Royce Motor Cars, and BMW Motorrad.",
    highlights: [
      { label: "Luxury Cars", value: "BMW · MINI · Rolls-Royce" },
      { label: "Motorcycles", value: "BMW Motorrad" },
      { label: "Financial Services", value: "BMW India Financial Services" },
      { label: "Production", value: "30+ Sites Worldwide" },
    ],
    cta: "Explore Lineup",
  },
  "BMW Chennai Plant": {
    eyebrow: "MAKE IN INDIA",
    title: "BMW Group Plant Chennai",
    summary: "Locally produces the 2 Series, 3 Series, 5 Series LWB, 7 Series, X1, X3, X5, X7, and M340i.",
    highlights: [
      { label: "Location", value: "Mahindra World City, Chennai" },
      { label: "Local Lineup", value: "10+ Flagship Models" },
      { label: "Sustainability", value: "100% Green Electricity" },
      { label: "Quality", value: "German DIN Laser Calibration" },
    ],
    cta: "Explore Lineup",
  },
  "MY BMW App": {
    eyebrow: "DIGITAL ECOSYSTEM",
    title: "My BMW App & Digital Key",
    summary: "Remote 3D camera view, smartphone UWB unlock, pre-conditioning cabin AC, and EV charge tracking.",
    highlights: [
      { label: "Remote 3D View", value: "Live 360° Surround Check" },
      { label: "Digital Key Plus", value: "Hands-Free Smartphone Unlock" },
      { label: "Climate Control", value: "Pre-Cool Cabin Before Stepping Out" },
      { label: "Service Alerts", value: "Live Tyre & BSI Diagnostics" },
    ],
    cta: "Explore Electric",
  },
  "BMW ConnectedDrive": {
    eyebrow: "OS 9 COCKPIT",
    title: "BMW ConnectedDrive",
    summary: "Over-the-air 5G upgrades, natural 'Hey BMW' assistant, and wireless Apple CarPlay & Android Auto.",
    highlights: [
      { label: "Voice Assistant", value: "Natural Language Cabin Control" },
      { label: "OTA Upgrades", value: "Remote Software Updates" },
      { label: "Intelligent eCall", value: "Automated Crash SOS" },
      { label: "Curved Display", value: "12.3\" + 14.9\" Glass Cockpit" },
    ],
    cta: "Open Studio",
  },
  Warranties: {
    eyebrow: "OWNERSHIP CARE",
    title: "Repair & Service Inclusive",
    summary: "Factory-backed BSI maintenance and extended BRI warranty packages using 100% genuine BMW OEM parts.",
    highlights: [
      { label: "Standard", value: "2 Years Unlimited km" },
      { label: "BRI Extension", value: "Up to 10 Years / 2,00,000 km" },
      { label: "BSI Service", value: "Oil, Filters, Brakes & Labour" },
      { label: "EV Battery", value: "8 Years / 1,60,000 km" },
    ],
    cta: "Book Service Slot",
  },
  "Legal Disclaimer/Imprint": {
    eyebrow: "LEGAL",
    title: "Disclaimer & Imprint",
    summary: "Independent interactive automotive concept engineered by Student Web Solutions. Indicative India ex-showroom pricing.",
    highlights: [
      { label: "Project Type", value: "Interactive Luxury Showcase" },
      { label: "Pricing", value: "Indicative Ex-Showroom India" },
      { label: "Trademarks", value: "BMW, M & i belong to BMW AG" },
      { label: "Engineered By", value: "Atharv Bodhe · Student Web Solutions" },
    ],
    cta: "Close",
  },
  "Privacy Policy": {
    eyebrow: "PRIVACY",
    title: "Client-Side Storage Policy",
    summary: "All test drive leads, service slots, saved builds, and accounts stay strictly inside your browser's localStorage.",
    highlights: [
      { label: "Storage", value: "Local Browser Only" },
      { label: "WhatsApp", value: "Opens only on explicit confirmation" },
      { label: "Tracking", value: "Zero third-party ad trackers" },
      { label: "Data Control", value: "Deletable anytime in Admin Panel" },
    ],
    cta: "Close",
  },
  "Contact Us": {
    eyebrow: "DIRECT DESK",
    title: "Connect With Us",
    summary: "Enquire about BMW models or commission a custom editorial web experience for your brand.",
    highlights: [
      { label: "BMW Concierge", value: "1800 102 2269" },
      { label: "WhatsApp Desk", value: "+91 79723 14674" },
      { label: "Location", value: "Maharashtra, India" },
      { label: "Studio", value: "Student Web Solutions" },
    ],
    cta: "Message on WhatsApp",
  },
};

const DEFAULT_LEADS = [
  { id: "TD-101", model: "BMW 7 Series", name: "Rohan Deshmukh", phone: "+91 98220 11223", city: "Pune", date: "2026-12-12", userEmail: "user@bmw.in", status: "Approved" },
  { id: "TD-102", model: "BMW X6 M60i", name: "Siddharth Kulkarni", phone: "+91 97650 88412", city: "Mumbai", date: "2026-12-15", userEmail: "siddharth@mail.com", status: "Pending" },
];

const DEFAULT_SERVICES = [
  { id: "SRV-501", model: "BMW X1 Long Wheelbase", regNo: "MH 10 DX 7468", serviceType: "Periodic BSI Maintenance", name: "Atharv Bodhe", phone: "+91 79723 14674", date: "2026-12-18", userEmail: "user@bmw.in", status: "Scheduled" },
];

const DEFAULT_USERS = [
  { name: "Atharv Bodhe", email: "user@bmw.in", pass: "bmw123", role: "user", city: "Vita, MH" },
  { name: "BMW Admin", email: "admin@bmw.in", pass: "admin123", role: "admin", city: "Pune HQ" },
];

const QUICK_JUMP_SECTIONS = [
  { id: "sec-hero", label: "Studio" },
  { id: "sec-lineup", label: "Lineup" },
  { id: "sec-launch", label: "0–100" },
  { id: "sec-wheel", label: "Tyre" },
  { id: "sec-anatomy", label: "Anatomy" },
  { id: "sec-curtain", label: "Day/Night" },
  { id: "sec-compare", label: "Compare" },
  { id: "offers", label: "EMI" },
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
// WEB AUDIO ENGINE + LUXURY UI CHIME
// ==========================================
let audioCtx = null;
let compressorNode = null;
let globalMuted = false;

function ensureAudioCtx() {
  if (globalMuted) return null;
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

function playUiClick(freq = 540) {
  const c = ensureAudioCtx();
  if (!c) return;
  const now = c.currentTime;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, now);
  osc.frequency.exponentialRampToValueAtTime(freq * 0.65, now + 0.045);
  gain.gain.setValueAtTime(0.06, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
  osc.connect(gain);
  gain.connect(getMasterOut(c));
  osc.start(now);
  osc.stop(now + 0.055);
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

function playLaunchSweep(type = "v8", durationSec = 2.4) {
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
  gain.gain.exponentialRampToValueAtTime(type === "ev" ? 0.32 : 0.56, now + 0.16);
  gain.gain.setValueAtTime(type === "ev" ? 0.28 : 0.5, now + durationSec - 0.35);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec + 0.15);

  filter.connect(gain);
  gain.connect(out);

  const freqs = type === "ev" ? [140, 280, 420] : type === "v8" ? [52, 78, 104] : [68, 102, 136];
  freqs.forEach((startF, idx) => {
    const osc = c.createOscillator();
    osc.type = type === "ev" ? "sine" : idx === 0 ? "sawtooth" : "square";
    osc.frequency.setValueAtTime(startF, now);
    if (type !== "ev") {
      osc.frequency.exponentialRampToValueAtTime(startF * 3.2, now + durationSec * 0.45);
      osc.frequency.setValueAtTime(startF * 2.05, now + durationSec * 0.48);
      osc.frequency.exponentialRampToValueAtTime(startF * 3.85, now + durationSec);
    } else {
      osc.frequency.exponentialRampToValueAtTime(startF * 3.6, now + durationSec);
    }
    osc.connect(filter);
    osc.start(now);
    osc.stop(now + durationSec + 0.2);
  });
}

// ==========================================
// CLEAN BUTTON & SHARED COMPONENTS
// ==========================================
function MagneticBtn({ children, className = "", onClick, ...rest }) {
  return (
    <button
      onClick={(e) => {
        playUiClick(560);
        onClick?.(e);
      }}
      className={`transition-transform duration-200 active:scale-95 ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

function BmwRoundel({ className = "w-8 h-8" }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-label="BMW">
      <circle cx="50" cy="50" r="48" fill="#09090B" stroke="#D4D4D8" strokeWidth="3.5" />
      <circle cx="50" cy="50" r="32" fill="#FFFFFF" stroke="#A1A1AA" strokeWidth="1.5" />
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
  useEffect(() => {
    setFailed(false);
  }, [src]);
  if (failed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#111215] text-white/30 p-6">
        <span className="text-2xl font-light tracking-[0.35em] uppercase">{badge}</span>
        <span className="text-[10px] tracking-[0.2em] uppercase mt-2">{src}</span>
      </div>
    );
  }
  return <img src={src} alt={alt} onError={() => setFailed(true)} className={className} />;
}

// ==========================================
// 1. AUTO-SWEEP FLASHLIGHT + SPLIT GARAGE INTRO
// ==========================================
function GarageFlashlightIntro({ onRevealDone }) {
  const topBladeRef = useRef(null);
  const bottomBladeRef = useRef(null);
  const flashRef = useRef(null);
  const laserRef = useRef(null);
  const overlayRef = useRef(null);
  const userMovedRef = useRef(false);

  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [triggered, setTriggered] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (triggered) return;
    let raf;
    let t = 0;
    const sweep = () => {
      if (!userMovedRef.current) {
        t += 0.018;
        setPos({
          x: 50 + Math.cos(t) * 26,
          y: 50 + Math.sin(t * 1.4) * 14,
        });
      }
      raf = requestAnimationFrame(sweep);
    };
    raf = requestAnimationFrame(sweep);
    return () => cancelAnimationFrame(raf);
  }, [triggered]);

  const handlePointerMove = (e) => {
    if (triggered) return;
    userMovedRef.current = true;
    setPos({
      x: (e.clientX / window.innerWidth) * 100,
      y: (e.clientY / window.innerHeight) * 100,
    });
  };

  const igniteAndOpen = (withSound = true) => {
    if (triggered) return;
    setTriggered(true);
    if (withSound) playIgnitionSound("v8");

    const tl = gsap.timeline({
      onComplete: () => {
        setGone(true);
        onRevealDone?.();
      },
    });

    tl.fromTo(laserRef.current, { scaleX: 0, opacity: 1 }, { scaleX: 1, duration: 0.38, ease: "expo.inOut" })
      .to(flashRef.current, { opacity: 0.8, duration: 0.1, ease: "power2.in" }, "-=0.06")
      .to(flashRef.current, { opacity: 0, duration: 0.42, ease: "power2.out" })
      .to(topBladeRef.current, { yPercent: -102, duration: 0.95, ease: "expo.inOut" }, "-=0.35")
      .to(bottomBladeRef.current, { yPercent: 102, duration: 0.95, ease: "expo.inOut" }, "<")
      .to(laserRef.current, { opacity: 0, duration: 0.2 }, "<")
      .to(overlayRef.current, { opacity: 0, duration: 0.2 }, "-=0.25");
  };

  if (gone) return null;

  return (
    <div
      ref={overlayRef}
      onPointerMove={handlePointerMove}
      onClick={() => igniteAndOpen(true)}
      className="fixed inset-0 z-[90] overflow-hidden select-none cursor-pointer"
    >
      <div
        ref={topBladeRef}
        className="absolute inset-x-0 top-0 h-1/2 bg-[#050506] border-b border-white/15 overflow-hidden will-change-transform"
      >
        <div
          className="absolute inset-0 h-[200%]"
          style={{
            WebkitMaskImage: `radial-gradient(circle 280px at ${pos.x}% ${pos.y}%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 50%, transparent 80%)`,
            maskImage: `radial-gradient(circle 280px at ${pos.x}% ${pos.y}%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 50%, transparent 80%)`,
          }}
        >
          <SafeCarImg src="/cars/bmw-7.jpg" alt="BMW Silhouette" className="w-full h-full object-cover" />
        </div>

        <div className="relative z-10 p-6 sm:p-10 flex items-center justify-between text-[10px] uppercase tracking-[0.32em] text-white/60 pointer-events-none">
          <span className="flex items-center gap-3">
            <BmwRoundel className="w-6 h-6" /> BMW ATELIER · INDIA
          </span>
          <span className="hidden sm:inline">BAY 07 // READY</span>
        </div>

        <div className="absolute bottom-6 inset-x-0 text-center pointer-events-none px-4">
          <p className="text-[10px] uppercase tracking-[0.4em] text-white/50 mb-2">
            THE ULTIMATE DIGITAL SHOWROOM
          </p>
          <h1 className="text-3xl sm:text-5xl font-extralight tracking-[0.22em] uppercase text-white">
            ENTER THE BAY
          </h1>
        </div>
      </div>

      <div
        ref={bottomBladeRef}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#050506] border-t border-white/15 overflow-hidden will-change-transform"
      >
        <div
          className="absolute inset-0 -top-full h-[200%]"
          style={{
            WebkitMaskImage: `radial-gradient(circle 280px at ${pos.x}% ${pos.y}%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 50%, transparent 80%)`,
            maskImage: `radial-gradient(circle 280px at ${pos.x}% ${pos.y}%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 50%, transparent 80%)`,
          }}
        >
          <SafeCarImg src="/cars/bmw-7.jpg" alt="BMW Silhouette Bottom" className="w-full h-full object-cover" />
        </div>

        <div className="relative z-10 pt-8 flex flex-col items-center pointer-events-none">
          <span className="px-6 py-2.5 bg-white text-black text-[11px] font-bold uppercase tracking-[0.26em] shadow-2xl flex items-center gap-2">
            <Flame className="w-3.5 h-3.5 text-red-600" /> Tap Anywhere to Ignite
          </span>
          <p className="text-[10px] uppercase tracking-[0.28em] text-white/45 mt-3">
            V8 COLD START · SOUND ON
          </p>
        </div>

        <div className="absolute bottom-6 sm:bottom-10 inset-x-6 sm:inset-x-10 flex items-center justify-between text-[10px] tracking-[0.28em] uppercase text-white/45">
          <span className="tabular-nums pointer-events-none">
            BEAM {Math.round(pos.x).toString().padStart(2, "0")}° / {Math.round(pos.y).toString().padStart(2, "0")}°
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              igniteAndOpen(false);
            }}
            className="text-white/65 hover:text-white underline underline-offset-4 cursor-pointer"
          >
            Enter Silent →
          </button>
        </div>
      </div>

      <div
        ref={laserRef}
        className="absolute top-1/2 inset-x-0 h-[3px] -translate-y-1/2 z-30 origin-center scale-x-0 pointer-events-none"
        style={{
          background: "linear-gradient(90deg, #00A8E8 0%, #1C69D4 50%, #E22718 100%)",
          boxShadow: "0 0 28px rgba(28,105,212,0.9)",
        }}
      />

      <div ref={flashRef} className="absolute inset-0 bg-white opacity-0 pointer-events-none z-40" />
    </div>
  );
}

// ==========================================
// 2. FLOATING QUICK-JUMP CAPSULE
// ==========================================
function FloatingQuickDock({ hidden }) {
  const [activeSec, setActiveSec] = useState("sec-hero");

  useEffect(() => {
    const observers = [];
    QUICK_JUMP_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveSec(id);
          });
        },
        { rootMargin: "-40% 0px -45% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  if (hidden) return null;

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-30 max-w-[94vw]">
      <div className="bg-[#09090B]/90 backdrop-blur-xl border border-white/15 px-2 py-1.5 rounded-full shadow-2xl flex items-center gap-1 overflow-x-auto no-scrollbar">
        {QUICK_JUMP_SECTIONS.map((s) => {
          const active = activeSec === s.id;
          return (
            <button
              key={s.id}
              onClick={() => {
                playUiClick(620);
                document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`px-3.5 py-1.5 rounded-full text-[10px] font-semibold uppercase tracking-[0.18em] whitespace-nowrap transition-all cursor-pointer ${
                active ? "bg-white text-black" : "text-white/60 hover:text-white"
              }`}
            >
              {s.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ==========================================
// 3. EASY-CONTROL HORIZONTAL SHOWROOM GALLERY
// ==========================================
function ShowroomGallery({ onOpenRpm, onConfigure, onExploreAll }) {
  const scrollerRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const scrollToCard = (idx) => {
    const safeIdx = Math.max(0, Math.min(BMW_MODELS.length - 1, idx));
    setActiveIdx(safeIdx);
    playUiClick(520);
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.children[safeIdx];
    if (card) {
      el.scrollTo({ left: card.offsetLeft - 24, behavior: "smooth" });
    }
  };

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const width = el.children[0]?.offsetWidth || 1;
    const idx = Math.round(el.scrollLeft / (width + 24));
    setActiveIdx(Math.max(0, Math.min(BMW_MODELS.length - 1, idx)));
  };

  return (
    <section id="sec-lineup" className="bg-[#F4F4F1] text-[#09090B] py-24 border-b border-black/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="reveal-up">
          <p className="text-[11px] uppercase tracking-[0.34em] text-neutral-500">CURATED SHOWROOM</p>
          <h2 className="text-3xl sm:text-5xl font-extralight tracking-tight mt-1">
            Four Icons. One Atelier.
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            {BMW_MODELS.map((m, i) => (
              <button
                key={m.id}
                onClick={() => scrollToCard(i)}
                className={`h-1.5 transition-all cursor-pointer ${
                  activeIdx === i ? "w-8 bg-[#09090B]" : "w-2 bg-black/20 hover:bg-black/45"
                }`}
                aria-label={m.shortName}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollToCard(activeIdx - 1)}
              disabled={activeIdx === 0}
              className="w-10 h-10 border border-black/20 hover:border-black disabled:opacity-30 flex items-center justify-center bg-white cursor-pointer"
              aria-label="Previous Car"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollToCard(activeIdx + 1)}
              disabled={activeIdx === BMW_MODELS.length - 1}
              className="w-10 h-10 border border-black/20 hover:border-black disabled:opacity-30 flex items-center justify-center bg-white cursor-pointer"
              aria-label="Next Car"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={onExploreAll}
            className="hidden sm:flex text-xs font-semibold uppercase tracking-[0.22em] items-center gap-1.5 hover:gap-2.5 transition-all cursor-pointer ml-2"
          >
            All 22+ <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="flex gap-6 px-5 sm:px-8 max-w-7xl mx-auto overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar"
      >
        {BMW_MODELS.map((car) => (
          <div
            key={car.id}
            onClick={() => onOpenRpm(car)}
            className="min-w-[88vw] sm:min-w-[540px] lg:min-w-[740px] snap-start bg-white border border-black/10 hover:border-black transition-all duration-500 grid md:grid-cols-12 overflow-hidden cursor-pointer group shrink-0 shadow-[0_20px_50px_rgba(0,0,0,0.05)]"
          >
            <div className="md:col-span-7 aspect-[16/10] md:aspect-auto overflow-hidden bg-black relative">
              <SafeCarImg
                src={car.image}
                alt={car.name}
                badge={car.badge}
                className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-700 ease-out"
              />
              <span className="absolute top-4 left-4 text-4xl font-extralight text-white/35 font-mono pointer-events-none">
                {car.index}
              </span>
            </div>

            <div className="md:col-span-5 p-7 flex flex-col justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#1C69D4]">{car.tag}</p>
                <h3 className="text-2xl font-light tracking-tight mt-2">{car.name}</h3>
                <p className="text-base font-semibold mt-1">{car.priceDisplay}</p>
                <p className="text-xs text-neutral-600 mt-3 leading-relaxed">{car.tagline}</p>

                <div className="grid grid-cols-2 gap-3 mt-5 pt-4 border-t border-black/10 text-xs">
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.22em] text-neutral-400">POWER</p>
                    <p className="font-semibold mt-0.5">{car.power}</p>
                  </div>
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.22em] text-neutral-400">0–100 KM/H</p>
                    <p className="font-semibold mt-0.5">{car.zeroToHundred}</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-2.5 mt-6">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenRpm(car);
                  }}
                  className="flex-1 py-3 bg-[#09090B] text-white hover:bg-neutral-800 text-[10px] font-semibold uppercase tracking-[0.22em] flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Flame className="w-3.5 h-3.5" /> Rev
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onConfigure(car);
                  }}
                  className="flex-1 py-3 border border-black/25 hover:border-black text-[10px] font-semibold uppercase tracking-[0.22em] cursor-pointer"
                >
                  Configure
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ==========================================
// 4. KINETIC 0–100 KM/H LAUNCH STAGE
// ==========================================
function KineticLaunchStage() {
  const [selectedId, setSelectedId] = useState("bmw-x6-m60i");
  const [speed, setSpeed] = useState(0);
  const [gear, setGear] = useState("P");
  const [gForce, setGForce] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);

  const rafRef = useRef(null);
  const carBoxRef = useRef(null);

  const car = BMW_MODELS.find((m) => m.id === selectedId) || BMW_MODELS[3];

  const reset = () => {
    cancelAnimationFrame(rafRef.current);
    setRunning(false);
    setSpeed(0);
    setGear("P");
    setGForce(0);
    setElapsed(0);
    if (carBoxRef.current) gsap.to(carBoxRef.current, { x: 0, scale: 1, duration: 0.35 });
  };

  useEffect(() => {
    reset();
    return () => cancelAnimationFrame(rafRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId]);

  const fireLaunch = () => {
    if (running) return;
    setRunning(true);
    const durMs = car.zeroNum * 450;
    playLaunchSweep(car.soundType, durMs / 1000);

    if (carBoxRef.current) {
      gsap.fromTo(carBoxRef.current, { scale: 1, x: 0 }, { scale: 1.07, x: -10, duration: durMs / 1000, ease: "power2.in" });
    }

    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / durMs, 1);
      const eased = 1 - Math.pow(1 - p, 1.7);
      const s = Math.round(eased * 100);
      setSpeed(s);
      setElapsed(+(p * car.zeroNum).toFixed(2));
      setGForce(p < 0.92 ? +(0.52 + Math.sin(p * Math.PI) * (car.hpNum / 850)).toFixed(2) : 0.08);
      setGear(car.soundType === "ev" ? "E-BOOST" : s < 38 ? "M1" : s < 74 ? "M2" : "M3");

      if (p < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setRunning(false);
        if (car.soundType !== "ev") playExhaustBurble();
        if (carBoxRef.current) gsap.to(carBoxRef.current, { scale: 1, x: 0, duration: 0.7, ease: "power3.out" });
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  return (
    <section id="sec-launch" className="bg-[#09090B] text-white py-24 px-5 sm:px-8 border-b border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 reveal-up">
          <div>
            <p className="text-[11px] uppercase tracking-[0.34em] text-white/45">TELEMETRY DYNO STAGE</p>
            <h2 className="text-3xl sm:text-5xl font-extralight tracking-tight mt-2">
              Feel 0–100 km/h in real time.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {BMW_MODELS.map((m) => (
              <button
                key={m.id}
                onClick={() => {
                  playUiClick(540);
                  setSelectedId(m.id);
                }}
                className={`px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] border transition-colors cursor-pointer ${
                  selectedId === m.id ? "bg-white text-black border-white" : "border-white/15 text-white/55 hover:text-white"
                }`}
              >
                {m.badge}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 border border-white/15 bg-[#0E0F12] overflow-hidden">
          <div className="lg:col-span-7 relative aspect-[16/10] bg-black overflow-hidden">
            <div ref={carBoxRef} className={`w-full h-full ${running ? "bmw-launch-shake" : ""}`}>
              <SafeCarImg src={car.image} alt={car.shortName} badge={car.badge} className="w-full h-full object-cover" />
            </div>

            <div
              className={`absolute inset-0 pointer-events-none transition-opacity duration-300 ${running ? "opacity-100" : "opacity-0"}`}
              style={{
                background: "repeating-linear-gradient(90deg, transparent 0px, transparent 60px, rgba(255,255,255,0.14) 60px, rgba(255,255,255,0.14) 110px)",
                animation: running ? "bmwSpeedRush 0.2s linear infinite" : "none",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-white/55">VELOCITY</p>
                <p className="text-6xl sm:text-7xl font-extralight tabular-nums leading-none mt-1">
                  {speed} <span className="text-xs tracking-[0.22em] text-white/50 uppercase">km/h</span>
                </p>
              </div>
              <div className="text-right">
                <p className="text-[10px] uppercase tracking-[0.26em] text-white/50">GEAR</p>
                <p className="text-3xl font-semibold text-white">{gear}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/10">
            <div className="space-y-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#38BDF8]">{car.tag}</p>
                <h3 className="text-2xl font-light mt-1">{car.name}</h3>
                <p className="text-xs text-white/55 mt-1">{car.power} · {car.torque} · Official {car.zeroToHundred}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white/[0.03] border border-white/10">
                  <p className="text-[9px] uppercase tracking-[0.25em] text-white/45">SPRINT TIMER</p>
                  <p className="text-3xl font-extralight tabular-nums mt-1">{elapsed.toFixed(2)}<span className="text-xs text-white/45 ml-1">s</span></p>
                </div>
                <div className="p-4 bg-white/[0.03] border border-white/10">
                  <p className="text-[9px] uppercase tracking-[0.25em] text-white/45">LONGITUDINAL G</p>
                  <p className="text-3xl font-extralight tabular-nums mt-1">{gForce.toFixed(2)}<span className="text-xs text-white/45 ml-1">G</span></p>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[10px] uppercase tracking-[0.24em] text-white/45 mb-2">
                  <span>TRACTION &amp; THRUST</span>
                  <span>{speed}%</span>
                </div>
                <div className="h-1.5 w-full bg-white/10 overflow-hidden">
                  <div className="h-full transition-all duration-75" style={{ width: `${speed}%`, background: speed > 78 ? "#DC2626" : "#FFFFFF" }} />
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-8">
              <MagneticBtn
                onClick={fireLaunch}
                disabled={running}
                className="w-full py-4 bg-white text-black hover:bg-neutral-200 disabled:opacity-50 text-xs font-bold uppercase tracking-[0.26em] flex items-center justify-center gap-2 cursor-pointer"
              >
                <Flame className="w-4 h-4" /> {running ? "LAUNCHING..." : "LAUNCH 0–100 KM/H"}
              </MagneticBtn>
              <div className="grid grid-cols-2 gap-2.5">
                <button onClick={() => playIgnitionSound(car.soundType)} className="py-3 border border-white/20 hover:border-white text-[10px] uppercase tracking-[0.2em] flex items-center justify-center gap-1.5 cursor-pointer">
                  <Volume2 className="w-3.5 h-3.5" /> Cold Start
                </button>
                <button onClick={reset} className="py-3 border border-white/20 hover:border-white text-[10px] uppercase tracking-[0.2em] flex items-center justify-center gap-1.5 cursor-pointer">
                  <RotateCcw className="w-3.5 h-3.5" /> Reset
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ==========================================
// 5. REAL-LOOK MICHELIN PILOT SPORT TYRE SPIN STUDIO
// ==========================================
function WheelSpinStudio() {
  const [rimId, setRimId] = useState("y-spoke");
  const [caliperId, setCaliperId] = useState("red");
  const [speed, setSpeed] = useState(0);
  const [wheelRpm, setWheelRpm] = useState(0);
  const [brakeTemp, setBrakeTemp] = useState(85);
  const [accelerating, setAccelerating] = useState(false);
  const [braking, setBraking] = useState(false);

  const rimGroupRef = useRef(null);
  const roadStripRef = useRef(null);
  const speedRef = useRef(0);
  const angleRef = useRef(0);
  const roadOffsetRef = useRef(0);
  const tempRef = useRef(85);
  const accelRef = useRef(false);
  const brakeRef = useRef(false);
  const lastScrollY = useRef(0);
  const synthRef = useRef(null);

  const activeRim = RIM_STYLES.find((r) => r.id === rimId) || RIM_STYLES[0];
  const activeCaliper = CALIPER_COLORS.find((c) => c.id === caliperId) || CALIPER_COLORS[0];

  const startSpinSound = () => {
    if (synthRef.current) return;
    const c = ensureAudioCtx();
    if (!c) return;
    const out = getMasterOut(c);

    const filter = c.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(220, c.currentTime);

    const gain = c.createGain();
    gain.gain.setValueAtTime(0.001, c.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.24, c.currentTime + 0.12);

    filter.connect(gain);
    gain.connect(out);

    const osc1 = c.createOscillator();
    const osc2 = c.createOscillator();
    osc1.type = "sawtooth";
    osc2.type = "triangle";
    osc1.frequency.setValueAtTime(52, c.currentTime);
    osc2.frequency.setValueAtTime(104, c.currentTime);

    osc1.connect(filter);
    osc2.connect(filter);
    osc1.start();
    osc2.start();

    synthRef.current = { c, osc1, osc2, filter, gain };
  };

  const stopSpinSound = () => {
    if (!synthRef.current) return;
    const { c, osc1, osc2, gain } = synthRef.current;
    try {
      gain.gain.setTargetAtTime(0.0001, c.currentTime, 0.08);
      setTimeout(() => {
        try {
          osc1.stop();
          osc2.stop();
          osc1.disconnect();
          osc2.disconnect();
        } catch {
          // ignore
        }
      }, 220);
    } catch {
      // ignore
    }
    synthRef.current = null;
  };

  useEffect(() => {
    let rafId;
    lastScrollY.current = window.scrollY;

    const onScroll = () => {
      const delta = window.scrollY - lastScrollY.current;
      lastScrollY.current = window.scrollY;
      if (speedRef.current < 8) {
        angleRef.current = (angleRef.current + delta * 0.65) % 360;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    const loop = () => {
      if (brakeRef.current) {
        if (speedRef.current > 2) {
          tempRef.current = Math.min(680, tempRef.current + speedRef.current * 0.09);
        }
        speedRef.current = Math.max(0, speedRef.current - 5.4);
      } else if (accelRef.current) {
        speedRef.current = Math.min(250, speedRef.current + 2.8);
        tempRef.current = Math.max(95, tempRef.current - 0.8);
      } else {
        speedRef.current = Math.max(0, speedRef.current * 0.986 - 0.06);
        tempRef.current = Math.max(85, tempRef.current - 1.4);
      }

      const degPerFrame = speedRef.current * 0.26;
      angleRef.current = (angleRef.current + degPerFrame) % 360;
      roadOffsetRef.current = (roadOffsetRef.current - speedRef.current * 0.5) % 120;

      if (rimGroupRef.current) {
        rimGroupRef.current.style.transform = `rotate(${angleRef.current}deg)`;
      }
      if (roadStripRef.current) {
        roadStripRef.current.style.backgroundPosition = `${roadOffsetRef.current}px 0`;
      }

      if (synthRef.current) {
        if (globalMuted) {
          stopSpinSound();
        } else {
          const { c, osc1, osc2, filter, gain } = synthRef.current;
          const ratio = speedRef.current / 250;
          osc1.frequency.setTargetAtTime(48 + ratio * 185, c.currentTime, 0.03);
          osc2.frequency.setTargetAtTime(96 + ratio * 370, c.currentTime, 0.03);
          filter.frequency.setTargetAtTime(220 + ratio * 1700, c.currentTime, 0.03);
          gain.gain.setTargetAtTime(speedRef.current > 3 ? 0.08 + ratio * 0.2 : 0.0001, c.currentTime, 0.05);
          if (speedRef.current < 1 && !accelRef.current) stopSpinSound();
        }
      }

      const curSpeed = Math.round(speedRef.current);
      setSpeed(curSpeed);
      setWheelRpm(Math.round(curSpeed * 8.4));
      setBrakeTemp(Math.round(tempRef.current));

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      stopSpinSound();
    };
  }, []);

  const handleAccelStart = () => {
    brakeRef.current = false;
    setBraking(false);
    accelRef.current = true;
    setAccelerating(true);
    startSpinSound();
  };

  const handleAccelEnd = () => {
    accelRef.current = false;
    setAccelerating(false);
  };

  const handleBrakeStart = () => {
    accelRef.current = false;
    setAccelerating(false);
    brakeRef.current = true;
    setBraking(true);
  };

  const handleBrakeEnd = () => {
    brakeRef.current = false;
    setBraking(false);
  };

  const handleManualSlider = (val) => {
    speedRef.current = val;
    if (val > 5) startSpinSound();
  };

  const resetWheel = () => {
    accelRef.current = false;
    brakeRef.current = false;
    setAccelerating(false);
    setBraking(false);
    speedRef.current = 0;
    tempRef.current = 85;
    stopSpinSound();
  };

  const blurOpacity = Math.min(0.92, Math.max(0, (speed - 50) / 165));
  const rotorHeat = Math.min(1, Math.max(0, (brakeTemp - 160) / 480));
  const showSmoke = accelerating && speed > 40;

  return (
    <section id="sec-wheel" className="bg-[#09090B] text-white py-24 px-5 sm:px-8 border-b border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 reveal-up">
          <div>
            <p className="text-[11px] uppercase tracking-[0.34em] text-[#38BDF8]">
              MICHELIN PILOT SPORT 4S · M FORGED ALLOY
            </p>
            <h2 className="text-3xl sm:text-5xl font-extralight tracking-tight mt-2">
              Real Tyre &amp; Ceramic Brake Dyno.
            </h2>
          </div>

          <button
            onClick={resetWheel}
            className="self-start md:self-auto px-4 py-2 border border-white/20 hover:border-white text-[10px] uppercase tracking-[0.2em] flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Stop Tyre
          </button>
        </div>

        <div className="grid lg:grid-cols-12 border border-white/15 bg-[#0E0F12]">
          {/* REALISTIC 3D RUBBER TYRE STAGE */}
          <div
            onMouseDown={handleAccelStart}
            onMouseUp={handleAccelEnd}
            onMouseLeave={handleAccelEnd}
            onTouchStart={handleAccelStart}
            onTouchEnd={handleAccelEnd}
            className="lg:col-span-7 relative flex flex-col items-center justify-center p-8 sm:p-12 min-h-[450px] bg-[radial-gradient(circle_at_50%_35%,#1B1E26_0%,#090A0D_65%,#050506_100%)] overflow-hidden cursor-pointer select-none"
          >
            {/* Dynamic Heat / Studio Ambient Glow */}
            <div
              className="absolute w-80 h-80 rounded-full blur-3xl pointer-events-none transition-all duration-300"
              style={{
                background: rotorHeat > 0.2 ? "rgba(234,88,12,0.38)" : "rgba(28,105,212,0.16)",
                opacity: 0.45 + rotorHeat * 0.55,
              }}
            />

            {/* Burnout Tyre Smoke Clouds */}
            {showSmoke && (
              <div className="absolute bottom-16 left-1/2 -translate-x-12 pointer-events-none z-10">
                <div className="w-28 h-28 rounded-full bg-neutral-200/20 blur-2xl bmw-tire-smoke" />
                <div className="w-24 h-24 rounded-full bg-white/15 blur-xl bmw-tire-smoke -mt-20" style={{ animationDelay: "0.3s" }} />
                <div className="w-32 h-32 rounded-full bg-neutral-300/15 blur-2xl bmw-tire-smoke -mt-24" style={{ animationDelay: "0.65s" }} />
              </div>
            )}

            {/* PHOTOREALISTIC MULTI-LAYER TYRE & FORGED ALLOY */}
            <div className="relative w-72 h-72 sm:w-[340px] sm:h-[340px] z-20">
              <svg viewBox="0 0 360 360" className="w-full h-full drop-shadow-[0_32px_40px_rgba(0,0,0,0.95)]">
                <defs>
                  {/* Realistic Rubber Sidewall Curvature Shading */}
                  <radialGradient id="realRubberGrad" cx="50%" cy="46%" r="52%">
                    <stop offset="62%" stopColor="#090A0C" />
                    <stop offset="72%" stopColor="#1B1D22" />
                    <stop offset="79%" stopColor="#2A2D34" />
                    <stop offset="85%" stopColor="#1A1C21" />
                    <stop offset="93%" stopColor="#101114" />
                    <stop offset="97%" stopColor="#23262C" />
                    <stop offset="100%" stopColor="#050506" />
                  </radialGradient>

                  {/* Deep Concave Alloy Barrel Depth */}
                  <radialGradient id="barrelDepth" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#050507" />
                    <stop offset="68%" stopColor="#0D0F13" />
                    <stop offset="90%" stopColor="#272A32" />
                    <stop offset="96%" stopColor="#E4E4E7" />
                    <stop offset="100%" stopColor="#52525B" />
                  </radialGradient>

                  {/* Carbon-Ceramic Cross-Drilled Brake Disc */}
                  <radialGradient id="ceramicRotor" cx="50%" cy="50%" r="50%">
                    <stop offset="28%" stopColor="#18181B" />
                    <stop offset="35%" stopColor="#3F3F46" />
                    <stop offset="56%" stopColor="#9CA3AF" />
                    <stop offset="76%" stopColor="#6B7280" />
                    <stop offset="96%" stopColor="#A1A1AA" />
                    <stop offset="100%" stopColor="#27272A" />
                  </radialGradient>

                  {/* Molten Brake Disc Heat Glow */}
                  <radialGradient id="moltenHeat" cx="50%" cy="50%" r="50%">
                    <stop offset="35%" stopColor="rgba(255,190,0,0.08)" />
                    <stop offset="70%" stopColor={`rgba(249,115,22,${rotorHeat * 0.95})`} />
                    <stop offset="95%" stopColor={`rgba(220,38,38,${rotorHeat * 0.9})`} />
                    <stop offset="100%" stopColor="transparent" />
                  </radialGradient>

                  {/* Brushed Diamond-Cut Alloy Metallic Face */}
                  <linearGradient id="alloyMetallic" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="28%" stopColor={activeRim.finishLight} />
                    <stop offset="55%" stopColor={activeRim.finishMid} />
                    <stop offset="82%" stopColor={activeRim.finishDark} />
                    <stop offset="100%" stopColor={activeRim.finishLight} />
                  </linearGradient>

                  {/* 3D Shaded M Caliper */}
                  <linearGradient id="caliper3d" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor={activeCaliper.light} />
                    <stop offset="50%" stopColor={activeCaliper.hex} />
                    <stop offset="100%" stopColor="#2A0A0A" />
                  </linearGradient>

                  {/* Fixed Overhead Studio Light Sheen (Non-Rotating!) */}
                  <linearGradient id="fixedStudioSheen" x1="20%" y1="0%" x2="80%" y2="100%">
                    <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
                    <stop offset="28%" stopColor="rgba(255,255,255,0.03)" />
                    <stop offset="70%" stopColor="rgba(0,0,0,0.12)" />
                    <stop offset="100%" stopColor="rgba(0,0,0,0.45)" />
                  </linearGradient>

                  {/* Sidewall Curved Text Paths */}
                  <path id="tyreTopArc" d="M 38,180 A 142,142 0 1,1 322,180" />
                  <path id="tyreBottomArc" d="M 322,180 A 142,142 0 1,1 38,180" />
                </defs>

                {/* STATIONARY INNER BRAKE ASSEMBLY (Behind Spokes) */}
                <circle cx="180" cy="180" r="120" fill="url(#barrelDepth)" />
                <circle cx="180" cy="180" r="95" fill="url(#ceramicRotor)" stroke="#52525B" strokeWidth="1.5" />
                <circle cx="180" cy="180" r="95" fill="url(#moltenHeat)" />

                {/* Fine Concentric Lathe Grooves on Brake Rotor */}
                <circle cx="180" cy="180" r="82" fill="none" stroke="rgba(0,0,0,0.22)" strokeWidth="0.8" />
                <circle cx="180" cy="180" r="70" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="0.8" />
                <circle cx="180" cy="180" r="58" fill="none" stroke="rgba(0,0,0,0.25)" strokeWidth="0.8" />

                {/* Cross-Drilled Cooling Perforations */}
                {Array.from({ length: 20 }).map((_, i) => {
                  const a = (i * 18 * Math.PI) / 180;
                  return (
                    <g key={`perf-${i}`}>
                      <circle cx={180 + Math.cos(a) * 62} cy={180 + Math.sin(a) * 62} r="1.7" fill="#09090B" />
                      <circle cx={180 + Math.cos(a + 0.09) * 73} cy={180 + Math.sin(a + 0.09) * 73} r="1.7" fill="#09090B" />
                      <circle cx={180 + Math.cos(a + 0.18) * 84} cy={180 + Math.sin(a + 0.18) * 84} r="1.7" fill="#09090B" />
                    </g>
                  );
                })}

                {/* 3D 6-Piston Stationary M Brake Caliper */}
                <g>
                  <path
                    d="M250 120 C278 142 280 218 250 240 L226 222 C246 204 246 156 226 138 Z"
                    fill="url(#caliper3d)"
                    stroke="#09090B"
                    strokeWidth="2.5"
                  />
                  <circle cx="244" cy="144" r="3" fill="#D4D4D8" stroke="#18181B" strokeWidth="1" />
                  <circle cx="244" cy="216" r="3" fill="#D4D4D8" stroke="#18181B" strokeWidth="1" />
                  <text x="255" y="184" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="900" letterSpacing="1" transform="rotate(90 255 180)">
                    ///M
                  </text>
                </g>

                {/* =========================================== */}
                {/* ROTATING REAL RUBBER TYRE + FORGED SPOKES   */}
                {/* =========================================== */}
                <g ref={rimGroupRef} style={{ transformOrigin: "180px 180px", willChange: "transform" }}>
                  {/* 60 Outer Rubber Shoulder Tread Lugs */}
                  {Array.from({ length: 60 }).map((_, i) => (
                    <rect
                      key={`lug-${i}`}
                      x="176"
                      y="3"
                      width="8"
                      height="11"
                      rx="2"
                      fill={i % 2 === 0 ? "#181A1F" : "#0F1013"}
                      stroke="#070709"
                      strokeWidth="0.6"
                      transform={`rotate(${i * 6} 180 180)`}
                    />
                  ))}

                  {/* Main Sculpted Rubber Sidewall Ring (Masked with inner cutout so rotor shows) */}
                  <path
                    fillRule="evenodd"
                    d="M 180,10 A 170,170 0 1,0 180,350 A 170,170 0 1,0 180,10 Z M 180,62 A 118,118 0 1,0 180,298 A 118,118 0 1,0 180,62 Z"
                    fill="url(#realRubberGrad)"
                  />

                  {/* Subtle Sidewall Moulding Grooves */}
                  <circle cx="180" cy="180" r="158" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                  <circle cx="180" cy="180" r="130" fill="none" stroke="rgba(0,0,0,0.55)" strokeWidth="1.5" />
                  <circle cx="180" cy="180" r="124" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="0.8" />

                  {/* Real Embossed Michelin Pilot Sport 4S Sidewall Markings */}
                  <text fill="rgba(228,228,231,0.48)" fontSize="9.5" fontWeight="700" letterSpacing="4.5">
                    <textPath href="#tyreTopArc" startOffset="50%" textAnchor="middle">
                      MICHELIN  ·  PILOT SPORT 4S
                    </textPath>
                  </text>
                  <text fill="rgba(228,228,231,0.38)" fontSize="8.5" fontWeight="600" letterSpacing="3.5">
                    <textPath href="#tyreBottomArc" startOffset="50%" textAnchor="middle">
                      285/30 ZR22 (101Y)  ·  BMW ★
                    </textPath>
                  </text>

                  {/* Outer Forged Machined Alloy Rim Lip */}
                  <circle cx="180" cy="180" r="118" fill="none" stroke="url(#alloyMetallic)" strokeWidth="7" />
                  <circle cx="180" cy="180" r="113" fill="none" stroke="#18181B" strokeWidth="1.5" />

                  {/* Alloy Spoke Architectures */}
                  {rimId === "y-spoke" &&
                    Array.from({ length: 5 }).map((_, i) => (
                      <g key={`ys-${i}`} transform={`rotate(${i * 72} 180 180)`}>
                        {/* Dark Forged Shadow Backing */}
                        <path
                          d="M170 144 L163 100 L138 66 L151 63 L175 97 L185 97 L209 63 L222 66 L197 100 L190 144 Z"
                          fill="#18181B"
                        />
                        {/* Machined Diamond-Cut Top Face */}
                        <path
                          d="M173 144 L167 101 L142 66 L149 64 L174 99 L186 99 L211 64 L218 66 L193 101 L187 144 Z"
                          fill="url(#alloyMetallic)"
                          stroke="rgba(255,255,255,0.45)"
                          strokeWidth="0.6"
                        />
                      </g>
                    ))}

                  {rimId === "star" &&
                    Array.from({ length: 5 }).map((_, i) => (
                      <g key={`st-${i}`} transform={`rotate(${i * 72} 180 180)`}>
                        <polygon points="168,146 158,66 180,62 202,66 192,146" fill="url(#alloyMetallic)" stroke="#18181B" strokeWidth="1.5" />
                        <polygon points="175,136 172,72 188,72 185,136" fill="#09090B" />
                      </g>
                    ))}

                  {rimId === "aero" &&
                    Array.from({ length: 8 }).map((_, i) => (
                      <g key={`ae-${i}`} transform={`rotate(${i * 45} 180 180)`}>
                        <path d="M173 146 C162 106 168 80 194 64 L208 69 C189 88 184 114 189 146 Z" fill="url(#alloyMetallic)" stroke="#0F172A" strokeWidth="1.2" />
                      </g>
                    ))}

                  {/* Concave Center Hub & 5 Metallic Lug Bolts */}
                  <circle cx="180" cy="180" r="38" fill="#14161B" stroke="url(#alloyMetallic)" strokeWidth="2.5" />
                  <circle cx="180" cy="180" r="30" fill="#0B0C0F" />
                  {Array.from({ length: 5 }).map((_, i) => {
                    const a = (i * 72 * Math.PI) / 180;
                    return (
                      <g key={`bolt-${i}`}>
                        <circle cx={180 + Math.cos(a) * 24} cy={180 + Math.sin(a) * 24} r="4.2" fill="#27272A" stroke="#000" strokeWidth="1" />
                        <circle cx={180 + Math.cos(a) * 24} cy={180 + Math.sin(a) * 24} r="2.2" fill="#D4D4D8" />
                      </g>
                    );
                  })}

                  {/* Authentic BMW Center Cap Roundel */}
                  <circle cx="180" cy="180" r="16" fill="#09090B" stroke="#E4E4E7" strokeWidth="1.5" />
                  <circle cx="180" cy="180" r="10.5" fill="#FFFFFF" />
                  <path d="M180 180 L180 169.5 A10.5 10.5 0 0 0 169.5 180 Z" fill="#1C69D4" />
                  <path d="M180 180 L190.5 180 A10.5 10.5 0 0 1 180 190.5 Z" fill="#1C69D4" />
                </g>

                {/* HIGH-SPEED RADIAL MOTION BLUR */}
                <circle
                  cx="180"
                  cy="180"
                  r="88"
                  fill="none"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="62"
                  strokeDasharray="28 16 10 20"
                  style={{ opacity: blurOpacity, filter: "blur(6px)", transition: "opacity 0.12s" }}
                />

                {/* FIXED OVERHEAD STUDIO LIGHTING SHEEN (Makes spinning metal look 100% real!) */}
                <circle cx="180" cy="180" r="170" fill="url(#fixedStudioSheen)" pointerEvents="none" />
              </svg>

              {/* Realistic Tyre Contact Shadow on Asphalt */}
              <div
                className="mx-auto -mt-3 h-5 rounded-full bg-black/90 blur-md transition-all duration-200"
                style={{ width: braking ? "62%" : "74%" }}
              />
            </div>

            {/* Moving Asphalt Road Strip */}
            <div className="w-full max-w-md mt-4">
              <div
                ref={roadStripRef}
                className="h-2.5 w-full rounded-full opacity-75"
                style={{
                  backgroundImage: "repeating-linear-gradient(90deg, rgba(255,255,255,0.38) 0px, rgba(255,255,255,0.38) 36px, transparent 36px, transparent 120px)",
                  backgroundColor: "rgba(255,255,255,0.08)",
                }}
              />
              <p className="text-center text-[10px] uppercase tracking-[0.26em] text-white/45 mt-3">
                {speed > 0 ? `ROLLING AT ${speed} KM/H · ${wheelRpm.toLocaleString("en-IN")} WHEEL RPM` : "HOLD TYRE OR BUTTON TO SPIN · SCROLL TO ROLL"}
              </p>
            </div>
          </div>

          {/* TYRE & BRAKE CONTROLS */}
          <div className="lg:col-span-5 p-7 sm:p-10 border-t lg:border-t-0 lg:border-l border-white/10 flex flex-col justify-between space-y-6">
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3.5 bg-white/[0.03] border border-white/10">
                <p className="text-[9px] uppercase tracking-[0.22em] text-white/45">SPEED</p>
                <p className="text-2xl font-light tabular-nums mt-1">{speed}<span className="text-[10px] text-white/45 ml-1">km/h</span></p>
              </div>
              <div className="p-3.5 bg-white/[0.03] border border-white/10">
                <p className="text-[9px] uppercase tracking-[0.22em] text-white/45">WHEEL RPM</p>
                <p className="text-2xl font-light tabular-nums mt-1">{wheelRpm}</p>
              </div>
              <div className="p-3.5 bg-white/[0.03] border border-white/10">
                <p className="text-[9px] uppercase tracking-[0.22em] text-white/45">ROTOR TEMP</p>
                <p className={`text-2xl font-light tabular-nums mt-1 ${brakeTemp > 260 ? "text-orange-400" : "text-white"}`}>{brakeTemp}°C</p>
              </div>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-white/45 mb-2.5">01 · FORGED ALLOY DESIGN</p>
              <div className="space-y-2">
                {RIM_STYLES.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => {
                      playUiClick(580);
                      setRimId(r.id);
                    }}
                    className={`w-full px-4 py-2.5 text-left text-xs border flex items-center justify-between transition-colors cursor-pointer ${
                      rimId === r.id ? "bg-white text-black border-white font-semibold" : "border-white/15 text-white/75 hover:border-white/45"
                    }`}
                  >
                    <span>{r.name}</span>
                    <span className="text-[10px] uppercase tracking-wider opacity-65">{r.spokes}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-white/45 mb-2.5">02 · 6-PISTON M CALIPER</p>
              <div className="flex flex-wrap gap-2">
                {CALIPER_COLORS.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => {
                      playUiClick(620);
                      setCaliperId(c.id);
                    }}
                    className={`px-3 py-2 text-[11px] border flex items-center gap-2 cursor-pointer ${
                      caliperId === c.id ? "border-white bg-white/10 font-semibold" : "border-white/15 text-white/65"
                    }`}
                  >
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: c.light }} />
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[10px] uppercase tracking-[0.22em] text-white/50 mb-1.5">
                <span>CRUISE SPEED SLIDER</span>
                <span>{speed} / 250 km/h</span>
              </div>
              <input type="range" min={0} max={250} value={speed} onChange={(e) => handleManualSlider(Number(e.target.value))} className="w-full accent-white cursor-pointer" />
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                onMouseDown={handleAccelStart}
                onMouseUp={handleAccelEnd}
                onMouseLeave={handleAccelEnd}
                onTouchStart={(e) => {
                  e.preventDefault();
                  handleAccelStart();
                }}
                onTouchEnd={handleAccelEnd}
                className={`py-4 text-[11px] font-bold uppercase tracking-[0.22em] select-none flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  accelerating ? "bg-[#1C69D4] text-white" : "bg-white text-black hover:bg-neutral-200"
                }`}
              >
                <Flame className="w-4 h-4" /> {accelerating ? "SPINNING..." : "HOLD TO SPIN"}
              </button>

              <button
                onMouseDown={handleBrakeStart}
                onMouseUp={handleBrakeEnd}
                onMouseLeave={handleBrakeEnd}
                onTouchStart={(e) => {
                  e.preventDefault();
                  handleBrakeStart();
                }}
                onTouchEnd={handleBrakeEnd}
                className={`py-4 text-[11px] font-bold uppercase tracking-[0.22em] select-none border transition-colors cursor-pointer ${
                  braking ? "bg-red-600 text-white border-red-600" : "border-red-500/60 text-red-400 hover:bg-red-600 hover:text-white"
                }`}
              >
                {braking ? "BRAKING..." : "HARD BRAKE"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ==========================================
// 6. INTERACTIVE DIRECT CAR HOTSPOTS STUDIO
// ==========================================
function InteractiveHotspotStudio({ onOpenRpm, onConfigure, onBookTestDrive }) {
  const [lightsOn, setLightsOn] = useState(true);
  const [alloyIdx, setAlloyIdx] = useState(0);
  const [activeSpot, setActiveSpot] = useState("grille");

  const spots = {
    grille: {
      id: "grille",
      num: "01",
      title: "Iconic Glow Crystal Grille",
      desc: "Contour-illuminated kidney grille paired with Swarovski crystal daytime running lamps.",
      pos: "top-[56%] left-[72%]",
      actionLabel: lightsOn ? "Dim Studio Lighting" : "Activate Iconic Glow",
      onAction: () => setLightsOn((v) => !v),
    },
    wheel: {
      id: "wheel",
      num: "02",
      title: ALLOY_OPTIONS[alloyIdx].name,
      desc: "Lightweight forged aerodynamic wheels engineered for razor-sharp turn-in and high-speed stability.",
      pos: "top-[68%] left-[52%]",
      actionLabel: "Swap Alloy Spec Live",
      onAction: () => setAlloyIdx((i) => (i + 1) % ALLOY_OPTIONS.length),
    },
    exhaust: {
      id: "exhaust",
      num: "03",
      title: "M TwinPower Acoustics",
      desc: "Synthesized real-time engine acoustics with overrun exhaust burbles — test live with Spacebar.",
      pos: "top-[60%] left-[20%]",
      actionLabel: "Open Live RPM Dyno",
      onAction: () => onOpenRpm(BMW_MODELS[3]),
    },
    cockpit: {
      id: "cockpit",
      num: "04",
      title: "Executive Lounge Cockpit",
      desc: "Curved Glass OS 9 instrument display, cashmere wool seating, and 31.3-inch 8K rear Theatre Screen.",
      pos: "top-[42%] left-[44%]",
      actionLabel: "Configure Interior & Paint",
      onAction: () => onConfigure(BMW_MODELS[0]),
    },
  };

  const cur = spots[activeSpot];

  return (
    <section id="sec-anatomy" className="bg-[#09090B] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 reveal-up">
          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-white/45">INTERACTIVE ANATOMY</p>
            <h2 className="text-3xl sm:text-5xl font-extralight tracking-tight mt-2">
              Tap the car directly.
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-white/55 max-w-md">
            Tap any numbered hotspot on the vehicle to toggle studio headlights, swap forged wheels, or rev the exhaust dyno.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-8 relative aspect-[16/10] bg-black overflow-hidden border border-white/10 curtain-reveal">
            <SafeCarImg
              src="/cars/bmw-7.jpg"
              alt="BMW Interactive Anatomy"
              badge="THE 7"
              className={`w-full h-full object-cover transition-all duration-700 ${
                lightsOn ? "brightness-110 contrast-105" : "brightness-[0.35] saturate-50"
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20 pointer-events-none" />

            {Object.values(spots).map((s) => {
              const selected = activeSpot === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => {
                    playUiClick(640);
                    setActiveSpot(s.id);
                    if (s.id === "grille") setLightsOn((v) => !v);
                    if (s.id === "wheel") setAlloyIdx((i) => (i + 1) % ALLOY_OPTIONS.length);
                    if (s.id === "exhaust") onOpenRpm(BMW_MODELS[3]);
                  }}
                  className={`absolute ${s.pos} -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20`}
                  aria-label={s.title}
                >
                  <span className="absolute inset-0 rounded-full border border-white/60 animate-ping opacity-40" />
                  <span
                    className={`relative w-10 h-10 rounded-full flex items-center justify-center text-[10px] font-bold tracking-wider transition-all duration-300 border ${
                      selected
                        ? "bg-white text-black border-white scale-110"
                        : "bg-black/80 text-white border-white/60 hover:bg-white hover:text-black"
                    }`}
                  >
                    {s.num}
                  </span>
                </button>
              );
            })}

            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-white/75 pointer-events-none">
              <span>STUDIO: {lightsOn ? "ICONIC GLOW ACTIVE" : "STEALTH DIM"}</span>
              <span className="hidden sm:inline">WHEEL: {ALLOY_OPTIONS[alloyIdx].name}</span>
            </div>
          </div>

          <div className="lg:col-span-4 border border-white/10 bg-[#101114] p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-8">
                {Object.values(spots).map((s) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      playUiClick(580);
                      setActiveSpot(s.id);
                    }}
                    className={`px-3 py-1.5 text-[10px] tracking-[0.2em] uppercase border transition-colors cursor-pointer ${
                      activeSpot === s.id
                        ? "bg-white text-black border-white font-semibold"
                        : "border-white/15 text-white/50 hover:text-white"
                    }`}
                  >
                    {s.num}
                  </button>
                ))}
              </div>

              <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">SPECIFICATION {cur.num}</p>
              <h3 className="text-2xl font-light mt-2 tracking-tight">{cur.title}</h3>
              <p className="text-sm text-white/60 mt-4 leading-relaxed">{cur.desc}</p>

              {activeSpot === "wheel" && (
                <p className="text-xs text-white/80 mt-4 pt-4 border-t border-white/10">
                  Option Price: {ALLOY_OPTIONS[alloyIdx].price ? `+₹${ALLOY_OPTIONS[alloyIdx].price.toLocaleString("en-IN")}` : "Standard Included"}
                </p>
              )}
            </div>

            <div className="space-y-3 pt-8 border-t border-white/10 mt-8">
              <MagneticBtn
                onClick={cur.onAction}
                className="w-full py-3.5 bg-white text-black hover:bg-neutral-200 text-xs font-semibold uppercase tracking-[0.22em] transition-colors cursor-pointer"
              >
                {cur.actionLabel}
              </MagneticBtn>
              <button
                onClick={() => onBookTestDrive("BMW 7 Series")}
                className="w-full py-3 border border-white/20 hover:border-white text-xs uppercase tracking-[0.2em] text-white/80 hover:text-white transition-colors cursor-pointer"
              >
                Reserve Private Viewing
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ==========================================
// 7. DAY VS. NIGHT DRAGGABLE CURTAIN
// ==========================================
function DayNightCurtain({ onOpenRpm }) {
  const containerRef = useRef(null);
  const [split, setSplit] = useState(50);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.min(92, Math.max(8, pct)));
  };

  return (
    <section id="sec-curtain" className="bg-[#F4F4F1] text-[#09090B] py-24 px-5 sm:px-8 border-b border-black/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 reveal-up">
          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-neutral-500">DUAL PERSONALITY</p>
            <h2 className="text-3xl sm:text-5xl font-extralight tracking-tight mt-2">
              Executive by day. M-Sport by night.
            </h2>
          </div>
          <p className="text-xs uppercase tracking-[0.22em] text-neutral-500 flex items-center gap-2">
            <MoveHorizontal className="w-4 h-4" /> Drag slider across vehicle
          </p>
        </div>

        <div
          ref={containerRef}
          onPointerDown={(e) => {
            draggingRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            updateFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (draggingRef.current) updateFromClientX(e.clientX);
          }}
          onPointerUp={() => {
            draggingRef.current = false;
          }}
          className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-black select-none cursor-ew-resize border border-black/10 curtain-reveal"
        >
          <div className="absolute inset-0">
            <SafeCarImg src="/cars/bmw-x6.jpg" alt="Midnight M Sport" badge="M SPORT" className="w-full h-full object-cover brightness-75 contrast-125" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />
            <div className="absolute bottom-6 right-6 text-right text-white">
              <p className="text-[10px] uppercase tracking-[0.3em] text-red-400">MIDNIGHT M-SPORT</p>
              <p className="text-lg sm:text-2xl font-light mt-0.5">530 hp · V8 TwinPower</p>
            </div>
          </div>

          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
            <SafeCarImg src="/cars/bmw-i5.jpg" alt="Daylight Executive" badge="EXECUTIVE" className="w-full h-full object-cover brightness-105 saturate-90" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 text-white">
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/80">DAYLIGHT EXECUTIVE</p>
              <p className="text-lg sm:text-2xl font-light mt-0.5">100% Electric · Zero Emissions</p>
            </div>
          </div>

          <div className="absolute top-0 bottom-0 w-[1px] bg-white z-20 pointer-events-none" style={{ left: `${split}%` }}>
            <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white text-black shadow-2xl flex items-center justify-center">
              <MoveHorizontal className="w-4 h-4" />
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-neutral-600">
          <span>Compare live acoustics between silent BMW i5 Electric and 4.4L V8 X6 M60i.</span>
          <div className="flex gap-3">
            <button onClick={() => onOpenRpm(BMW_MODELS[1])} className="px-4 py-2 border border-black/20 hover:bg-black hover:text-white uppercase tracking-[0.18em] text-[10px] font-semibold transition-colors cursor-pointer">
              Hear i5 Electric
            </button>
            <button onClick={() => onOpenRpm(BMW_MODELS[3])} className="px-4 py-2 bg-[#09090B] text-white hover:bg-neutral-800 uppercase tracking-[0.18em] text-[10px] font-semibold transition-colors cursor-pointer">
              Rev X6 M60i V8
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ==========================================
// 8. CLEAN HEAD-TO-HEAD COMPARE ARENA
// ==========================================
function QuickCompareArena({ onOpenRpm, onConfigure }) {
  const [leftId, setLeftId] = useState("bmw-7");
  const [rightId, setRightId] = useState("bmw-x6-m60i");

  const leftCar = BMW_MODELS.find((m) => m.id === leftId) || BMW_MODELS[0];
  const rightCar = BMW_MODELS.find((m) => m.id === rightId) || BMW_MODELS[3];

  const rows = [
    { label: "Horsepower", lVal: leftCar.power, rVal: rightCar.power, lPct: (leftCar.hpNum / 560) * 100, rPct: (rightCar.hpNum / 560) * 100 },
    { label: "Torque", lVal: leftCar.torque, rVal: rightCar.torque, lPct: (leftCar.torqueNum / 800) * 100, rPct: (rightCar.torqueNum / 800) * 100 },
    { label: "0–100 km/h (Faster)", lVal: leftCar.zeroToHundred, rVal: rightCar.zeroToHundred, lPct: Math.max(20, (1 - leftCar.zeroNum / 10) * 100), rPct: Math.max(20, (1 - rightCar.zeroNum / 10) * 100) },
    { label: "Top Speed", lVal: `${leftCar.topSpeed} km/h`, rVal: `${rightCar.topSpeed} km/h`, lPct: (leftCar.topSpeed / 260) * 100, rPct: (rightCar.topSpeed / 260) * 100 },
  ];

  return (
    <section id="sec-compare" className="bg-white text-[#09090B] py-24 px-5 sm:px-8 border-b border-black/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 reveal-up">
          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-[#1C69D4] flex items-center gap-2">
              <ArrowLeftRight className="w-3.5 h-3.5" /> HEAD-TO-HEAD
            </p>
            <h2 className="text-3xl sm:text-5xl font-extralight tracking-tight mt-2">
              Compare side by side.
            </h2>
          </div>
          <p className="text-xs text-neutral-500 uppercase tracking-[0.2em]">Pick any two icons to inspect specs</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {[
            { car: leftCar, id: leftId, setId: setLeftId, side: "VEHICLE A" },
            { car: rightCar, id: rightId, setId: setRightId, side: "VEHICLE B" },
          ].map(({ car, id, setId, side }) => (
            <div key={side} className="bg-[#F4F4F1] border border-black/10 p-6 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-neutral-500">{side}</span>
                <select
                  value={id}
                  onChange={(e) => {
                    playUiClick(520);
                    setId(e.target.value);
                  }}
                  className="bg-white border border-black/20 px-3 py-2 text-xs font-semibold cursor-pointer"
                >
                  {BMW_MODELS.map((m) => (
                    <option key={m.id} value={m.id}>{m.shortName}</option>
                  ))}
                </select>
              </div>
              <div className="aspect-[16/9] bg-black overflow-hidden">
                <SafeCarImg src={car.image} alt={car.name} badge={car.badge} className="w-full h-full object-cover" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-light">{car.name}</h3>
                  <p className="text-xs font-semibold text-[#1C69D4] mt-0.5">{car.priceDisplay}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => onOpenRpm(car)} className="px-3.5 py-2 bg-[#09090B] text-white text-[10px] uppercase tracking-[0.2em] cursor-pointer">
                    Rev
                  </button>
                  <button onClick={() => onConfigure(car)} className="px-3.5 py-2 border border-black/20 hover:border-black text-[10px] uppercase tracking-[0.2em] cursor-pointer">
                    Build
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#F4F4F1] border border-black/10 p-6 sm:p-8 space-y-6">
          {rows.map((r) => (
            <div key={r.label} className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span>{r.lVal}</span>
                <span className="text-[10px] uppercase tracking-[0.25em] text-neutral-500">{r.label}</span>
                <span>{r.rVal}</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="h-2 bg-black/10 flex justify-end overflow-hidden">
                  <div className="h-full bg-[#09090B] transition-all duration-500" style={{ width: `${Math.min(100, r.lPct)}%` }} />
                </div>
                <div className="h-2 bg-black/10 overflow-hidden">
                  <div className="h-full bg-[#1C69D4] transition-all duration-500" style={{ width: `${Math.min(100, r.rPct)}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==========================================
// 9. FULL INTERACTIVE ANALOG RPM DYNO MODAL (FIXED CLICK)
// ==========================================
function RevDynoModal({ car, onSelectCar, onClose }) {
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
    gain.gain.exponentialRampToValueAtTime(car.soundType === "ev" ? 0.3 : 0.62, c.currentTime + 0.08);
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
    const wasHighRpm = rpmRef.current > maxRpm * 0.55;
    stopLiveSynth();
    if (wasHighRpm && car.soundType !== "ev") playExhaustBurble();
  };

  useEffect(() => {
    rpmRef.current = idleRpm;
    setRpm(idleRpm);
    racingRef.current = false;
    setRacing(false);
    stopLiveSynth();
    playIgnitionSound(car.soundType);

    let rafId;
    const loop = () => {
      if (racingRef.current) {
        const step = (maxRpm - idleRpm) * 0.035;
        rpmRef.current = Math.min(maxRpm, rpmRef.current + step);
        if (rpmRef.current >= maxRpm - 60) rpmRef.current = maxRpm - Math.random() * 260;
      } else {
        const drop = (maxRpm - idleRpm) * 0.044;
        rpmRef.current = Math.max(idleRpm, rpmRef.current - drop);
      }

      const cur = Math.round(rpmRef.current);
      setRpm(cur);

      if (synthRef.current) {
        const { c, oscs, filter } = synthRef.current;
        const ratio = (cur - idleRpm) / Math.max(1, maxRpm - idleRpm);
        const mult = car.soundType === "ev" ? 1 + ratio * 3.2 : 1 + ratio * 3.6;
        oscs.forEach(({ osc, base }) => osc.frequency.setTargetAtTime(base * mult, c.currentTime, 0.02));
        filter.frequency.setTargetAtTime(
          car.soundType === "ev" ? 450 + ratio * 2800 : 280 + ratio * 2200,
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
      } else if (e.key === "Escape") onClose();
    };
    const onKeyUp = (e) => {
      if (e.code === "Space" || e.key === "w" || e.key === "W" || e.key === "ArrowUp") releaseThrottle();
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
  const isRedline = rpmRatio > 0.8;
  const needleAngle = -135 + rpmRatio * 270;
  const gear =
    car.soundType === "ev"
      ? racing
        ? "E-BOOST"
        : "D"
      : rpm < idleRpm + 350
      ? "N"
      : rpmRatio < 0.45
      ? "M1"
      : rpmRatio < 0.78
      ? "M2"
      : "M3";

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-xl flex items-center justify-center p-4 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl bg-[#0A0B0E] border border-white/15 text-white shadow-2xl overflow-hidden my-auto"
      >
        {/* Top Bar */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#38BDF8]">LIVE M ACOUSTIC DYNO STUDIO</p>
            <h3 className="text-xl font-light mt-0.5">{car.name || car.shortName || car.title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2.5 border border-white/20 hover:bg-white hover:text-black transition-colors cursor-pointer"
            aria-label="Close Dyno"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Engine Switcher */}
        <div className="px-6 py-3 border-b border-white/10 bg-white/[0.02] flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-[10px] uppercase tracking-[0.22em] text-white/40 mr-2 shrink-0">SWITCH ENGINE:</span>
          {BMW_MODELS.map((m) => {
            const active = (car.id || car.name) === m.id || car.shortName === m.shortName;
            return (
              <button
                key={m.id}
                onClick={() => onSelectCar(m)}
                className={`px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] border whitespace-nowrap cursor-pointer ${
                  active ? "bg-white text-black border-white" : "border-white/15 text-white/60 hover:text-white"
                }`}
              >
                {m.badge} ({m.soundType.toUpperCase()})
              </button>
            );
          })}
        </div>

        <div className="grid md:grid-cols-12 gap-6 p-6 sm:p-8 items-center">
          {/* LEFT: ANALOG BMW M TACHOMETER */}
          <div className="md:col-span-6 flex flex-col items-center">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72">
              <svg viewBox="0 0 300 300" className="w-full h-full">
                <defs>
                  <radialGradient id="dialBg" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#171920" />
                    <stop offset="85%" stopColor="#090A0D" />
                    <stop offset="100%" stopColor="#050507" />
                  </radialGradient>
                </defs>

                <circle cx="150" cy="150" r="142" fill="url(#dialBg)" stroke="rgba(255,255,255,0.16)" strokeWidth="2" />
                <circle cx="150" cy="150" r="132" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

                {/* Tick Marks 0 to 8 */}
                {Array.from({ length: 41 }).map((_, idx) => {
                  const major = idx % 5 === 0;
                  const ang = -135 + (idx / 40) * 270;
                  const red = idx >= 33;
                  return (
                    <line
                      key={idx}
                      x1="150"
                      y1={major ? "24" : "28"}
                      x2="150"
                      y2={major ? "42" : "36"}
                      stroke={red ? "#EF4444" : major ? "#FFFFFF" : "rgba(255,255,255,0.35)"}
                      strokeWidth={major ? "2.5" : "1.2"}
                      transform={`rotate(${ang} 150 150)`}
                    />
                  );
                })}

                {/* Numbers */}
                {Array.from({ length: 9 }).map((_, n) => {
                  const ang = ((-135 + (n / 8) * 270) - 90) * (Math.PI / 180);
                  const x = 150 + Math.cos(ang) * 95;
                  const y = 150 + Math.sin(ang) * 95;
                  const label = car.soundType === "ev" ? n * 2 : n;
                  return (
                    <text
                      key={n}
                      x={x}
                      y={y + 4}
                      textAnchor="middle"
                      fill={n >= 7 ? "#EF4444" : "rgba(255,255,255,0.8)"}
                      fontSize="12"
                      fontWeight="600"
                    >
                      {label}
                    </text>
                  );
                })}

                {/* Sweeping Glowing Red Needle */}
                <g transform={`rotate(${needleAngle} 150 150)`}>
                  <polygon points="147,156 150,36 153,156" fill={isRedline ? "#FF2E2E" : "#EF4444"} />
                  <circle cx="150" cy="150" r="14" fill="#18181B" stroke="#E4E4E7" strokeWidth="2" />
                  <circle cx="150" cy="150" r="5" fill="#EF4444" />
                </g>

                {/* Digital Readout Bottom Center */}
                <text x="150" y="218" textAnchor="middle" fill={isRedline ? "#EF4444" : "#FFFFFF"} fontSize="26" fontWeight="300">
                  {rpm.toLocaleString("en-IN")}
                </text>
                <text x="150" y="236" textAnchor="middle" fill="rgba(255,255,255,0.45)" fontSize="9" letterSpacing="3">
                  RPM · GEAR {gear}
                </text>
              </svg>
            </div>

            {/* M Shift Lights */}
            <div className="flex items-center gap-1.5 mt-2">
              {Array.from({ length: 12 }).map((_, i) => {
                const lit = rpmRatio >= (i + 1) / 12;
                const col = i < 6 ? "#38BDF8" : i < 9 ? "#F59E0B" : "#EF4444";
                return (
                  <span
                    key={i}
                    className="w-3 h-2 rounded-sm transition-colors duration-75"
                    style={{ backgroundColor: lit ? col : "rgba(255,255,255,0.12)" }}
                  />
                );
              })}
            </div>
          </div>

          {/* RIGHT: CAR VISUAL & THROTTLE PEDALS */}
          <div className="md:col-span-6 space-y-5">
            <div className={`aspect-[16/9] bg-black overflow-hidden border border-white/10 ${racing && isRedline ? "bmw-launch-shake" : ""}`}>
              <SafeCarImg src={car.image} alt={car.name || car.shortName} className="w-full h-full object-cover" />
            </div>

            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="p-3 bg-white/[0.04] border border-white/10">
                <p className="text-[9px] uppercase tracking-[0.2em] text-white/45">OUTPUT</p>
                <p className="text-sm font-semibold mt-0.5">{car.power || "530 hp"}</p>
              </div>
              <div className="p-3 bg-white/[0.04] border border-white/10">
                <p className="text-[9px] uppercase tracking-[0.2em] text-white/45">TORQUE</p>
                <p className="text-sm font-semibold mt-0.5">{car.torque || "750 Nm"}</p>
              </div>
              <div className="p-3 bg-white/[0.04] border border-white/10">
                <p className="text-[9px] uppercase tracking-[0.2em] text-white/45">REDLINE</p>
                <p className="text-sm font-semibold mt-0.5 text-red-400">{maxRpm.toLocaleString("en-IN")}</p>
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
              className={`w-full py-4 text-xs font-bold uppercase tracking-[0.26em] select-none transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                racing ? "bg-red-600 text-white" : "bg-white text-black hover:bg-neutral-200"
              }`}
            >
              <Flame className="w-4 h-4" />
              {racing ? "FULL THROTTLE REVVING..." : "HOLD TO REV (OR SPACEBAR)"}
            </button>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() => playIgnitionSound(car.soundType)}
                className="py-3 border border-white/20 hover:border-white text-[10px] font-semibold uppercase tracking-[0.2em] flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" /> Cold Start
              </button>
              <button
                onClick={() => playExhaustBurble()}
                className="py-3 border border-white/20 hover:border-white text-[10px] font-semibold uppercase tracking-[0.2em] flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Flame className="w-3.5 h-3.5 text-orange-400" /> Exhaust Pops
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 10. ALL MODELS, ELECTRIC & AUTH PAGES
// ==========================================
function AllModelsPage({ initialFilter, onConfigure, onBookTestDrive, onOpenRpm }) {
  const [body, setBody] = useState("All");
  const [series, setSeries] = useState("All");
  const [drivetrain, setDrivetrain] = useState("All");
  const [onlyM, setOnlyM] = useState(false);
  const [furtherCat, setFurtherCat] = useState("All");

  useEffect(() => {
    if (!initialFilter) return;
    setBody(initialFilter.body || "All");
    setSeries(initialFilter.series || "All");
    setDrivetrain(initialFilter.drivetrain || "All");
    setOnlyM(Boolean(initialFilter.onlyM));
    setFurtherCat(initialFilter.furtherCat || "All");
  }, [initialFilter]);

  const resetAll = () => {
    setBody("All");
    setSeries("All");
    setDrivetrain("All");
    setOnlyM(false);
    setFurtherCat("All");
  };

  const filtered = ALL_BMW_CATALOG.filter((car) => {
    if (body !== "All" && car.body !== body) return false;
    if (series !== "All" && car.series !== series) return false;
    if (drivetrain !== "All" && car.drivetrain !== drivetrain) return false;
    if (onlyM && !car.isM) return false;
    if (furtherCat !== "All" && car.special !== furtherCat) return false;
    return true;
  });

  return (
    <div className="pt-28 pb-24 px-5 sm:px-8 max-w-7xl mx-auto text-[#09090B]">
      <div className="border-b border-black/10 pb-8 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.32em] text-neutral-500">MODEL RANGE 2026</p>
          <h1 className="text-4xl sm:text-6xl font-extralight tracking-tight mt-2">All BMW Models.</h1>
        </div>
        <p className="text-xs uppercase tracking-[0.22em] text-neutral-500">
          {filtered.length} Vehicles · Click any car to rev engine
        </p>
      </div>

      <div className="bg-white border border-black/10 p-6 mb-12 space-y-5">
        <div className="flex items-center justify-between border-b border-black/10 pb-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.25em] flex items-center gap-2">
            <SlidersHorizontal className="w-3.5 h-3.5" /> Filter Lineup
          </span>
          <button onClick={resetAll} className="text-[11px] uppercase tracking-[0.2em] text-neutral-500 hover:text-black flex items-center gap-1 cursor-pointer">
            <RotateCcw className="w-3 h-3" /> Reset
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-neutral-400 mb-2">Series</p>
            <div className="flex flex-wrap gap-1.5">
              {["All", "X", "7", "5", "4", "3", "2"].map((s) => (
                <button key={s} onClick={() => setSeries(s)} className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${series === s ? "bg-[#09090B] text-white border-[#09090B]" : "border-black/15 text-neutral-700 hover:border-black"}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-neutral-400 mb-2">Powertrain</p>
            <div className="flex flex-wrap gap-1.5">
              {["All", "100% Electric", "Plug-in Hybrid", "Petrol", "Diesel"].map((d) => (
                <button key={d} onClick={() => setDrivetrain(d)} className={`px-2.5 py-1.5 text-[11px] border transition-colors cursor-pointer ${drivetrain === d ? "bg-[#09090B] text-white border-[#09090B]" : "border-black/15 text-neutral-700 hover:border-black"}`}>
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-neutral-400 mb-2">Body &amp; Division</p>
            <div className="flex flex-wrap gap-1.5">
              {["All", "SUV", "Sedan", "Coupé"].map((b) => (
                <button key={b} onClick={() => setBody(b)} className={`px-2.5 py-1.5 text-[11px] border transition-colors cursor-pointer ${body === b ? "bg-[#09090B] text-white border-[#09090B]" : "border-black/15 text-neutral-700 hover:border-black"}`}>
                  {b}
                </button>
              ))}
              <button onClick={() => setOnlyM(!onlyM)} className={`px-3 py-1.5 text-[11px] font-semibold border cursor-pointer ${onlyM ? "bg-red-600 text-white border-red-600" : "border-red-600/40 text-red-700 hover:bg-red-50"}`}>
                ///M Only
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {filtered.map((car) => (
          <div key={car.id} onClick={() => onOpenRpm(car)} className="bg-white border border-black/10 hover:border-black transition-all duration-500 flex flex-col group cursor-pointer hover:-translate-y-1">
            <div className="aspect-[16/10] overflow-hidden bg-neutral-900 relative">
              <SafeCarImg src={car.image} alt={car.name} badge={car.series} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <span className="absolute top-3 left-3 px-2.5 py-1 bg-white/95 text-[10px] font-semibold uppercase tracking-[0.18em] text-black">
                {car.badge}
              </span>
            </div>

            <div className="p-6 flex-1 flex flex-col">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-xl font-normal tracking-tight">{car.name}</h3>
                <span className="text-[11px] uppercase tracking-widest text-neutral-400">{car.body}</span>
              </div>
              <p className="text-sm font-semibold mt-1 text-[#1C69D4]">{car.priceDisplay}</p>
              <p className="text-[11px] uppercase tracking-[0.16em] text-neutral-500 mt-3">{car.drivetrain} · {car.power} · {car.zeroToHundred}</p>
              <p className="text-xs text-neutral-600 mt-2.5 flex-1 leading-relaxed">{car.tagline}</p>

              <div className="mt-6 pt-4 border-t border-black/10 flex gap-2">
                {car.priceNum > 0 ? (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onConfigure({ ...car, shortName: car.name });
                    }}
                    className="flex-1 py-2.5 bg-[#09090B] text-white hover:bg-neutral-800 text-[10px] font-semibold uppercase tracking-[0.2em] cursor-pointer"
                  >
                    Configure
                  </button>
                ) : (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onBookTestDrive(car.name);
                    }}
                    className="flex-1 py-2.5 bg-[#09090B] text-white text-[10px] font-semibold uppercase tracking-[0.2em] cursor-pointer"
                  >
                    Private Enquiry
                  </button>
                )}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenRpm(car);
                  }}
                  className="px-4 py-2.5 border border-black/20 hover:border-black text-[10px] font-semibold uppercase tracking-[0.18em] cursor-pointer"
                >
                  RPM
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ElectricPage({ onBookTestDrive, onOpenRpm }) {
  const [chargeMinutes, setChargeMinutes] = useState(10);
  const [selectedEvId, setSelectedEvId] = useState("ix-xdrive50");
  const activeEv = ELECTRIC_SHOWCASE.find((e) => e.id === selectedEvId) || ELECTRIC_SHOWCASE[1];
  const addedRangeKm = Math.min(activeEv.wltpKm, Math.round((activeEv.tenMinChargeKm / 10) * chargeMinutes));

  return (
    <div className="pt-20 pb-24 bg-[#F4F4F1] text-[#09090B]">
      <section className="bg-[#09090B] text-white py-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.34em] text-[#38BDF8] flex items-center gap-2">
              <Zap className="w-3.5 h-3.5" /> #BORNELECTRIC
            </p>
            <h1 className="text-5xl sm:text-7xl font-extralight tracking-tight leading-[0.98]">
              100% Electric. <br />100% BMW.
            </h1>
            <p className="text-sm sm:text-base text-white/65 max-w-xl leading-relaxed">
              Instant torque, Hans Zimmer acoustic soundscapes, and zero tailpipe emissions across the BMW i flagship lineup.
            </p>
            <div className="pt-3 flex flex-wrap gap-3">
              <MagneticBtn onClick={() => onBookTestDrive("BMW Electric Fleet")} className="px-7 py-3.5 bg-white text-black hover:bg-neutral-200 text-xs font-semibold uppercase tracking-[0.22em] cursor-pointer">
                Book Electric Drive
              </MagneticBtn>
              <button onClick={() => onOpenRpm(ELECTRIC_SHOWCASE[0])} className="px-7 py-3.5 border border-white/25 hover:border-white text-xs uppercase tracking-[0.2em] cursor-pointer">
                Hear IconicSounds
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 aspect-[16/10] overflow-hidden border border-white/10">
            <SafeCarImg src="/cars/bmw-i5.jpg" alt="BMW i5 Electric" badge="BMW i" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      <section id="charging-sim" className="py-20 px-5 sm:px-8 max-w-7xl mx-auto">
        <div className="bg-white border border-black/10 p-8 sm:p-12 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#1C69D4] flex items-center gap-2">
              <BatteryCharging className="w-4 h-4" /> DC FAST-CHARGE SIMULATOR
            </p>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight">10 minutes of charge. Up to 159 km added.</h2>
            <div className="flex flex-wrap gap-2">
              {ELECTRIC_SHOWCASE.map((ev) => (
                <button key={ev.id} onClick={() => setSelectedEvId(ev.id)} className={`px-4 py-2 text-xs uppercase tracking-[0.18em] border cursor-pointer ${selectedEvId === ev.id ? "bg-[#09090B] text-white border-[#09090B]" : "border-black/15 text-neutral-700"}`}>
                  {ev.short}
                </button>
              ))}
            </div>
            <div>
              <div className="flex justify-between text-xs uppercase tracking-[0.18em] mb-2">
                <span className="text-neutral-500">Charge Duration</span>
                <span className="font-semibold">{chargeMinutes} Minutes</span>
              </div>
              <input type="range" min={5} max={40} step={5} value={chargeMinutes} onChange={(e) => setChargeMinutes(Number(e.target.value))} className="w-full accent-black cursor-pointer" />
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#09090B] text-white p-8 space-y-5">
            <div className="flex items-baseline justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.26em] text-white/45">RANGE RECOVERED</p>
                <p className="text-5xl font-extralight tabular-nums mt-1">+{addedRangeKm} <span className="text-base text-white/50">km</span></p>
              </div>
              <div className="text-right">
                <p className="text-[10px] uppercase tracking-[0.26em] text-white/45">WLTP MAX</p>
                <p className="text-2xl font-light">{activeEv.wltpKm} km</p>
              </div>
            </div>
            <div className="h-1.5 bg-white/15">
              <div className="h-full bg-[#38BDF8] transition-all duration-300" style={{ width: `${Math.min(100, (addedRangeKm / activeEv.wltpKm) * 100)}%` }} />
            </div>
            <p className="text-xs text-white/55">Consumption: {activeEv.consumption} · 0 g/km CO2</p>
          </div>
        </div>
      </section>

      <section className="px-5 sm:px-8 max-w-7xl mx-auto grid md:grid-cols-2 gap-7">
        {ELECTRIC_SHOWCASE.map((ev) => (
          <div key={ev.id} onClick={() => onOpenRpm(ev)} className="bg-white border border-black/10 hover:border-black transition-colors cursor-pointer group">
            <div className="aspect-[16/10] overflow-hidden bg-black">
              <SafeCarImg src={ev.image} alt={ev.title} badge={ev.short} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="p-7 space-y-3">
              <div className="flex justify-between items-baseline">
                <h3 className="text-2xl font-light">{ev.title}</h3>
                <span className="text-xs font-semibold text-[#1C69D4]">{ev.wltpKm} km WLTP</span>
              </div>
              <p className="text-xs text-neutral-600 leading-relaxed">{ev.desc}</p>
              <div className="pt-4 flex gap-3">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onBookTestDrive(ev.title);
                  }}
                  className="flex-1 py-3 bg-[#09090B] text-white text-[10px] font-semibold uppercase tracking-[0.2em] cursor-pointer"
                >
                  Book Test Drive
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenRpm(ev);
                  }}
                  className="px-5 py-3 border border-black/20 text-[10px] font-semibold uppercase tracking-[0.18em] cursor-pointer"
                >
                  Rev EV
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

function AuthPortalPage({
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
  const [roleTab, setRoleTab] = useState(initialTab);
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState(initialTab === "admin" ? "admin@bmw.in" : "user@bmw.in");
  const [password, setPassword] = useState(initialTab === "admin" ? "admin123" : "bmw123");
  const [fullName, setFullName] = useState("");
  const [city, setCity] = useState("Vita, Maharashtra");
  const [error, setError] = useState("");
  const [adminView, setAdminView] = useState("leads");

  useEffect(() => {
    setRoleTab(initialTab);
    setIsSignup(false);
    setError("");
    setEmail(initialTab === "admin" ? "admin@bmw.in" : "user@bmw.in");
    setPassword(initialTab === "admin" ? "admin123" : "bmw123");
  }, [initialTab]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (roleTab === "user" && isSignup) {
      if (!fullName.trim()) return setError("Please enter your full name.");
      const res = onRegister({ name: fullName.trim(), email: email.trim(), pass: password, city });
      if (!res.ok) setError(res.msg);
      return;
    }
    const res = onLogin(email.trim(), password, roleTab);
    if (!res.ok) setError(res.msg);
  };

  if (currentUser?.role === "admin") {
    return (
      <div className="pt-28 pb-24 px-5 sm:px-8 max-w-7xl mx-auto text-[#09090B]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-black/10 pb-6 mb-8">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-red-600 font-semibold">DEALERSHIP ADMIN CONSOLE</p>
            <h1 className="text-3xl sm:text-5xl font-extralight mt-1">Welcome, {currentUser.name}</h1>
          </div>
          <div className="flex gap-3">
            <button onClick={onBackHome} className="px-5 py-2.5 border border-black/20 text-xs uppercase tracking-[0.18em] cursor-pointer">Showroom</button>
            <button onClick={onLogout} className="px-5 py-2.5 bg-[#09090B] text-white text-xs uppercase tracking-[0.18em] flex items-center gap-2 cursor-pointer">
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {[
            { label: "Test Drives", val: leads.length },
            { label: "Service Slots", val: services.length },
            { label: "Registered Users", val: users.filter((u) => u.role === "user").length },
            { label: "Subscribers", val: subscribers.length },
          ].map((st) => (
            <div key={st.label} className="p-6 bg-white border border-black/10">
              <p className="text-[10px] uppercase tracking-[0.24em] text-neutral-500">{st.label}</p>
              <p className="text-4xl font-extralight mt-2 tabular-nums">{st.val}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {[
            { id: "leads", label: `Test Drives (${leads.length})` },
            { id: "services", label: `Services (${services.length})` },
            { id: "users", label: `Users (${users.length})` },
          ].map((t) => (
            <button key={t.id} onClick={() => setAdminView(t.id)} className={`px-5 py-2.5 text-xs uppercase tracking-[0.18em] border cursor-pointer ${adminView === t.id ? "bg-[#09090B] text-white border-[#09090B]" : "bg-white border-black/15 text-neutral-700"}`}>
              {t.label}
            </button>
          ))}
        </div>

        {adminView === "leads" && (
          <div className="bg-white border border-black/10 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-black/10 text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                <tr>
                  <th className="p-4">ID</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Model</th>
                  <th className="p-4">City / Date</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10">
                {leads.map((l) => (
                  <tr key={l.id}>
                    <td className="p-4 font-mono text-neutral-500">{l.id}</td>
                    <td className="p-4">
                      <p className="font-semibold">{l.name}</p>
                      <p className="text-neutral-500">{l.phone}</p>
                    </td>
                    <td className="p-4 font-medium text-[#1C69D4]">{l.model}</td>
                    <td className="p-4 text-neutral-600">{l.city} · {l.date || "Flexible"}</td>
                    <td className="p-4 font-semibold">{l.status}</td>
                    <td className="p-4 text-right space-x-2">
                      <select value={l.status} onChange={(e) => onUpdateLeadStatus(l.id, e.target.value)} className="border border-black/20 px-2 py-1 text-xs bg-white">
                        <option value="Pending">Pending</option>
                        <option value="Approved">Approved</option>
                        <option value="Completed">Completed</option>
                      </select>
                      <button onClick={() => onDeleteLead(l.id)} className="p-1.5 border border-black/15 hover:text-red-600 cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {adminView === "services" && (
          <div className="bg-white border border-black/10 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-black/10 text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                <tr>
                  <th className="p-4">ID</th>
                  <th className="p-4">Owner</th>
                  <th className="p-4">Vehicle</th>
                  <th className="p-4">Service</th>
                  <th className="p-4">Date</th>
                  <th className="p-4 text-right">Delete</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10">
                {services.map((s) => (
                  <tr key={s.id}>
                    <td className="p-4 font-mono text-neutral-500">{s.id}</td>
                    <td className="p-4">{s.name} ({s.phone})</td>
                    <td className="p-4">{s.model} · {s.regNo}</td>
                    <td className="p-4">{s.serviceType}</td>
                    <td className="p-4">{s.date}</td>
                    <td className="p-4 text-right">
                      <button onClick={() => onDeleteService(s.id)} className="p-1.5 border border-black/15 hover:text-red-600 cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {adminView === "users" && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white border border-black/10 p-6 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.22em]">Accounts</h3>
              {users.map((u) => (
                <div key={u.email} className="p-3 border border-black/10 flex justify-between text-xs">
                  <div>
                    <p className="font-semibold">{u.name}</p>
                    <p className="text-neutral-500">{u.email}</p>
                  </div>
                  <span className="uppercase text-[10px] tracking-widest">{u.role}</span>
                </div>
              ))}
            </div>
            <div className="bg-white border border-black/10 p-6 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.22em]">Newsletter Subscribers</h3>
              {subscribers.map((sub, i) => (
                <div key={i} className="p-3 border border-black/10 text-xs">{sub}</div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (currentUser?.role === "user") {
    const myLeads = leads.filter((l) => !l.userEmail || l.userEmail === currentUser.email);
    const myServices = services.filter((s) => !s.userEmail || s.userEmail === currentUser.email);
    return (
      <div className="pt-28 pb-24 px-5 sm:px-8 max-w-7xl mx-auto text-[#09090B]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-black/10 pb-6 mb-10">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#1C69D4] font-semibold">MY BMW GARAGE</p>
            <h1 className="text-3xl sm:text-5xl font-extralight mt-1">Hello, {currentUser.name}</h1>
          </div>
          <div className="flex gap-3">
            <button onClick={onBackHome} className="px-5 py-2.5 border border-black/20 text-xs uppercase tracking-[0.18em] cursor-pointer">Showroom</button>
            <button onClick={onLogout} className="px-5 py-2.5 bg-[#09090B] text-white text-xs uppercase tracking-[0.18em] flex items-center gap-2 cursor-pointer">
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="bg-white border border-black/10 p-6 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em]">My Test Drives ({myLeads.length})</h3>
            {myLeads.map((l) => (
              <div key={l.id} className="p-3.5 border border-black/10 text-xs">
                <div className="flex justify-between font-semibold">
                  <span>{l.model}</span>
                  <span className="text-[#1C69D4]">{l.status}</span>
                </div>
                <p className="text-neutral-500 mt-1">{l.city} · {l.date}</p>
              </div>
            ))}
          </div>

          <div className="bg-white border border-black/10 p-6 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em]">Saved Builds ({savedBuilds.length})</h3>
            {savedBuilds.length === 0 ? (
              <p className="text-xs text-neutral-500">Configure any car to save it to your garage.</p>
            ) : (
              savedBuilds.map((b, i) => (
                <div key={i} className="p-3.5 border border-black/10 text-xs">
                  <p className="font-semibold">{b.model}</p>
                  <p className="text-neutral-500">{b.paint} · {b.alloy}</p>
                  <p className="font-semibold text-[#1C69D4] mt-1">₹{b.total.toLocaleString("en-IN")}*</p>
                </div>
              ))
            )}
          </div>

          <div className="bg-white border border-black/10 p-6 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em]">Service History ({myServices.length})</h3>
            {myServices.map((s) => (
              <div key={s.id} className="p-3.5 border border-black/10 text-xs">
                <p className="font-semibold">{s.model} ({s.regNo})</p>
                <p className="text-neutral-500">{s.serviceType} · {s.date}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24 px-5 sm:px-8 max-w-md mx-auto text-[#09090B]">
      <div className="bg-white border border-black/15 overflow-hidden">
        <div className="grid grid-cols-2 border-b border-black/10">
          <button
            onClick={() => {
              setRoleTab("user");
              setIsSignup(false);
              setError("");
              setEmail("user@bmw.in");
              setPassword("bmw123");
            }}
            className={`py-4 text-[11px] font-semibold uppercase tracking-[0.22em] cursor-pointer ${roleTab === "user" ? "bg-[#09090B] text-white" : "text-neutral-500"}`}
          >
            User Login
          </button>
          <button
            onClick={() => {
              setRoleTab("admin");
              setIsSignup(false);
              setError("");
              setEmail("admin@bmw.in");
              setPassword("admin123");
            }}
            className={`py-4 text-[11px] font-semibold uppercase tracking-[0.22em] cursor-pointer ${roleTab === "admin" ? "bg-[#09090B] text-white" : "text-neutral-500"}`}
          >
            Admin Login
          </button>
        </div>

        <div className="p-8 space-y-5">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-neutral-500">BMW DIGITAL ID</p>
            <h1 className="text-2xl font-light mt-1">
              {roleTab === "admin" ? "Dealership Console" : isSignup ? "Create BMW ID" : "Sign in to My BMW"}
            </h1>
          </div>

          {error && <p className="p-3 bg-red-50 border border-red-200 text-xs text-red-700">{error}</p>}

          <form onSubmit={handleSubmit} className="space-y-4">
            {roleTab === "user" && isSignup && (
              <input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Full Name" className="w-full border border-black/20 px-4 py-3 text-sm" />
            )}
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email Address" className="w-full border border-black/20 px-4 py-3 text-sm" />
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full border border-black/20 px-4 py-3 text-sm" />
            <button type="submit" className="w-full py-3.5 bg-[#09090B] hover:bg-neutral-800 text-white text-xs font-semibold uppercase tracking-[0.22em] cursor-pointer">
              {roleTab === "admin" ? "Enter Admin Console" : isSignup ? "Create Account" : "Sign In"}
            </button>
          </form>

          <div className="p-3.5 bg-[#F4F4F1] text-[11px] text-neutral-600 space-y-1">
            <p className="font-semibold text-black uppercase tracking-wider text-[10px]">Demo Credentials</p>
            <p>User: <code>user@bmw.in</code> / <code>bmw123</code></p>
            <p>Admin: <code>admin@bmw.in</code> / <code>admin123</code></p>
          </div>

          {roleTab === "user" && (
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
              className="w-full text-center text-xs text-neutral-600 underline underline-offset-4 cursor-pointer"
            >
              {isSignup ? "Already have an account? Sign In" : "New to BMW? Create BMW ID"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// MAIN APP
// ==========================================
export default function App() {
  const rootRef = useRef(null);
  const scrollBarRef = useRef(null);

  const [introDone, setIntroDone] = useState(false);
  const [heroIdx, setHeroIdx] = useState(0);
  const [muted, setMuted] = useState(false);
  const [activePage, setActivePage] = useState("home");
  const [authInitialTab, setAuthInitialTab] = useState("user");
  const [modelsInitialFilter, setModelsInitialFilter] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);

  const [users, setUsers] = useState(() => loadLS("bmw_users_v1", DEFAULT_USERS));
  const [currentUser, setCurrentUser] = useState(() => loadLS("bmw_current_user_v1", null));
  const [leads, setLeads] = useState(() => loadLS("bmw_leads_v1", DEFAULT_LEADS));
  const [services, setServices] = useState(() => loadLS("bmw_services_v1", DEFAULT_SERVICES));
  const [savedBuilds, setSavedBuilds] = useState(() => loadLS("bmw_builds_v1", []));
  const [subscribers, setSubscribers] = useState(() => loadLS("bmw_subs_v1", ["atharv@studentwebsolutions.in"]));

  const [rpmCar, setRpmCar] = useState(null);
  const [configModel, setConfigModel] = useState(null);
  const [testDriveOpen, setTestDriveOpen] = useState(false);
  const [testDriveModel, setTestDriveModel] = useState(BMW_MODELS[0].shortName);
  const [infoModalKey, setInfoModalKey] = useState(null);
  const [serviceModalOpen, setServiceModalOpen] = useState(false);

  const [selectedPaint, setSelectedPaint] = useState(PAINT_OPTIONS[0]);
  const [selectedAlloy, setSelectedAlloy] = useState(ALLOY_OPTIONS[0]);
  const [selectedInterior, setSelectedInterior] = useState(INTERIOR_OPTIONS[0]);

  const [emiModelId, setEmiModelId] = useState("bmw-x1");
  const [downPaymentPct, setDownPaymentPct] = useState(25);
  const [tenureMonths, setTenureMonths] = useState(60);

  const [tdForm, setTdForm] = useState({ name: "", phone: "", city: "Pune / Vita", date: "" });
  const [tdSubmitted, setTdSubmitted] = useState(false);
  const [srvForm, setSrvForm] = useState({ model: "BMW X1 Long Wheelbase", regNo: "MH 10 ", serviceType: "Periodic BSI Maintenance", name: "", phone: "", date: "" });
  const [srvDone, setSrvDone] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterDone, setNewsletterDone] = useState(false);

  const heroCar = BMW_MODELS[heroIdx];

  useEffect(() => {
    globalMuted = muted;
  }, [muted]);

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

  useEffect(() => {
    if (activePage !== "home") return;
    gsap.fromTo(".hero-zoom-img", { scale: 1.09, opacity: 0.55 }, { scale: 1.0, opacity: 1, duration: 0.9, ease: "expo.out" });
    gsap.fromTo(".hero-stagger", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, stagger: 0.08, ease: "power3.out" });
  }, [heroIdx, activePage]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (scrollBarRef.current) {
        gsap.to(scrollBarRef.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: rootRef.current, start: "top top", end: "bottom bottom", scrub: 0.2 },
        });
      }

      if (activePage !== "home") return;

      gsap.to(".kinetic-row-left", {
        xPercent: -15,
        ease: "none",
        scrollTrigger: { trigger: ".kinetic-band", start: "top bottom", end: "bottom top", scrub: 0.7 },
      });
      gsap.to(".kinetic-row-right", {
        xPercent: 15,
        ease: "none",
        scrollTrigger: { trigger: ".kinetic-band", start: "top bottom", end: "bottom top", scrub: 0.7 },
      });

      gsap.utils.toArray(".metric-num").forEach((el) => {
        const target = parseFloat(el.dataset.target || "0");
        const dec = parseInt(el.dataset.dec || "0", 10);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
          onUpdate: () => {
            el.textContent = obj.v.toFixed(dec);
          },
        });
      });

      gsap.utils.toArray(".curtain-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(10% 0% 10% 0%)", opacity: 0.4 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 0.95,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          }
        );
      });

      gsap.utils.toArray(".reveal-up").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, [activePage, introDone]);

  const navigateTo = (page, filterObj = null) => {
    playUiClick(540);
    setActivePage(page);
    setMobileMenu(false);
    if (page === "models") setModelsInitialFilter(filterObj || { body: "All", series: "All", drivetrain: "All", onlyM: false, furtherCat: "All" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openAuthPortal = (tab = "user") => {
    playUiClick(540);
    setAuthInitialTab(tab);
    setActivePage("auth");
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLogin = (email, pass, requiredRole) => {
    const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.pass === pass);
    if (!found) return { ok: false, msg: "Invalid credentials. Use the demo credentials below." };
    if (requiredRole === "admin" && found.role !== "admin") return { ok: false, msg: "Admin access required (admin@bmw.in / admin123)." };
    setCurrentUser(found);
    return { ok: true };
  };

  const handleRegister = ({ name, email, pass, city }) => {
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) return { ok: false, msg: "Email already registered." };
    const newUser = { name, email, pass, role: "user", city };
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

  const handleFooterClick = (lnk) => {
    const key = lnk.trim();
    if (key === "BMW X series") return navigateTo("models", { series: "X" });
    if (key === "BMW 7 series") return navigateTo("models", { series: "7" });
    if (key === "BMW 5 series") return navigateTo("models", { series: "5" });
    if (key === "BMW 4 series") return navigateTo("models", { series: "4" });
    if (key === "BMW 3 series") return navigateTo("models", { series: "3" });
    if (key === "BMW 2 series") return navigateTo("models", { series: "2" });
    if (key === "BMW M series") return navigateTo("models", { onlyM: true });
    if (key === "BMW Protection Vehicles") return navigateTo("models", { furtherCat: "Protection Cars" });
    if (key === "New Cars Search") return navigateTo("models");
    if (key === "BMW Electric Vehicles") return navigateTo("electric");
    if (key === "BMW i5 Long Wheelbase") return setRpmCar(ALL_BMW_CATALOG.find((c) => c.id === "i5-lwb"));
    if (key === "BMW i7") return setRpmCar(ALL_BMW_CATALOG.find((c) => c.id === "i7-edrive50"));
    if (key === "BMW iX") return setRpmCar(ELECTRIC_SHOWCASE[1]);
    if (key === "Charging Solutions") {
      navigateTo("electric");
      setTimeout(() => document.getElementById("charging-sim")?.scrollIntoView({ behavior: "smooth" }), 180);
      return;
    }
    if (key === "Build your Own") return openConfigurator(BMW_MODELS[0]);
    if (key === "Book a Test Drive" || key === "Request for Offer") return openTestDrive(BMW_MODELS[0].shortName);
    if (key === "BMW Financial Services" || key === "BMW Offers") {
      navigateTo("home");
      setTimeout(() => document.getElementById("offers")?.scrollIntoView({ behavior: "smooth" }), 180);
      return;
    }
    if (key === "Book a Service Appointment") {
      setSrvDone(false);
      setServiceModalOpen(true);
      return;
    }
    if (FOOTER_INFO_PAGES[key]) return setInfoModalKey(key);
  };

  const emiCar = BMW_MODELS.find((m) => m.id === emiModelId) || BMW_MODELS[2];
  const loanPrincipal = emiCar.priceNum * (1 - downPaymentPct / 100);
  const monthlyRate = 9.25 / 12 / 100;
  const calculatedEmi = Math.round(
    (loanPrincipal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) /
      (Math.pow(1 + monthlyRate, tenureMonths) - 1)
  );
  const configuredTotal = configModel ? configModel.priceNum + selectedPaint.price + selectedAlloy.price + selectedInterior.price : 0;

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
    };
    setLeads((prev) => [newLead, ...prev]);
    const msg = `Hello BMW Showroom!%0A%0ATest Drive (${newLead.id}):%0A*Model:* ${newLead.model}%0A*Name:* ${newLead.name}%0A*Phone:* ${newLead.phone}%0A*City:* ${newLead.city}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
    setTdSubmitted(true);
  };

  const handleServiceSubmit = (e) => {
    e.preventDefault();
    setServices((prev) => [
      { id: `SRV-${Math.floor(500 + Math.random() * 499)}`, ...srvForm, name: srvForm.name || currentUser?.name || "Owner", userEmail: currentUser?.email || "guest@bmw.in", status: "Scheduled" },
      ...prev,
    ]);
    setSrvDone(true);
  };

  const handleConfigWhatsApp = () => {
    if (!configModel) return;
    setSavedBuilds((prev) => [{ model: configModel.shortName, paint: selectedPaint.name, alloy: selectedAlloy.name, total: configuredTotal }, ...prev]);
    const msg = `Hello BMW Atelier!%0A*Model:* ${configModel.shortName}%0A*Paint:* ${selectedPaint.name}%0A*Wheels:* ${selectedAlloy.name}%0A*Interior:* ${selectedInterior.name}%0A*Total:* ₹${configuredTotal.toLocaleString("en-IN")}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  };

  const isLightHeader = activePage !== "home";
  const activeInfo = infoModalKey ? FOOTER_INFO_PAGES[infoModalKey] : null;

  return (
    <div ref={rootRef} className="min-h-screen bg-[#F4F4F1] text-[#09090B] antialiased selection:bg-[#09090B] selection:text-white">
      <style>{`
        html { scroll-behavior: smooth; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes bmwSpeedRush {
          from { background-position: 0 0; }
          to { background-position: -220px 0; }
        }
        @keyframes bmwChassisShake {
          0%, 100% { transform: translate(0, 0); }
          25% { transform: translate(-2px, 1px); }
          50% { transform: translate(2px, -1px); }
          75% { transform: translate(-1px, -1px); }
        }
        @keyframes tireSmokeRise {
          0% { transform: translate(0, 0) scale(0.6); opacity: 0.55; }
          100% { transform: translate(-90px, -65px) scale(2.1); opacity: 0; }
        }
        .bmw-launch-shake { animation: bmwChassisShake 0.09s linear infinite; }
        .bmw-tire-smoke { animation: tireSmokeRise 1.1s ease-out infinite; }
      `}</style>

      <GarageFlashlightIntro onRevealDone={() => setIntroDone(true)} />

      {/* ARCHITECTURAL NAVBAR (CRISP INSTANT CLICKS) */}
      <header
        className={`fixed top-0 inset-x-0 z-50 border-b transition-colors duration-300 backdrop-blur-xl ${
          isLightHeader ? "bg-[#F4F4F1]/90 border-black/10 text-[#09090B]" : "bg-[#09090B]/85 border-white/10 text-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <button onClick={() => navigateTo("home")} className="flex items-center gap-3 cursor-pointer">
              <BmwRoundel className="w-8 h-8" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.28em] hidden sm:inline">BMW Atelier</span>
            </button>

            <nav className="hidden md:flex items-center gap-7 text-[11px] uppercase tracking-[0.2em]">
              <button onClick={() => navigateTo("home")} className={`${activePage === "home" ? "opacity-100 font-semibold" : "opacity-65 hover:opacity-100"} cursor-pointer`}>Studio</button>
              <button onClick={() => navigateTo("models")} className={`${activePage === "models" ? "opacity-100 font-semibold" : "opacity-65 hover:opacity-100"} cursor-pointer`}>Models</button>
              <button onClick={() => navigateTo("electric")} className={`${activePage === "electric" ? "opacity-100 font-semibold" : "opacity-65 hover:opacity-100"} cursor-pointer`}>Electric</button>
              <button onClick={() => openConfigurator(heroCar)} className="opacity-65 hover:opacity-100 cursor-pointer">Configurator</button>
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setMuted((m) => !m)}
              className={`p-2 border cursor-pointer ${isLightHeader ? "border-black/20 hover:border-black" : "border-white/20 hover:border-white"}`}
              title={muted ? "Unmute Audio" : "Mute Audio"}
              aria-label="Toggle Sound"
            >
              {muted ? <VolumeX className="w-3.5 h-3.5 text-red-500" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => {
                playUiClick(620);
                setRpmCar(heroCar);
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] border transition-colors cursor-pointer ${
                isLightHeader
                  ? "border-black/25 hover:bg-black hover:text-white"
                  : "border-white/30 hover:bg-white hover:text-black"
              }`}
            >
              <Gauge className="w-3.5 h-3.5" /> Rev Dyno
            </button>

            <button
              onClick={() => openAuthPortal(currentUser?.role === "admin" ? "admin" : "user")}
              className={`px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] border flex items-center gap-1.5 cursor-pointer ${
                isLightHeader ? "border-black/20 hover:border-black" : "border-white/20 hover:border-white"
              }`}
            >
              {currentUser?.role === "admin" ? <Lock className="w-3.5 h-3.5 text-red-500" /> : <User className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{currentUser ? (currentUser.role === "admin" ? "Admin" : currentUser.name.split(" ")[0]) : "Account"}</span>
            </button>

            <button
              onClick={() => openTestDrive(heroCar.shortName)}
              className={`hidden sm:inline-flex px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] cursor-pointer ${
                isLightHeader ? "bg-[#09090B] text-white" : "bg-white text-black"
              }`}
            >
              Test Drive
            </button>

            <button onClick={() => setMobileMenu(!mobileMenu)} className="md:hidden p-1.5 cursor-pointer" aria-label="Menu">
              {mobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div ref={scrollBarRef} className="h-[2px] w-full bg-[#1C69D4] origin-left scale-x-0" />

        {mobileMenu && (
          <div className="md:hidden bg-[#09090B] text-white border-t border-white/10 px-6 py-5 space-y-4 text-xs uppercase tracking-[0.22em]">
            <button onClick={() => navigateTo("home")} className="block w-full text-left">Studio Home</button>
            <button onClick={() => navigateTo("models")} className="block w-full text-left">All Models</button>
            <button onClick={() => navigateTo("electric")} className="block w-full text-left">Electric</button>
            <button
              onClick={() => {
                setMobileMenu(false);
                setRpmCar(heroCar);
              }}
              className="block w-full text-left text-[#38BDF8]"
            >
              Open Rev Dyno Studio
            </button>
            <button onClick={() => openAuthPortal("user")} className="block w-full text-left">User Login</button>
            <button onClick={() => openAuthPortal("admin")} className="block w-full text-left text-red-400">Admin Portal</button>
          </div>
        )}
      </header>

      <main>
        {activePage === "auth" ? (
          <AuthPortalPage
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
            onUpdateLeadStatus={(id, status) => setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)))}
            onDeleteLead={(id) => setLeads((prev) => prev.filter((l) => l.id !== id))}
            onDeleteService={(id) => setServices((prev) => prev.filter((s) => s.id !== id))}
            onBackHome={() => navigateTo("home")}
          />
        ) : activePage === "models" ? (
          <AllModelsPage
            initialFilter={modelsInitialFilter}
            onConfigure={openConfigurator}
            onBookTestDrive={openTestDrive}
            onOpenRpm={(car) => setRpmCar(car)}
          />
        ) : activePage === "electric" ? (
          <ElectricPage onBookTestDrive={openTestDrive} onOpenRpm={(car) => setRpmCar(car)} />
        ) : (
          <>
            {/* INTERACTIVE HERO WITH LIVE CAR SWITCHER */}
            <section id="sec-hero" className="relative h-screen min-h-[700px] bg-[#09090B] text-white flex flex-col justify-end overflow-hidden">
              <div className="absolute inset-0 overflow-hidden">
                <SafeCarImg src={heroCar.image} alt={heroCar.name} badge={heroCar.badge} className="hero-zoom-img w-full h-full object-cover brightness-90 will-change-transform" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/35 to-black/45" />
              </div>

              <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pb-24 sm:pb-24 w-full space-y-10">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                  <div>
                    <p className="hero-stagger text-[11px] uppercase tracking-[0.34em] text-[#38BDF8]">
                      {heroCar.index} · {heroCar.tag}
                    </p>
                    <h1 className="hero-stagger text-5xl sm:text-7xl lg:text-[6rem] font-extralight tracking-tight leading-[0.95] mt-2">
                      {heroCar.shortName}
                    </h1>
                    <p className="hero-stagger text-sm sm:text-base text-white/75 max-w-lg mt-3 leading-relaxed">
                      {heroCar.tagline}
                    </p>
                    <p className="hero-stagger text-xs uppercase tracking-[0.24em] text-white/55 mt-3">
                      {heroCar.power} · 0–100 in {heroCar.zeroToHundred} · Starting {heroCar.priceDisplay}
                    </p>
                  </div>

                  <div className="hero-stagger flex flex-wrap gap-3">
                    <MagneticBtn
                      onClick={() => setRpmCar(heroCar)}
                      className="px-7 py-4 bg-white text-black hover:bg-neutral-200 text-xs font-semibold uppercase tracking-[0.22em] flex items-center gap-2 cursor-pointer"
                    >
                      <Flame className="w-4 h-4" /> Start &amp; Rev Engine
                    </MagneticBtn>
                    <MagneticBtn
                      onClick={() => openConfigurator(heroCar)}
                      className="px-7 py-4 border border-white/35 hover:bg-white hover:text-black text-xs font-semibold uppercase tracking-[0.22em] transition-colors cursor-pointer"
                    >
                      Configure
                    </MagneticBtn>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-6 border-t border-white/15">
                  {BMW_MODELS.map((m, idx) => {
                    const active = idx === heroIdx;
                    return (
                      <button
                        key={m.id}
                        onClick={() => {
                          playUiClick(580);
                          setHeroIdx(idx);
                        }}
                        className={`p-3.5 text-left border transition-all cursor-pointer ${
                          active
                            ? "bg-white/15 border-white text-white"
                            : "bg-black/40 border-white/10 text-white/55 hover:text-white hover:border-white/35"
                        }`}
                      >
                        <div className="flex items-center justify-between text-[10px] font-mono">
                          <span>{m.index}</span>
                          <span>{m.zeroToHundred}</span>
                        </div>
                        <p className="text-xs sm:text-sm font-medium mt-1 truncate">{m.shortName}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* ANIMATED METRICS STRIP */}
            <section className="bg-[#F4F4F1] border-b border-black/10">
              <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 grid grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  { target: 727, dec: 0, unit: "HP", label: "M Hybrid Peak Output" },
                  { target: 3.5, dec: 1, unit: "SEC", label: "0–100 km/h Sprint" },
                  { target: 635, dec: 0, unit: "KM", label: "WLTP Electric Range" },
                  { target: 22, dec: 0, unit: "+", label: "2026 India Lineup" },
                ].map((m) => (
                  <div key={m.label} className="border-l border-black/15 pl-5">
                    <p className="text-4xl sm:text-5xl font-extralight tracking-tight tabular-nums">
                      <span className="metric-num" data-target={m.target} data-dec={m.dec}>0</span>{" "}
                      <span className="text-sm font-semibold text-[#1C69D4]">{m.unit}</span>
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-neutral-500 mt-2">{m.label}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* DUAL-DIRECTION KINETIC TYPOGRAPHY */}
            <section className="kinetic-band bg-[#09090B] text-white py-9 overflow-hidden border-b border-white/10 select-none">
              <div className="kinetic-row-left whitespace-nowrap text-4xl sm:text-7xl font-extralight uppercase tracking-[0.18em] text-white/15">
                SHEER DRIVING PLEASURE · MUNICH ATELIER · ///M TWINPOWER V8 · #BORNELECTRIC ·
              </div>
              <div className="kinetic-row-right whitespace-nowrap text-4xl sm:text-7xl font-extralight uppercase tracking-[0.18em] text-white/85 -ml-32 mt-1">
                PRECISION IN MOTION · BMW 7 SERIES · VISION NEUE KLASSE · X6 M60i ·
              </div>
            </section>

            {/* HORIZONTAL SHOWROOM */}
            <ShowroomGallery
              onOpenRpm={(car) => setRpmCar(car)}
              onConfigure={openConfigurator}
              onExploreAll={() => navigateTo("models")}
            />

            {/* KINETIC 0–100 LAUNCH STAGE */}
            <KineticLaunchStage />

            {/* REAL MICHELIN TYRE & CERAMIC BRAKE SPIN STUDIO */}
            <WheelSpinStudio />

            {/* DIRECT CAR HOTSPOTS STUDIO */}
            <InteractiveHotspotStudio
              onOpenRpm={(car) => setRpmCar(car)}
              onConfigure={openConfigurator}
              onBookTestDrive={openTestDrive}
            />

            {/* DAY VS. NIGHT DRAGGABLE CURTAIN */}
            <DayNightCurtain onOpenRpm={(car) => setRpmCar(car)} />

            {/* HEAD-TO-HEAD COMPARE ARENA */}
            <QuickCompareArena onOpenRpm={(car) => setRpmCar(car)} onConfigure={openConfigurator} />

            {/* BMW 360° FINANCE & EMI ESTIMATOR */}
            <section id="offers" className="bg-[#F4F4F1] border-b border-black/10 py-24 px-5 sm:px-8">
              <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center reveal-up">
                <div className="lg:col-span-5 space-y-5">
                  <p className="text-[11px] uppercase tracking-[0.32em] text-[#1C69D4]">BMW 360° FINANCIAL SERVICES</p>
                  <h2 className="text-3xl sm:text-5xl font-extralight tracking-tight">Tailored ownership.</h2>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    Configure down payment and tenure for instant ex-showroom EMI estimates, with assured end-of-term buyback flexibility.
                  </p>
                  <MagneticBtn
                    onClick={() => openTestDrive(emiCar.shortName)}
                    className="px-7 py-3.5 bg-[#09090B] text-white text-xs font-semibold uppercase tracking-[0.22em] cursor-pointer"
                  >
                    Request Finance Quote
                  </MagneticBtn>
                </div>

                <div className="lg:col-span-7 bg-white border border-black/10 p-7 sm:p-10 space-y-6">
                  <select value={emiModelId} onChange={(e) => setEmiModelId(e.target.value)} className="w-full bg-[#F4F4F1] border border-black/15 px-4 py-3 text-sm">
                    {BMW_MODELS.map((m) => <option key={m.id} value={m.id}>{m.shortName} — {m.priceDisplay}</option>)}
                  </select>

                  <div>
                    <div className="flex justify-between text-xs uppercase tracking-[0.18em] mb-2">
                      <span className="text-neutral-500">Down Payment ({downPaymentPct}%)</span>
                      <span className="font-semibold">₹{Math.round((emiCar.priceNum * downPaymentPct) / 100).toLocaleString("en-IN")}</span>
                    </div>
                    <input type="range" min={15} max={60} step={5} value={downPaymentPct} onChange={(e) => setDownPaymentPct(Number(e.target.value))} className="w-full accent-black cursor-pointer" />
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {[36, 48, 60, 84].map((m) => (
                      <button key={m} onClick={() => setTenureMonths(m)} className={`py-2.5 text-xs border cursor-pointer ${tenureMonths === m ? "bg-[#09090B] text-white border-[#09090B]" : "bg-[#F4F4F1] border-black/15"}`}>
                        {m}M
                      </button>
                    ))}
                  </div>

                  <div className="pt-5 border-t border-black/10 flex items-baseline justify-between">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-neutral-500">Estimated Monthly EMI</span>
                    <span className="text-3xl font-light tabular-nums">
                      ₹{calculatedEmi.toLocaleString("en-IN")} <span className="text-xs text-neutral-500">/mo*</span>
                    </span>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {/* NEWSLETTER STRIP */}
        <section className="py-16 px-5 sm:px-8 max-w-7xl mx-auto">
          <div className="bg-[#09090B] text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/45">PRIVATE DISPATCH</p>
              <h3 className="text-2xl sm:text-3xl font-extralight mt-1">Stay ahead of every BMW launch.</h3>
            </div>
            {newsletterDone ? (
              <p className="text-xs uppercase tracking-[0.2em] text-emerald-400 flex items-center gap-2">
                <Check className="w-4 h-4" /> Subscribed
              </p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (newsletterEmail.trim()) {
                    setSubscribers((p) => [newsletterEmail.trim(), ...p]);
                    setNewsletterDone(true);
                  }
                }}
                className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto"
              >
                <input type="email" required value={newsletterEmail} onChange={(e) => setNewsletterEmail(e.target.value)} placeholder="Email address" className="px-4 py-3 bg-white/10 border border-white/20 text-sm text-white sm:w-72" />
                <button type="submit" className="px-7 py-3 bg-white text-black text-xs font-semibold uppercase tracking-[0.2em] cursor-pointer">
                  Sign Up
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#09090B] text-white border-t border-white/10 pt-16 pb-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 pb-14 border-b border-white/10">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h4 className="text-[10px] font-semibold uppercase tracking-[0.26em] text-white/85 mb-4">{col.title}</h4>
                <ul className="space-y-2.5 text-xs text-white/50">
                  {col.links.map((lnk) => (
                    <li key={lnk}>
                      <button onClick={() => handleFooterClick(lnk)} className="hover:text-white transition-colors text-left cursor-pointer">{lnk}</button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="py-6 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
            <span className="text-[11px] uppercase tracking-[0.24em] text-white/45">BMW Digital Account &amp; Dealership Portals</span>
            <div className="flex gap-3">
              <button onClick={() => openAuthPortal("user")} className="px-4 py-2 border border-white/20 hover:border-white text-[10px] uppercase tracking-[0.2em] cursor-pointer">User Login</button>
              <button onClick={() => openAuthPortal("admin")} className="px-4 py-2 border border-red-500/50 text-red-400 hover:bg-red-600 hover:text-white text-[10px] uppercase tracking-[0.2em] transition-colors cursor-pointer">Admin Portal</button>
            </div>
          </div>

          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/45">
            <p>
              © BMW AG 2026 · Crafted by{" "}
              <a href="https://atharv-portfolio-flame.vercel.app/" target="_blank" rel="noreferrer" className="text-white underline underline-offset-4">
                Student Web Solutions
              </a>
            </p>
            <div className="flex flex-wrap gap-5">
              {["Legal Disclaimer/Imprint", "Privacy Policy", "Contact Us"].map((l) => (
                <button key={l} onClick={() => handleFooterClick(l)} className="hover:text-white cursor-pointer">{l}</button>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <FloatingQuickDock hidden={activePage !== "home" || Boolean(rpmCar) || !introDone} />

      {rpmCar && (
        <RevDynoModal
          car={rpmCar}
          onSelectCar={(newCar) => setRpmCar(newCar)}
          onClose={() => setRpmCar(null)}
        />
      )}

      {activeInfo && (
        <div onClick={() => setInfoModalKey(null)} className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-xl bg-white text-[#09090B] p-8 space-y-5">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#1C69D4]">{activeInfo.eyebrow}</p>
                <h3 className="text-2xl font-light mt-1">{activeInfo.title}</h3>
              </div>
              <button onClick={() => setInfoModalKey(null)} className="p-2 border border-black/15 cursor-pointer"><X className="w-4 h-4" /></button>
            </div>
            <p className="text-sm text-neutral-600 leading-relaxed">{activeInfo.summary}</p>
            <div className="grid sm:grid-cols-2 gap-3">
              {activeInfo.highlights.map((h) => (
                <div key={h.label} className="p-3.5 bg-[#F4F4F1]">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-500">{h.label}</p>
                  <p className="text-xs font-semibold mt-1">{h.value}</p>
                </div>
              ))}
            </div>
            <div className="pt-2 flex gap-3">
              <button
                onClick={() => {
                  const k = infoModalKey;
                  setInfoModalKey(null);
                  if (k === "Warranties") setServiceModalOpen(true);
                  else if (k === "Contact Us" || k === "Accident Support" || k === "Online Genius (FAQ)") {
                    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=BMW%20Enquiry:%20${encodeURIComponent(k)}`, "_blank");
                  } else if (k === "About us" || k === "BMW Group" || k === "BMW Chennai Plant") navigateTo("models");
                }}
                className="px-6 py-3 bg-[#09090B] text-white text-xs font-semibold uppercase tracking-[0.2em] cursor-pointer"
              >
                {activeInfo.cta}
              </button>
              <button onClick={() => setInfoModalKey(null)} className="px-5 py-3 border border-black/20 text-xs uppercase tracking-[0.18em] cursor-pointer">Close</button>
            </div>
          </div>
        </div>
      )}

      {serviceModalOpen && (
        <div onClick={() => setServiceModalOpen(false)} className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md bg-white text-[#09090B] p-8">
            <div className="flex justify-between items-center border-b border-black/10 pb-4 mb-5">
              <h3 className="text-xl font-light">Book Service Appointment</h3>
              <button onClick={() => setServiceModalOpen(false)} className="p-1.5 cursor-pointer"><X className="w-4 h-4" /></button>
            </div>
            {srvDone ? (
              <div className="py-6 text-center space-y-3">
                <Check className="w-7 h-7 mx-auto text-[#1C69D4]" />
                <p className="text-lg font-light">Workshop Slot Confirmed</p>
                <button onClick={() => setServiceModalOpen(false)} className="px-6 py-2.5 bg-[#09090B] text-white text-xs uppercase tracking-widest cursor-pointer">Done</button>
              </div>
            ) : (
              <form onSubmit={handleServiceSubmit} className="space-y-3.5">
                <select value={srvForm.model} onChange={(e) => setSrvForm({ ...srvForm, model: e.target.value })} className="w-full border border-black/20 px-3.5 py-2.5 text-sm">
                  {BMW_MODELS.map((m) => <option key={m.id} value={m.shortName}>{m.shortName}</option>)}
                </select>
                <input type="text" required value={srvForm.regNo} onChange={(e) => setSrvForm({ ...srvForm, regNo: e.target.value })} placeholder="Reg No (e.g. MH 10 DX 7468)" className="w-full border border-black/20 px-3.5 py-2.5 text-sm" />
                <input type="text" required value={srvForm.name} onChange={(e) => setSrvForm({ ...srvForm, name: e.target.value })} placeholder="Owner Name" className="w-full border border-black/20 px-3.5 py-2.5 text-sm" />
                <input type="tel" required value={srvForm.phone} onChange={(e) => setSrvForm({ ...srvForm, phone: e.target.value })} placeholder="Mobile Number" className="w-full border border-black/20 px-3.5 py-2.5 text-sm" />
                <input type="date" required value={srvForm.date} onChange={(e) => setSrvForm({ ...srvForm, date: e.target.value })} className="w-full border border-black/20 px-3.5 py-2.5 text-sm" />
                <button type="submit" className="w-full py-3.5 bg-[#09090B] text-white text-xs font-semibold uppercase tracking-[0.2em] cursor-pointer">Confirm Slot</button>
              </form>
            )}
          </div>
        </div>
      )}

      {configModel && (
        <div onClick={() => setConfigModel(null)} className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white text-[#09090B] p-6 sm:p-9">
            <div className="flex justify-between items-center border-b border-black/10 pb-5 mb-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#1C69D4]">BMW INDIVIDUAL ATELIER</p>
                <h3 className="text-2xl font-light mt-1">Configure {configModel.shortName}</h3>
              </div>
              <button onClick={() => setConfigModel(null)} className="p-2 border border-black/15 cursor-pointer"><X className="w-4 h-4" /></button>
            </div>

            <div className="grid md:grid-cols-12 gap-8">
              <div className="md:col-span-5 space-y-4">
                <div className="aspect-[16/10] bg-black overflow-hidden border border-black/10">
                  <SafeCarImg src={configModel.image} alt={configModel.shortName} className="w-full h-full object-cover" />
                </div>
                <div className="p-5 bg-[#F4F4F1] space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Base Price</span>
                    <span>₹{configModel.priceNum.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Options</span>
                    <span>+₹{(selectedPaint.price + selectedAlloy.price + selectedInterior.price).toLocaleString("en-IN")}</span>
                  </div>
                  <div className="pt-3 border-t border-black/10 flex justify-between items-baseline">
                    <span className="uppercase tracking-widest text-neutral-500">Configured Total</span>
                    <span className="text-xl font-semibold text-[#1C69D4]">₹{configuredTotal.toLocaleString("en-IN")}*</span>
                  </div>
                </div>
              </div>

              <div className="md:col-span-7 space-y-5">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-neutral-500 mb-2">01 · Exterior Paint</p>
                  <div className="flex flex-wrap gap-2">
                    {PAINT_OPTIONS.map((p) => (
                      <button key={p.id} onClick={() => setSelectedPaint(p)} className={`px-3 py-2 border text-xs flex items-center gap-2 cursor-pointer ${selectedPaint.id === p.id ? "border-black bg-[#F4F4F1] font-semibold" : "border-black/15"}`}>
                        <span className="w-3.5 h-3.5 rounded-full border border-black/20" style={{ backgroundColor: p.hex }} />
                        {p.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-neutral-500 mb-2">02 · Alloy Wheels</p>
                  <div className="space-y-2">
                    {ALLOY_OPTIONS.map((w) => (
                      <button key={w.id} onClick={() => setSelectedAlloy(w)} className={`w-full p-3 border text-left text-xs flex justify-between cursor-pointer ${selectedAlloy.id === w.id ? "border-black bg-[#F4F4F1] font-semibold" : "border-black/15"}`}>
                        <span>{w.name}</span>
                        <span>{w.price ? `+₹${w.price.toLocaleString("en-IN")}` : "Standard"}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-neutral-500 mb-2">03 · Upholstery</p>
                  <div className="space-y-2">
                    {INTERIOR_OPTIONS.map((u) => (
                      <button key={u.id} onClick={() => setSelectedInterior(u)} className={`w-full p-3 border text-left text-xs flex justify-between cursor-pointer ${selectedInterior.id === u.id ? "border-black bg-[#F4F4F1] font-semibold" : "border-black/15"}`}>
                        <span>{u.name}</span>
                        <span>{u.price ? `+₹${u.price.toLocaleString("en-IN")}` : "Standard"}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <button onClick={handleConfigWhatsApp} className="w-full py-3.5 bg-[#09090B] text-white text-xs font-semibold uppercase tracking-[0.22em] flex items-center justify-center gap-2 cursor-pointer">
                  <MessageCircle className="w-4 h-4" /> Save Build &amp; Send on WhatsApp <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {testDriveOpen && (
        <div onClick={() => setTestDriveOpen(false)} className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md bg-white text-[#09090B] p-8">
            <div className="flex justify-between items-center border-b border-black/10 pb-4 mb-5">
              <h3 className="text-xl font-light">Request Private Test Drive</h3>
              <button onClick={() => setTestDriveOpen(false)} className="p-1.5 cursor-pointer"><X className="w-4 h-4" /></button>
            </div>
            {tdSubmitted ? (
              <div className="py-6 text-center space-y-3">
                <Check className="w-7 h-7 mx-auto text-[#1C69D4]" />
                <p className="text-lg font-light">Request Saved &amp; Sent</p>
                <button onClick={() => setTestDriveOpen(false)} className="px-6 py-2.5 bg-[#09090B] text-white text-xs uppercase tracking-widest cursor-pointer">Close</button>
              </div>
            ) : (
              <form onSubmit={handleTestDriveSubmit} className="space-y-3.5">
                <input type="text" value={testDriveModel} onChange={(e) => setTestDriveModel(e.target.value)} className="w-full border border-black/20 px-3.5 py-2.5 text-sm" />
                <input type="text" required value={tdForm.name} onChange={(e) => setTdForm({ ...tdForm, name: e.target.value })} placeholder="Full Name" className="w-full border border-black/20 px-3.5 py-2.5 text-sm" />
                <input type="tel" required value={tdForm.phone} onChange={(e) => setTdForm({ ...tdForm, phone: e.target.value })} placeholder="Mobile Number" className="w-full border border-black/20 px-3.5 py-2.5 text-sm" />
                <div className="grid grid-cols-2 gap-3">
                  <input type="text" value={tdForm.city} onChange={(e) => setTdForm({ ...tdForm, city: e.target.value })} placeholder="City" className="w-full border border-black/20 px-3.5 py-2.5 text-sm" />
                  <input type="date" value={tdForm.date} onChange={(e) => setTdForm({ ...tdForm, date: e.target.value })} className="w-full border border-black/20 px-3.5 py-2.5 text-sm" />
                </div>
                <button type="submit" className="w-full py-3.5 bg-[#09090B] text-white text-xs font-semibold uppercase tracking-[0.2em] cursor-pointer">
                  Confirm on WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
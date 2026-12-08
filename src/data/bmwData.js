export const DRIVE_MODES = {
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

export const BMW_MODELS = [
  {
    id: "bmw-7",
    tag: "THE NEW BMW",
    badge: "7",
    name: "BMW 7 Series Sedan.",
    shortName: "BMW 7 Series",
    category: "Sedan",
    fuel: "Petrol / Diesel",
    soundType: "i6",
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

export const PAINT_OPTIONS = [
  { id: "sapphire", name: "Black Sapphire Metallic", hex: "#14161A", price: 0 },
  { id: "mineral", name: "Mineral White Metallic", hex: "#EAECEF", price: 0 },
  { id: "tanzanite", name: "BMW Individual Tanzanite Blue", hex: "#162A4C", price: 185000 },
  { id: "dravit", name: "Frozen Pure Grey Metallic", hex: "#43464B", price: 215000 },
  { id: "isle", name: "M Isle of Man Green", hex: "#144235", price: 240000 },
];

export const ALLOY_OPTIONS = [
  { id: "20-star", name: '20" M Star-Spoke Alloy Wheels (Bicolour)', price: 0 },
  { id: "21-aero", name: '21" BMW Individual Aerodynamic Alloy Wheels', price: 210000 },
  { id: "22-forged", name: '22" M Performance Forged Double-Spoke Alloys', price: 360000 },
];

export const INTERIOR_OPTIONS = [
  { id: "merino-black", name: "BMW Individual Merino Leather Black", price: 0 },
  { id: "tartufo", name: "Merino Leather Tartufo / Espresso", price: 145000 },
  { id: "smoke-white", name: "Cashmere Wool & Smoke White Leather", price: 290000 },
];

export const FOOTER_COLUMNS = [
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
/**
 * Marlowby demo content.
 * Every figure, product, producer and review on this site is illustrative.
 */

export type IconName =
  | "leaf"
  | "citrus"
  | "soup"
  | "bean"
  | "flame"
  | "cookie"
  | "wheat"
  | "fish"
  | "sparkles"
  | "droplet"
  | "nut"
  | "coffee"
  | "grape"
  | "flower";

export type Flavor = { umami: number; sweet: number; heat: number; bright: number };

export type Destination = {
  id: string;
  city: string;
  country: string;
  code: string;
  lat: number;
  lon: number;
  color: string;
  box: string;
  tagline: string;
  flight: string;
  producers: number;
  season: string;
  items: { name: string; icon: IconName }[];
  flavor: Flavor;
};

export const destinations: Destination[] = [
  {
    id: "kyoto",
    city: "Kyoto",
    country: "Japan",
    code: "KIX",
    lat: 35.01,
    lon: 135.77,
    color: "#E8789A",
    box: "Kyoto Pantry",
    tagline: "Quiet umami from tea fields and temple kitchens.",
    flight: "13h 50m",
    producers: 6,
    season: "Spring",
    items: [
      { name: "Uji ceremonial matcha", icon: "leaf" },
      { name: "Yuzu kosho paste", icon: "citrus" },
      { name: "Shiitake dashi pearls", icon: "soup" },
      { name: "Kuromame bean sweets", icon: "bean" },
    ],
    flavor: { umami: 92, sweet: 48, heat: 34, bright: 70 },
  },
  {
    id: "oaxaca",
    city: "Oaxaca",
    country: "Mexico",
    code: "OAX",
    lat: 17.07,
    lon: -96.73,
    color: "#EE7A4C",
    box: "Oaxaca Market",
    tagline: "Smoke, cacao and seven kinds of mole.",
    flight: "5h 10m",
    producers: 5,
    season: "Autumn",
    items: [
      { name: "Mole negro paste", icon: "flame" },
      { name: "Stone-ground cacao", icon: "cookie" },
      { name: "Chile pasilla flakes", icon: "sparkles" },
      { name: "Blue-corn tostadas", icon: "wheat" },
    ],
    flavor: { umami: 70, sweet: 55, heat: 84, bright: 40 },
  },
  {
    id: "amalfi",
    city: "Amalfi",
    country: "Italy",
    code: "NAP",
    lat: 40.63,
    lon: 14.6,
    color: "#E9B42F",
    box: "Amalfi Coast",
    tagline: "Sun-cured lemons and slow Sunday lunches.",
    flight: "9h 05m",
    producers: 7,
    season: "Summer",
    items: [
      { name: "Sfusato lemon marmalade", icon: "citrus" },
      { name: "Colatura di alici", icon: "fish" },
      { name: "Bronze-cut paccheri", icon: "wheat" },
      { name: "Almond-lemon biscotti", icon: "cookie" },
    ],
    flavor: { umami: 60, sweet: 62, heat: 20, bright: 95 },
  },
  {
    id: "marrakech",
    city: "Marrakech",
    country: "Morocco",
    code: "RAK",
    lat: 31.63,
    lon: -7.99,
    color: "#D98443",
    box: "Marrakech Souk",
    tagline: "Warm spice and slow-cooked sweetness.",
    flight: "7h 30m",
    producers: 5,
    season: "Winter",
    items: [
      { name: "Ras el hanout", icon: "sparkles" },
      { name: "Preserved beldi lemons", icon: "citrus" },
      { name: "Cold-pressed argan oil", icon: "droplet" },
      { name: "Medjool dates", icon: "nut" },
    ],
    flavor: { umami: 55, sweet: 74, heat: 62, bright: 58 },
  },
  {
    id: "kerala",
    city: "Kerala",
    country: "India",
    code: "COK",
    lat: 9.93,
    lon: 76.27,
    color: "#3FA672",
    box: "Kerala Spice Route",
    tagline: "Pepper vines, coconut groves and monsoon air.",
    flight: "17h 20m",
    producers: 8,
    season: "Monsoon",
    items: [
      { name: "Tellicherry black pepper", icon: "sparkles" },
      { name: "Green cardamom pods", icon: "leaf" },
      { name: "Coconut jaggery", icon: "cookie" },
      { name: "Banana-leaf chai blend", icon: "coffee" },
    ],
    flavor: { umami: 50, sweet: 60, heat: 88, bright: 52 },
  },
  {
    id: "cusco",
    city: "Cusco",
    country: "Peru",
    code: "CUZ",
    lat: -13.53,
    lon: -71.97,
    color: "#8E62D9",
    box: "Andean Highlands",
    tagline: "Purple corn, golden chiles and high-altitude grains.",
    flight: "8h 45m",
    producers: 4,
    season: "Harvest",
    items: [
      { name: "Ají amarillo paste", icon: "flame" },
      { name: "Tricolor quinoa", icon: "wheat" },
      { name: "Purple-corn chicha mix", icon: "grape" },
      { name: "Urubamba cacao nibs", icon: "bean" },
    ],
    flavor: { umami: 58, sweet: 50, heat: 72, bright: 66 },
  },
  {
    id: "crete",
    city: "Crete",
    country: "Greece",
    code: "HER",
    lat: 35.34,
    lon: 25.14,
    color: "#3F86DB",
    box: "Cretan Table",
    tagline: "Wild thyme, olive groves and island honey.",
    flight: "10h 15m",
    producers: 6,
    season: "Early summer",
    items: [
      { name: "Early-harvest olive oil", icon: "droplet" },
      { name: "Wild thyme honey", icon: "flower" },
      { name: "Barley dakos rusks", icon: "wheat" },
      { name: "Malotira mountain tea", icon: "leaf" },
    ],
    flavor: { umami: 52, sweet: 66, heat: 18, bright: 76 },
  },
  {
    id: "hoian",
    city: "Hoi An",
    country: "Vietnam",
    code: "DAD",
    lat: 15.88,
    lon: 108.33,
    color: "#22A99A",
    box: "Hoi An Kitchen",
    tagline: "Lanterns, lemongrass and long-simmered broth.",
    flight: "19h 30m",
    producers: 5,
    season: "Dry season",
    items: [
      { name: "First-press fish sauce", icon: "fish" },
      { name: "Robusta phin coffee", icon: "coffee" },
      { name: "Star anise & cassia", icon: "sparkles" },
      { name: "Lemongrass chili crisp", icon: "flame" },
    ],
    flavor: { umami: 88, sweet: 40, heat: 66, bright: 78 },
  },
];

/** Where every route lands before the last mile. Illustrative. */
export const hub = { label: "MBY Hub", lat: 40.64, lon: -73.78 };

export const marqueeCities = [
  "Kyoto",
  "Oaxaca",
  "Amalfi",
  "Marrakech",
  "Kerala",
  "Cusco",
  "Crete",
  "Hoi An",
  "Tbilisi",
  "Lisbon",
  "Seoul",
  "Istanbul",
  "Cape Town",
  "Bangkok",
  "Lima",
  "Copenhagen",
];

export const stats = [
  { value: 64, decimals: 0, suffix: "", label: "Countries on our route map" },
  { value: 2.4, decimals: 1, suffix: "M", label: "Boxes landed at doorsteps" },
  { value: 1200, decimals: 0, suffix: "+", label: "Small producers paid upfront" },
  { value: 72, decimals: 0, suffix: "h", label: "Average harvest-to-door time" },
];

/** Boxes delivered per month, in thousands. Illustrative. */
export const growth = [118, 131, 127, 149, 162, 158, 181, 197, 214, 209, 236, 262];

export const steps = [
  {
    title: "Pick your route",
    text: "Choose a box size and how often you fly. Skip, pause or switch whenever you like.",
    icon: "compass",
  },
  {
    title: "We source at origin",
    text: "Our scouts work directly with small producers and pay fair prices up front.",
    icon: "handshake",
  },
  {
    title: "Flown, never shipped",
    text: "Packed in compostable cold-chain liners and airborne within 72 hours of harvest.",
    icon: "plane",
  },
  {
    title: "Unbox the world",
    text: "Cook with recipes from local chefs and meet the people behind every jar.",
    icon: "package",
  },
] as const;

export type BillingId = "monthly" | "sixmonth" | "annual";
export type PlanId = "taster" | "explorer" | "voyager";

export const billing: { id: BillingId; label: string; months: number; discount: number }[] = [
  { id: "monthly", label: "Monthly", months: 1, discount: 0 },
  { id: "sixmonth", label: "6 months", months: 6, discount: 0.1 },
  { id: "annual", label: "Annual", months: 12, discount: 0.2 },
];

export const plans: {
  id: PlanId;
  name: string;
  price: number;
  goods: string;
  blurb: string;
  features: string[];
  popular?: boolean;
}[] = [
  {
    id: "taster",
    name: "Taster",
    price: 39,
    goods: "4 goods",
    blurb: "A first flight for curious cooks.",
    features: ["4 small-batch goods", "1 chef recipe card", "Producer postcard"],
  },
  {
    id: "explorer",
    name: "Explorer",
    price: 59,
    goods: "7 goods",
    blurb: "Our most-loved way to travel by taste.",
    features: ["7 small-batch goods", "3 chef recipe cards", "Producer postcards", "Regional playlist"],
    popular: true,
  },
  {
    id: "voyager",
    name: "Voyager",
    price: 89,
    goods: "10 goods",
    blurb: "First class, with rare reserve finds.",
    features: [
      "10 goods, incl. 1 reserve item",
      "5 chef recipe cards",
      "Live cook-along each month",
      "Priority on limited drops",
    ],
  },
];

export const preferences = ["Vegetarian", "Gluten-free", "Nut-free", "Extra heat", "Sweet tooth"];

export const testimonials = [
  { name: "Priya N.", city: "Austin", box: "Kerala Spice Route", quote: "The pepper alone ruined supermarket pepper for me forever. In the best way." },
  { name: "Tom W.", city: "Leeds", box: "Amalfi Coast", quote: "Opening it felt like a holiday. The marmalade didn't last the weekend." },
  { name: "Ama O.", city: "Toronto", box: "Oaxaca Market", quote: "The mole recipe card is now a family tradition. My kids ask for 'the airplane box'." },
  { name: "Lucas M.", city: "Lyon", box: "Kyoto Pantry", quote: "Beautifully packed, nothing wasted, and the matcha was greener than anything I've bought." },
  { name: "Hannah K.", city: "Melbourne", box: "Cretan Table", quote: "You can taste the hillside in that thyme honey. I'm a subscriber for life." },
  { name: "Diego R.", city: "Chicago", box: "Andean Highlands", quote: "It arrived cold, fast and with a postcard from the farmer. Genuinely moving." },
  { name: "Mei L.", city: "Vancouver", box: "Hoi An Kitchen", quote: "The chili crisp is dangerous. The playlist made dinner feel like a trip." },
  { name: "Sara B.", city: "Copenhagen", box: "Marrakech Souk", quote: "Every month feels like a little passport stamp arriving at the door." },
];

export const faqs = [
  {
    q: "Where does each box fly from?",
    a: "Every month we feature one region. Our scouts partner directly with small producers there, and your box is packed at origin before it's flown to our hub and then on to your door.",
  },
  {
    q: "How fresh is the food when it arrives?",
    a: "Most goods are harvested or made within days of departure. Boxes travel in compostable cold-chain liners that hold 2–6°C, and average 72 hours from origin to doorstep.",
  },
  {
    q: "Can I skip, pause or cancel?",
    a: "Anytime, in two taps. Skip a destination you've already tried, pause for travel, or cancel without calling anyone. Prepaid plans can be paused too.",
  },
  {
    q: "Can you work around dietary needs?",
    a: "Yes. Tell us about vegetarian, gluten-free, nut-free or heat preferences and we'll swap items to suit. Every product lists full ingredients and allergens.",
  },
  {
    q: "Isn't flying food bad for the planet?",
    a: "We consolidate boxes into shared cargo space on existing passenger routes, balance every flight's emissions, and use packaging that's 100% compostable or recyclable.",
  },
  {
    q: "Where do you deliver?",
    a: "We currently land in the US, Canada, the UK, the EU and Australia, with more routes opening each season.",
  },
];

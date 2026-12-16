/**
 * Marlowby demo content: "Explore your city, one box at a time."
 * Marlowby is a pre-launch subscription box featuring local products, small businesses and cultural
 * experiences from a different U.S. city every month. Every business, figure and review here is
 * fictional and illustrative.
 */

export type IconName =
  | "leaf"
  | "citrus"
  | "bean"
  | "flame"
  | "cookie"
  | "wheat"
  | "sparkles"
  | "droplet"
  | "nut"
  | "coffee"
  | "grape"
  | "flower"
  | "music"
  | "map"
  | "palette"
  | "ticket"
  | "gem"
  | "shell";

/** Share of each box by kind of item, in percent (sums to 100). */
export type BoxMix = { pantry: number; handmade: number; culture: number };

export type Destination = {
  id: string;
  city: string;
  state: string;
  code: string;
  lat: number;
  lon: number;
  color: string;
  box: string;
  tagline: string;
  /** Box number on the 2027 launch route. */
  number: number;
  ships: string;
  makers: number;
  items: { name: string; icon: IconName }[];
  experience: { name: string; icon: IconName };
  businesses: { name: string; kind: string }[];
  mix: BoxMix;
};

export const destinations: Destination[] = [
  {
    id: "new-york",
    city: "New York City",
    state: "New York",
    code: "JFK",
    lat: 40.71,
    lon: -74.01,
    color: "#22A99A",
    box: "Big Apple",
    tagline: "Bagels, street food and five boroughs full of makers.",
    number: 1,
    ships: "May 2027",
    makers: 7,
    items: [
      { name: "Everything bagel seasoning", icon: "wheat" },
      { name: "Small-batch hot honey", icon: "droplet" },
      { name: "Black and white cookies", icon: "cookie" },
      { name: "Screen-printed city tote", icon: "palette" },
    ],
    experience: { name: "Brooklyn street art walk map", icon: "map" },
    businesses: [
      { name: "Five Borough Bagel Co.", kind: "Bagel bakery, Lower East Side" },
      { name: "Stoop and Stitch", kind: "Tote makers, Bushwick" },
    ],
    mix: { pantry: 50, handmade: 30, culture: 20 },
  },
  {
    id: "seattle",
    city: "Seattle",
    state: "Washington",
    code: "SEA",
    lat: 47.61,
    lon: -122.33,
    color: "#3F86DB",
    box: "Emerald City",
    tagline: "Coffee roasters, market stalls and evergreen views of the Sound.",
    number: 2,
    ships: "June 2027",
    makers: 6,
    items: [
      { name: "Small-batch espresso beans", icon: "coffee" },
      { name: "Wild blackberry jam", icon: "grape" },
      { name: "Smoked sea salt", icon: "droplet" },
      { name: "Hand-thrown coffee mug", icon: "palette" },
    ],
    experience: { name: "Waterfront market tasting map", icon: "map" },
    businesses: [
      { name: "Rainfall Roasting Co.", kind: "Coffee roasters, Capitol Hill" },
      { name: "Salish Sea Pottery", kind: "Ceramic studio, Ballard" },
    ],
    mix: { pantry: 55, handmade: 30, culture: 15 },
  },
  {
    id: "nashville",
    city: "Nashville",
    state: "Tennessee",
    code: "BNA",
    lat: 36.16,
    lon: -86.78,
    color: "#E9A92F",
    box: "Music City",
    tagline: "Hot chicken spice, honky-tonk records and songs written on Broadway.",
    number: 3,
    ships: "July 2027",
    makers: 6,
    items: [
      { name: "Hot chicken spice blend", icon: "flame" },
      { name: "Tennessee sorghum syrup", icon: "droplet" },
      { name: "Stone-ground grits", icon: "wheat" },
      { name: "Local-band vinyl single", icon: "music" },
    ],
    experience: { name: "Songwriter night ticket voucher", icon: "ticket" },
    businesses: [
      { name: "Cumberland Pepper Co.", kind: "Spice blender, East Nashville" },
      { name: "Low Lantern Records", kind: "Indie record label, 12South" },
    ],
    mix: { pantry: 45, handmade: 25, culture: 30 },
  },
  {
    id: "honolulu",
    city: "Honolulu",
    state: "Hawaii",
    code: "HNL",
    lat: 21.31,
    lon: -157.86,
    color: "#E8789A",
    box: "Island Aloha",
    tagline: "Island coffee, tropical fruit and the aloha spirit of Oahu.",
    number: 4,
    ships: "August 2027",
    makers: 5,
    items: [
      { name: "Hawaii-grown coffee", icon: "coffee" },
      { name: "Passion fruit butter", icon: "citrus" },
      { name: "Macadamia nut brittle", icon: "nut" },
      { name: "Hand-printed tea towel", icon: "palette" },
    ],
    experience: { name: "Beginner ukulele video lesson", icon: "music" },
    businesses: [
      { name: "Makana Fruit Kitchen", kind: "Fruit butters, Kaimuki" },
      { name: "Ohana Print Studio", kind: "Textile printers, Kakaako" },
    ],
    mix: { pantry: 55, handmade: 30, culture: 15 },
  },
  {
    id: "boston",
    city: "Boston",
    state: "Massachusetts",
    code: "BOS",
    lat: 42.36,
    lon: -71.06,
    color: "#E8644A",
    box: "Harbor and History",
    tagline: "Chowder, cobblestones and the city where American history began.",
    number: 5,
    ships: "September 2027",
    makers: 6,
    items: [
      { name: "New England chowder mix", icon: "wheat" },
      { name: "Cranberry relish", icon: "grape" },
      { name: "Boston cream fudge", icon: "cookie" },
      { name: "Freedom Trail enamel pin", icon: "gem" },
    ],
    experience: { name: "Freedom Trail walking guide", icon: "map" },
    businesses: [
      { name: "Old Harbor Provisions", kind: "Chowder kitchen, North End" },
      { name: "Back Bay Fudge Kitchen", kind: "Candy makers, Back Bay" },
    ],
    mix: { pantry: 55, handmade: 20, culture: 25 },
  },
  {
    id: "austin",
    city: "Austin",
    state: "Texas",
    code: "AUS",
    lat: 30.27,
    lon: -97.74,
    color: "#D9783F",
    box: "Hill Country",
    tagline: "Breakfast tacos, barbecue rubs and live music every night of the week.",
    number: 6,
    ships: "October 2027",
    makers: 6,
    items: [
      { name: "Brisket barbecue rub", icon: "flame" },
      { name: "Roasted salsa verde", icon: "leaf" },
      { name: "Texas pecan brittle", icon: "nut" },
      { name: "Local gig poster print", icon: "palette" },
    ],
    experience: { name: "Live music venue guide", icon: "music" },
    businesses: [
      { name: "Barton Creek Rub Co.", kind: "Barbecue rubs, East Austin" },
      { name: "South Congress Print Shop", kind: "Poster studio, South Congress" },
    ],
    mix: { pantry: 50, handmade: 25, culture: 25 },
  },
  {
    id: "las-vegas",
    city: "Las Vegas",
    state: "Nevada",
    code: "LAS",
    lat: 36.17,
    lon: -115.14,
    color: "#D9469E",
    box: "Neon Nights",
    tagline: "Desert sunsets, neon lights and kitchens that never close.",
    number: 7,
    ships: "November 2027",
    makers: 5,
    items: [
      { name: "Chili-lime desert seasoning", icon: "flame" },
      { name: "Prickly pear candy", icon: "cookie" },
      { name: "Mojave wildflower honey", icon: "droplet" },
      { name: "Mini neon sign night light", icon: "sparkles" },
    ],
    experience: { name: "Downtown neon walking map", icon: "map" },
    businesses: [
      { name: "Mojave Bloom Honey", kind: "Beekeepers, Henderson" },
      { name: "Fremont Glow Works", kind: "Neon artists, Arts District" },
    ],
    mix: { pantry: 45, handmade: 30, culture: 25 },
  },
  {
    id: "new-orleans",
    city: "New Orleans",
    state: "Louisiana",
    code: "MSY",
    lat: 29.95,
    lon: -90.07,
    color: "#8E62D9",
    box: "Crescent City",
    tagline: "Chicory coffee, Creole spice and jazz on every corner.",
    number: 8,
    ships: "December 2027",
    makers: 6,
    items: [
      { name: "Chicory coffee blend", icon: "coffee" },
      { name: "Creole seasoning", icon: "flame" },
      { name: "Beignet mix", icon: "wheat" },
      { name: "Brass band vinyl single", icon: "music" },
    ],
    experience: { name: "French Quarter jazz playlist", icon: "music" },
    businesses: [
      { name: "Bayou Bean Roasters", kind: "Coffee roasters, Bywater" },
      { name: "Second Line Spice Co.", kind: "Spice blenders, Treme" },
    ],
    mix: { pantry: 55, handmade: 15, culture: 30 },
  },
];

/** Marlowby headquarters, where every route is planned. Illustrative. */
export const hub = { label: "Marlowby HQ", lat: 39.1, lon: -94.58 };

export const marqueeCities = [
  "New York City",
  "Seattle",
  "Nashville",
  "Honolulu",
  "Boston",
  "Austin",
  "Las Vegas",
  "New Orleans",
  "Chicago",
  "San Francisco",
  "Denver",
  "Miami",
  "Portland",
  "Charleston",
  "Santa Fe",
  "Detroit",
];

export const stats = [
  { value: 8, decimals: 0, suffix: "", label: "Cities on our 2027 launch route" },
  { value: 120, decimals: 0, suffix: "+", label: "Local small businesses signed up" },
  { value: 12.4, decimals: 1, suffix: "K", label: "Explorers on the waitlist" },
  { value: 70, decimals: 0, suffix: "%", label: "Of every box's cost paid to local makers" },
];

/** Waitlist sign-ups in 2026, running total in thousands. Illustrative. */
export const growth = [0.4, 0.9, 1.6, 2.3, 3.1, 4.2, 5.3, 6.4, 7.8, 9.1, 10.7, 12.4];

export const steps = [
  {
    title: "Pick your plan",
    text: "Choose a box size and how often you explore. Skip, pause or switch whenever you like.",
    icon: "compass",
  },
  {
    title: "We scout the city",
    text: "Local scouts find independent makers, shops and artists, and pay them upfront for every item.",
    icon: "handshake",
  },
  {
    title: "Packed and on its way",
    text: "Every box ships free to all 50 states in recyclable, compostable packaging.",
    icon: "plane",
  },
  {
    title: "Unbox the city",
    text: "Taste it, use it, explore it, and meet the people behind every product.",
    icon: "package",
  },
] as const;

export type BillingId = "monthly" | "sixmonth" | "annual";
export type PlanId = "taster" | "explorer" | "voyager";

/** Longer plans keep the same price per box and add free boxes instead of a discount. */
export const billing: { id: BillingId; label: string; months: number; free: number }[] = [
  { id: "monthly", label: "Monthly", months: 1, free: 0 },
  { id: "sixmonth", label: "6 months", months: 6, free: 1 },
  { id: "annual", label: "12 months", months: 12, free: 2 },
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
    price: 29,
    goods: "4 items",
    blurb: "A first look at a new city.",
    features: ["4 local items", "Maker story cards", "City postcard"],
  },
  {
    id: "explorer",
    name: "Explorer",
    price: 49,
    goods: "7 items",
    blurb: "Our most popular way to explore.",
    features: ["7 local items", "Maker story cards", "Local experience guide", "City playlist"],
    popular: true,
  },
  {
    id: "voyager",
    name: "Voyager",
    price: 79,
    goods: "10 items",
    blurb: "The full city experience.",
    features: [
      "10 items, incl. 1 handmade piece",
      "Local experience guide",
      "Live meet-the-maker video call",
      "Early access to limited drops",
    ],
  },
];

export const preferences = ["Vegetarian", "Gluten-free", "Nut-free", "Extra spicy", "Sweet tooth"];

export const testimonials = [
  { name: "Priya N.", city: "Austin, TX", box: "Big Apple", quote: "The everything bagel seasoning is on everything now. I felt like I'd spent a weekend in New York." },
  { name: "Tom W.", city: "Denver, CO", box: "Emerald City", quote: "That blackberry jam didn't last the weekend, and the coffee beans were the best I've had all year." },
  { name: "Ama O.", city: "Columbus, OH", box: "Music City", quote: "My kids play the vinyl single every night. We're planning a real trip to Nashville now." },
  { name: "Lucas M.", city: "Portland, OR", box: "Hill Country", quote: "Beautifully packed, nothing wasted, and every item came with a card about the person who made it." },
  { name: "Hannah K.", city: "Atlanta, GA", box: "Harbor and History", quote: "We made the chowder on a rainy Sunday and read the Freedom Trail guide at dinner. Perfect." },
  { name: "Diego R.", city: "Phoenix, AZ", box: "Neon Nights", quote: "The neon night light is the coolest thing on my desk, and the prickly pear candy was gone in a day." },
  { name: "Mei L.", city: "San Diego, CA", box: "Island Aloha", quote: "The passion fruit butter is dangerous. The ukulele lesson made it a family night." },
  { name: "Sara B.", city: "Minneapolis, MN", box: "Crescent City", quote: "Every box feels like a little stamp in an American passport arriving at the door." },
];

export const faqs = [
  {
    q: "When does Marlowby launch?",
    a: "Our first box, Big Apple from New York City, ships in May 2027. Join the waitlist to save your spot and get your first box free.",
  },
  {
    q: "What's inside each box?",
    a: "Four to ten items from one U.S. city: local foods, handmade goods from independent shops, and a cultural experience such as a walking guide, playlist or event voucher. Every item comes with a card about the business that made it.",
  },
  {
    q: "How do you choose the cities and businesses?",
    a: "Our scouts spend time in each city and work only with locally owned businesses with fewer than 50 employees. We buy every product upfront at the maker's own price.",
  },
  {
    q: "Can I skip, pause or cancel?",
    a: "Anytime, in two taps. Skip a city you already know, pause while you travel, or cancel without calling anyone. Prepaid plans can be paused too.",
  },
  {
    q: "Can you work around dietary needs?",
    a: "Yes. Tell us about vegetarian, gluten-free, nut-free or spice preferences and we'll swap items to suit. Every food item lists full ingredients and allergens.",
  },
  {
    q: "Where do you deliver?",
    a: "We ship to all 50 U.S. states, and shipping is free on every plan.",
  },
];

/** What Marlowby stands for: shown in the About section. */
export const pillars = [
  {
    icon: "coins",
    title: "Makers paid first",
    text: "We buy every product upfront at the maker's own price. No consignment and no waiting to be paid.",
  },
  {
    icon: "store",
    title: "Small and independent only",
    text: "Every business we feature is locally owned and has fewer than 50 employees.",
  },
  {
    icon: "heart",
    title: "1% back to the neighborhood",
    text: "1% of every box funds a community grant in that month's city, chosen by the makers themselves.",
  },
  {
    icon: "recycle",
    title: "Low-waste by design",
    text: "Recyclable boxes, compostable padding and shipping grouped to cut down on trips.",
  },
] as const;

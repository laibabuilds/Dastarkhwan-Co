import { BranchLocation, KitchenStation } from '../types';
import { BRAND_IMAGES } from './images';

export const FLAGSHIP_LOCATION = {
  name: 'Gulberg III Flagship',
  corridor: 'MM Alam Road, Gulberg III',
  address: '42-C Block K, Off MM Alam Road, Gulberg III, Lahore',
  hours: 'Daily · 12:30 PM – 11:30 PM (Rooftop open late weekends)',
  phone: '+92 42 3575 0104',
  parking: 'Complimentary valet parking for 45 vehicles at our copper entrance',
  dressCode: 'Smart Casual',
  mapsUrl: 'https://maps.google.com/?q=MM+Alam+Road+Gulberg+III+Lahore',
  whatsappUrl:
    'https://wa.me/924235750104?text=Hello%20Dastarkhwan%20%26%20Co.%20%E2%80%94%20Gulberg%20III%20Inquiry',
} as const;

export const LAHORE_BRANCHES: BranchLocation[] = [
  {
    id: 'gulberg',
    name: FLAGSHIP_LOCATION.name,
    district: 'MM Alam Road Corridor',
    address: FLAGSHIP_LOCATION.address,
    hours: FLAGSHIP_LOCATION.hours,
    phone: FLAGSHIP_LOCATION.phone,
    parking: 'Complimentary valet parking for 45 vehicles',
    seating: '140 seats · Rooftop, Courtyard & Chef Counter',
    features: ['Rooftop Lounge', 'Live Kitchen Lab', 'Private Family Booths', 'Cold Brew Bar'],
    image: BRAND_IMAGES.rooftop,
    mapCoords: { x: 58, y: 44 },
  },
  {
    id: 'johar-town',
    name: 'Johar Town Hearth',
    district: 'Block G Boulevard',
    address: 'Demo Address: Plot 118, Main Boulevard, Block G, Johar Town, Lahore',
    hours: 'Daily · 12:30 PM – 1:00 AM',
    phone: '+92 42 3530 0219 (Demo)',
    parking: 'Dedicated lot & family drop-off bay',
    seating: '115 seats · Courtyard & Family Halls',
    features: ['Express Takeaway Window', 'Smash Grill Counter', 'Kids-Friendly Booths', 'Prayer Room'],
    image: BRAND_IMAGES.heroFeast,
    mapCoords: { x: 32, y: 72 },
  },
  {
    id: 'dha-5',
    name: 'DHA Phase 5 Pavilion',
    district: 'CCA Terrace',
    address: 'Demo Address: 17-CCA Commercial Sector, Phase 5, DHA, Lahore',
    hours: 'Daily · 1:00 PM – 1:30 AM',
    phone: '+92 42 3718 0442 (Demo)',
    parking: 'Basement & curbside valet available',
    seating: '160 seats · Heated Terrace & Private Dining',
    features: ['Heated Rooftop', 'Daawat Dining Room', 'Dedicated Dessert Bar', 'Wheelchair Ramp'],
    image: BRAND_IMAGES.handiBbq,
    mapCoords: { x: 79, y: 66 },
  },
  {
    id: 'mall-road',
    name: 'Mall Road Heritage House',
    district: 'Near Lawrence Gardens',
    address: 'Demo Address: 9 Shahrah-e-Quaid-e-Azam, Opposite Bagh-e-Jinnah, Lahore',
    hours: 'Tue–Sun · 5:00 PM – 12:30 AM (Weekend Brunch 10:00 AM)',
    phone: '+92 42 3636 0881 (Demo)',
    parking: 'Secure courtyard parking (28 vehicles)',
    seating: '95 seats · Restored Colonial Courtyard',
    features: ['Heritage Brick Courtyard', 'Weekend Halwa Puri', 'Evening Acoustic Sets', 'Brass Samovar Tea'],
    image: BRAND_IMAGES.beverages,
    mapCoords: { x: 46, y: 24 },
  },
];

export const INITIAL_KITCHEN_STATIONS: KitchenStation[] = [
  {
    id: 'dough-proofing',
    name: 'Dough Proofing Chamber',
    activity: 'Cold-fermenting brioche & flaky lacha paratha dough',
    chefLead: 'Ustad Tariq Mahmood',
    batchCode: 'BATCH-DP-09',
    remainingSeconds: 1845,
    totalSeconds: 3600,
    freshnessScore: '98%',
    freshnessStatus: 'Resting & Infusing',
    temperature: '26.5°C / 72% RH',
    qualityChecks: [
      { label: 'Hydration ratio checked (64%)', verified: true },
      { label: 'Elasticity window-pane test passed', verified: true },
      { label: 'Final resting seal intact', verified: true },
    ],
    notes: '12-hour slow fermentation builds blistered sourdough aroma without heavy yeast taste.',
    image: BRAND_IMAGES.heroFeast,
  },
  {
    id: 'chicken-marination',
    name: 'Chilled Marination Vault',
    activity: 'Hung-yogurt, saffron & green papaya tenderization',
    chefLead: 'Chef Ayesha Siddiqui',
    batchCode: 'BATCH-CM-14',
    remainingSeconds: 2610,
    totalSeconds: 5400,
    freshnessScore: '99%',
    freshnessStatus: 'Peak Freshness',
    temperature: '3.2°C Chilled',
    qualityChecks: [
      { label: 'Core chiller temperature logged', verified: true },
      { label: 'Freshly ground ginger-garlic added', verified: true },
      { label: 'Zero synthetic food coloring', verified: true },
    ],
    notes: 'Separate stainless vessels hold Malai Boti, Tikka, and Buttermilk thighs for 16–24 hours.',
    image: BRAND_IMAGES.handiBbq,
  },
  {
    id: 'spice-roasting',
    name: 'Copper Spice Roastery',
    activity: 'Dry-toasting whole cumin, star anise & Kashmiri chili',
    chefLead: 'Chef Bilal Qureshi',
    batchCode: 'BATCH-SR-04',
    remainingSeconds: 412,
    totalSeconds: 900,
    freshnessScore: '100%',
    freshnessStatus: 'Final Tempering',
    temperature: '138°C Cast Pan',
    qualityChecks: [
      { label: 'Whole-seed provenance verified', verified: true },
      { label: 'Moisture roasted below 6%', verified: true },
      { label: 'Stone-milled before evening service', verified: false },
    ],
    notes: 'All garam masala and chaat blends are toasted daily in small copper pans to lock essential oils.',
    image: BRAND_IMAGES.biryani,
  },
  {
    id: 'sauce-lab',
    name: 'Fresh Sauce & Aioli Lab',
    activity: 'Emulsifying roasted copper aioli & mint-chili chutney',
    chefLead: 'Chef Sana Farooq',
    batchCode: 'BATCH-SL-21',
    remainingSeconds: 780,
    totalSeconds: 1800,
    freshnessScore: '97%',
    freshnessStatus: 'In Progress',
    temperature: '5.0°C Cold Table',
    qualityChecks: [
      { label: 'Tamarind reduction Brix checked', verified: true },
      { label: 'Herb brightness taste approved', verified: true },
      { label: 'Chilled squeeze-bottle batch stamped', verified: true },
    ],
    notes: 'Sauces never sit past one dinner cycle. Fresh mint is hand-picked and ground on stone sil-batta.',
    image: BRAND_IMAGES.smashBurger,
  },
  {
    id: 'cold-brew',
    name: 'Beverage & Cold Brew Station',
    activity: '18-hour cardamom arabica steep & saffron chai samovar',
    chefLead: 'Barista Hamza Rehman',
    batchCode: 'BATCH-CB-07',
    remainingSeconds: 3290,
    totalSeconds: 7200,
    freshnessScore: '99%',
    freshnessStatus: 'Resting & Infusing',
    temperature: '4.1°C Steep / 76°C Chai',
    qualityChecks: [
      { label: 'Filtered water TDS calibrated', verified: true },
      { label: 'Whole green cardamom pods cracked fresh', verified: true },
      { label: 'Kashmiri tea natural aeration complete', verified: true },
    ],
    notes: 'Slow cold extraction removes bitterness while highlighting honeyed chocolate and cardamom notes.',
    image: BRAND_IMAGES.beverages,
  },
];

export const AMBIENCE_ZONES = [
  {
    id: 'rooftop',
    name: 'The Copper Rooftop',
    subtitle: 'Open-air dining under twilight lanterns',
    capacity: '48 Guests',
    bestFor: 'Sunset dinners, anniversaries & late-night chai',
    description:
      'Perched above the warm hum of Lahore with arched terracotta planters, fragrant jasmine vines, and hand-hammered copper pendants that cast golden ripples across walnut tables.',
    highlights: ['Panoramic evening skyline view', 'Warm misted heaters in winter', 'Curated live acoustic sessions Fri–Sun'],
    image: BRAND_IMAGES.rooftop,
  },
  {
    id: 'courtyard',
    name: 'The Heritage Courtyard',
    subtitle: 'Brick arches, citrus trees & gentle fountains',
    capacity: '42 Guests',
    bestFor: 'Relaxed family evenings & weekend brunch',
    description:
      'Inspired by the quiet havelis of Old Lahore. Red brick pavers, soft linen canopies, and bubbling basalt water basins keep evenings serene even in warm summer months.',
    highlights: ['Shaded jasmine pergola', 'Natural cross-breeze acoustics', 'Private corner seating near fountain'],
    image: BRAND_IMAGES.heroFeast,
  },
  {
    id: 'family-booths',
    name: 'Private Family Booths',
    subtitle: 'Generous velvet & walnut alcoves',
    capacity: '6–10 Guests per booth',
    bestFor: 'Multi-generational daawats & birthday feasts',
    description:
      'Wide circular tables built expressly for passing heavy copper handis and brass platters without crowding. Soft acoustic drapery ensures easy conversation.',
    highlights: ['Discreet brass call chime', 'Space for baby chairs & elderly ease', 'Custom group platter pacing'],
    image: BRAND_IMAGES.handiBbq,
  },
  {
    id: 'chef-counter',
    name: 'The Chef’s Hearth Counter',
    subtitle: 'Front-row theatre beside embers & cast iron',
    capacity: '10 Seats',
    bestFor: 'Curious diners, solo explorers & food lovers',
    description:
      'Pull up a leather stool opposite our hammered copper karahi burners and 240°C smash griddle. Watch dough laminated, spices tempered, and cold brew poured inches away.',
    highlights: ['Complimentary spice-tasting flight', 'Direct chat with station chefs', 'First-look tasting menu specials'],
    image: BRAND_IMAGES.beverages,
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Zainab & Omar Malik',
    role: 'Regular Guests · Gulberg III',
    quote:
      'We booked the Copper Rooftop for our parents’ anniversary and ordered both the Mutton Karahi and two Old Lahore Smash burgers for the teenagers. Every single plate felt genuinely cared for.',
    dishOrdered: 'Old Lahore Feast for Two',
  },
  {
    id: 't2',
    name: 'Dr. Kamran Haider',
    role: 'Architect · DHA Phase 5',
    quote:
      'Rare to find a Lahore restaurant that respects heritage brick and warm silence as much as flavor. The Royal Saffron Dum Biryani arrived steaming and fragrant, never oily.',
    dishOrdered: 'Royal Saffron Mutton Dum Biryani',
  },
  {
    id: 't3',
    name: 'Mahnoor Raza',
    role: 'Food Photographer · Johar Town',
    quote:
      'The Iced Cardamom Cold Brew and Smoky Karahi Fries are dangerously addictive. It feels like the meeting point between an old family kitchen and a crisp modern studio.',
    dishOrdered: 'Iced Cardamom Cold Brew',
  },
];

export const CHEFS = [
  {
    name: 'Ustad Tariq Mahmood',
    role: 'Executive Hearth Master',
    experience: '26 years across Old Lahore & Peshawar kitchens',
    bio: 'Keeper of our copper handi reductions, bone-broth yakhni, and slow coal-sealed biryani degs.',
    specialty: 'Lahori Mutton Karahi & Dum Biryani',
  },
  {
    name: 'Chef Ayesha Siddiqui',
    role: 'Culinary Director & R&D',
    experience: 'Trained in Lahore & London modern brasseries',
    bio: 'Leads the balance between heritage spice roasting and crisp contemporary fast-food precision.',
    specialty: 'Old Lahore Copper Smash & Spice Roastery',
  },
  {
    name: 'Barista Hamza Rehman',
    role: 'Head of Beverage Lab',
    experience: '9 years in specialty coffee & botanical infusions',
    bio: 'Bridges 18-hour single-origin cold brews with slow-aerated Kashmiri chai samovars.',
    specialty: 'Iced Cardamom Cold Brew & Kulfi Shakes',
  },
];

export const HERITAGE_MILESTONES = [
  {
    year: '1988',
    title: 'A Single Copper Deg in Old Lahore',
    description: 'Our founders’ grandfather opened a weekend family kitchen near Kashmiri Gate serving slow-simmered Sunday pulao.',
  },
  {
    year: '2016',
    title: 'Testing Modern Fire & Smash Craft',
    description: 'The next generation began experimenting with cast-iron smash burgers layered with traditional Lahori onion jams and smoked chutneys.',
  },
  {
    year: '2021',
    title: 'Opening Dastarkhwan & Co. Gulberg',
    description: 'Launched our flagship space uniting an open spice roastery, rooftop terrace, family booths, and specialty cold brew lab.',
  },
  {
    year: '2026',
    title: 'Four Lahore Houses & Live Kitchen Lab',
    description: 'Serving guests across Gulberg, Johar Town, DHA Phase 5, and Mall Road with full transparency into daily scratch prep.',
  },
];

export const CATERING_PACKAGES = [
  {
    id: 'intimate-dinner',
    name: 'Intimate Private Dinner',
    guests: '15–35 Guests',
    pricePerGuest: 2850,
    description: 'Curated four-course seated table service for anniversaries, milestones, and executive hosting.',
    includes: ['2 Starter BBQ platters', 'Choice of 2 Handis + Dum Biryani', 'Artisan breads & chutneys', 'Kashmiri chai & kulfi finish'],
    idealFor: 'Private Dinners & Family Gatherings',
  },
  {
    id: 'corporate-table',
    name: 'Corporate Tasting & Lunch',
    guests: '25–120 Guests',
    pricePerGuest: 2250,
    description: 'Balanced spread combining effortless modern wraps/smash sliders with classic rice and handi mains.',
    includes: ['Mini Copper Smash sliders', 'Smoky Tikka Biryani', 'Malai Boti Paratha rolls', 'Chilled Cardamom Cold Brew canisters'],
    idealFor: 'Corporate Events & Studio Launches',
  },
  {
    id: 'grand-daawat',
    name: 'The Royal Wedding & Daawat',
    guests: '100–600 Guests',
    pricePerGuest: 3650,
    description: 'Full live hearth stations, copper samovar tea bar, uniformed hospitality brigade, and bespoke brass presentation.',
    includes: ['Live Karahi & Charcoal BBQ stations', 'Tableside sealed Dum Biryani degs', 'Live Paratha & Smash Counter', 'Full Kashmiri Chai Samovar Lounge'],
    idealFor: 'Weddings & Grand Daawats',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: 'Food' | 'Interiors' | 'Kitchen Prep' | 'Behind the Scenes';
  type: 'photo' | 'video';
  duration?: string;
  image: string;
  aspect: 'wide' | 'square' | 'tall';
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Twilight Over Gulberg Rooftop',
    caption: 'Hammered copper lanterns glow as Lahore shifts from saffron dusk into evening dinner service.',
    category: 'Interiors',
    type: 'photo',
    image: BRAND_IMAGES.rooftop,
    aspect: 'wide',
  },
  {
    id: 'g2',
    title: 'The Evening Dastarkhwan',
    caption: 'Candlelit feast set with handi karahi, charcoal seekh skewers, saffron biryani, and blistered garlic naan.',
    category: 'Food',
    type: 'photo',
    image: BRAND_IMAGES.heroFeast,
    aspect: 'wide',
  },
  {
    id: 'g3',
    title: 'Lacy Cast-Iron Smash Technique',
    caption: 'Simulated short clip preview: pressing dry-aged chuck onto 240°C iron for crisp golden edges.',
    category: 'Kitchen Prep',
    type: 'video',
    duration: '0:24',
    image: BRAND_IMAGES.smashBurger,
    aspect: 'square',
  },
  {
    id: 'g4',
    title: 'Unsealing the Brass Dum Deg',
    caption: 'Steam breaks through aged basmati scented with Kashmiri saffron, fried shallots, and mint.',
    category: 'Food',
    type: 'video',
    duration: '0:19',
    image: BRAND_IMAGES.biryani,
    aspect: 'square',
  },
  {
    id: 'g5',
    title: 'Copper Handi Finishing',
    caption: 'Blistered green chilies and fresh ginger juliennes added right before hitting the table.',
    category: 'Kitchen Prep',
    type: 'photo',
    image: BRAND_IMAGES.handiBbq,
    aspect: 'square',
  },
  {
    id: 'g6',
    title: 'Cold Brew & Samovar Ritual',
    caption: '18-hour cardamom coffee poured beside hand-aerated Kashmiri chai garnished with rose petals.',
    category: 'Behind the Scenes',
    type: 'photo',
    image: BRAND_IMAGES.beverages,
    aspect: 'square',
  },
  {
    id: 'g7',
    title: 'Spiced Masala Crinkle Toss',
    caption: 'Double-fried potatoes tossed while steaming in our 11-spice house chaat blend.',
    category: 'Food',
    type: 'photo',
    image: BRAND_IMAGES.smashBurger,
    aspect: 'square',
  },
  {
    id: 'g8',
    title: 'Before the Doors Open',
    caption: 'Simulated reel: setting linen napkins, polishing brass pitchers, and lighting rooftop candles.',
    category: 'Behind the Scenes',
    type: 'video',
    duration: '0:31',
    image: BRAND_IMAGES.rooftop,
    aspect: 'wide',
  },
];

export const WEEKLY_DEALS = [
  {
    code: 'LAHORE10',
    title: '10% Off First Online Order',
    description: 'Try our demo checkout with promo code LAHORE10 to see live cart discount math in action.',
    schedule: 'Valid on orders over PKR 1,500',
    discountText: '10% OFF',
  },
  {
    code: 'DAAWAT500',
    title: 'PKR 500 Off Family Combos',
    description: 'Applies to orders above PKR 4,000 across Gulberg, Johar Town, DHA Phase 5, and Mall Road.',
    schedule: 'Available daily after 6:00 PM',
    discountText: 'PKR 500 OFF',
  },
  {
    code: 'CHAIHOUR',
    title: 'Evening Chai & Cold Brew Ritual',
    description: 'Pair any two craft beverages with Signature Masala Fries at a special dusk price.',
    schedule: 'Mon–Thu · 4:30 PM – 7:00 PM',
    discountText: 'BUNDLE',
  },
];

export const LOYALTY_TIERS = [
  {
    name: 'Copper Member',
    pointsRequired: '0 – 1,499 pts',
    perks: ['1 point per PKR 50 spent', 'Birthday Saffron Chai on us', 'Early access to seasonal menu drops'],
  },
  {
    name: 'Brass Host',
    pointsRequired: '1,500 – 4,999 pts',
    perks: ['1.5x points on weekend feasts', 'Priority rooftop table requests', 'Complimentary Roghni Naan basket per visit'],
  },
  {
    name: 'Dastarkhwan Patron',
    pointsRequired: '5,000+ pts',
    perks: ['2x points on catering & daawats', 'Chef’s Hearth Counter invitation once a quarter', 'Dedicated concierge line for private booths'],
  },
];

export const FAQS = [
  {
    q: 'Are online payments, reservations, and tracking real?',
    a: 'No—this website is an interactive frontend demonstration. All prices, checkout confirmations, reservations, order tracking stages, and Kitchen Lab timers are simulated locally in your browser using sample data and localStorage.',
  },
  {
    q: 'Is all meat served at Dastarkhwan & Co. halal?',
    a: 'In our brand story and menu concept, 100% of our beef, mutton, and chicken is sourced fresh daily and certified halal, with dedicated vegetarian cookware available on request.',
  },
  {
    q: 'Can spice levels be adjusted?',
    a: 'Yes! On every Dish Detail page you can choose Mild, Gentle Warmth, Lahori Medium, or Fiery House Spice before adding the item to your cart.',
  },
  {
    q: 'Do you cater for large weddings and corporate events?',
    a: 'Absolutely. Visit our Catering & Events page to estimate costs by guest count, choose between Intimate, Corporate, or Royal Daawat packages, and submit a simulated inquiry.',
  },
  {
    q: 'How does the gift card and loyalty demo work?',
    a: 'Every simulated checkout order adds demo reward points to your local browser profile. Head to Deals & Loyalty to preview your tier progress and personalize a digital gift card.',
  },
];

export interface LearningTopic {
  id: string;
  number: string;
  title: string;
  term: string;
  plainExplanation: string;
  analogy: string;
  codeSnippet: string;
  whereInApp: string;
}

export const LEARNING_TOPICS: LearningTopic[] = [
  {
    id: 'react',
    number: '01',
    title: 'What React Is',
    term: 'React (UI Library)',
    plainExplanation:
      'React is a JavaScript library that helps you build interactive websites out of small, self-contained puzzle pieces. Whenever data changes (like adding biryani to your cart), React automatically updates only the part of the screen that changed.',
    analogy: 'Like a restaurant kitchen ticket board where only the updated dish line gets rewritten—you never reprint the entire menu.',
    codeSnippet: `function Welcome() {\n  return <h1>Tradition on Every Plate</h1>;\n}`,
    whereInApp: 'Every single page inside src/pages/ and src/components/',
  },
  {
    id: 'components',
    number: '02',
    title: 'How Components Work',
    term: 'Component & Props',
    plainExplanation:
      'A component is a reusable function that returns UI markup. Props are the custom details you pass into it—just like giving a chef the same plating stencil but different ingredients.',
    analogy: 'Our DishCard component is one recipe card layout reused for all 20 menu items with different photos, names, and prices.',
    codeSnippet: `<DishCard\n  dish={muttonKarahi}\n  onQuickAdd={addToCart}\n/>`,
    whereInApp: 'src/components/DishCard.tsx, SafeImage.tsx, SectionHeader.tsx',
  },
  {
    id: 'routing',
    number: '03',
    title: 'How Routing Works',
    term: 'Client-Side Routing',
    plainExplanation:
      'Instead of reloading the entire webpage from a server on every click, React Router swaps the page component instantly in your browser when the URL changes (for example, /menu to /reservations).',
    analogy: 'Walking smoothly from the dining room to the rooftop without exiting and re-entering the building.',
    codeSnippet: `<Route path="/menu/:slug" element={<DishDetailPage />} />`,
    whereInApp: 'src/App.tsx — connects all 14 pages plus this learning guide',
  },
  {
    id: 'layout',
    number: '04',
    title: 'How Shared Layouts Work',
    term: 'Shell / Layout Wrapper',
    plainExplanation:
      'A shared layout wraps every page with the same sticky header, mobile drawer, toast feedback, and rich footer so we write them once and keep branding consistent.',
    analogy: 'The dining room walls, lighting, and cutlery stay in place while each course arrives in the center.',
    codeSnippet: `<Layout>\n  <Outlet /> {/* Active page appears here */}\n</Layout>`,
    whereInApp: 'src/layouts/MainLayout.tsx',
  },
  {
    id: 'data',
    number: '05',
    title: 'How Product Data Is Stored',
    term: 'Centralized Data Module',
    plainExplanation:
      'All dishes, prices, allergens, branches, and kitchen stations live in TypeScript files under src/data/. Pages simply read from those files instead of copy-pasting text.',
    analogy: 'One master recipe binder used by the front-of-house menu, online store, and kitchen.',
    codeSnippet: `import { DISHES } from '../data/dishes';`,
    whereInApp: 'src/data/dishes.ts and src/data/restaurant.ts',
  },
  {
    id: 'cart',
    number: '06',
    title: 'How the Cart Works',
    term: 'Derived Totals & Cart Keys',
    plainExplanation:
      'Each item in the cart gets a unique cartKey made from its dish ID, portion, spice level, and add-ons. Subtotal, discount, delivery fee, and grand total are recalculated automatically from that array.',
    analogy: 'Ordering one Mild Karahi and one Fiery Karahi keeps them as two separate ticket lines instead of merging them.',
    codeSnippet: `const subtotal = items.reduce(\n  (sum, item) => sum + item.unitPrice * item.quantity,\n  0\n);`,
    whereInApp: 'src/store/CartContext.tsx and src/pages/OrderPage.tsx',
  },
  {
    id: 'state',
    number: '07',
    title: 'How State Management Works',
    term: 'React Context API',
    plainExplanation:
      'If only one component needs to remember something (like a search input), we use useState. When the whole website needs to share data (like the cart count in the header), we lift it into a Context Provider.',
    analogy: 'A shared radio channel that the header, menu cards, and checkout screen all listen to.',
    codeSnippet: `const { cartCount, addToCart } = useCart();`,
    whereInApp: 'src/store/CartContext.tsx',
  },
  {
    id: 'localstorage',
    number: '08',
    title: 'How Local Storage Works',
    term: 'window.localStorage',
    plainExplanation:
      'Local storage is a tiny notebook built into your web browser. Even if you refresh the page, our custom hook reads your cart, active demo order, and bookings back out as JSON text.',
    analogy: 'Writing your reservation slip on a pocket notepad instead of a disappearing whiteboard.',
    codeSnippet: `window.localStorage.setItem(key, JSON.stringify(value));`,
    whereInApp: 'src/hooks/useLocalStorage.ts',
  },
  {
    id: 'animations',
    number: '09',
    title: 'How Animations Work',
    term: 'Framer Motion & Reduced Motion',
    plainExplanation:
      'We animate only smooth GPU properties like opacity and transform (slide/fade/scale). We also check the prefers-reduced-motion setting so anyone sensitive to movement gets a calmer experience.',
    analogy: 'Sliding a linen curtain gently open rather than snapping it across the room.',
    codeSnippet: `<motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} />`,
    whereInApp: 'src/components/Reveal.tsx and page transitions',
  },
  {
    id: 'threejs',
    number: '10',
    title: 'How Three.js Works',
    term: 'WebGL 3D Scene',
    plainExplanation:
      'Three.js builds a virtual studio containing a camera, lights, and procedural 3D shapes (a hammered copper handi platter, naan, skewers, and Kashmiri chai cup) rendered in real time right inside the browser.',
    analogy: 'Setting up a real food photography turntable where visitors can spin the plate with a mouse or finger.',
    codeSnippet: `const scene = new THREE.Scene();\nconst platter = new THREE.Group();`,
    whereInApp: 'src/3d/PlatterScene.tsx (lazy-loaded with a static photo fallback!)',
  },
  {
    id: 'fallback',
    number: '11',
    title: 'How Image Fallbacks Work',
    term: 'Resilient UI & onError',
    plainExplanation:
      'Every photo renders through our SafeImage component. If an image ever fails to load, it switches smoothly to a styled warm charcoal graphic with the dish title—so you never see a broken icon.',
    analogy: 'Having a beautifully printed menu description ready if a photograph is missing from the album.',
    codeSnippet: `<img src={src} alt={alt} onError={() => setHasError(true)} />`,
    whereInApp: 'src/components/SafeImage.tsx',
  },
  {
    id: 'responsive',
    number: '12',
    title: 'How Responsive Layouts Work',
    term: 'Mobile-First Tailwind Grids',
    plainExplanation:
      'We start with a clean single-column layout for 360px phones, then use breakpoints like md: (tablets) and lg: (desktops) to expand gracefully into 2, 3, and 4 columns with zero horizontal scrolling.',
    analogy: 'Adjustable dining tables that expand from an intimate booth for two into a banquet for twelve.',
    codeSnippet: `<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">`,
    whereInApp: 'Applied across every page in src/pages/',
  },
];

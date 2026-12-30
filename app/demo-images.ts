// Shared by the demo UI and the /api/demo routes. Plain TypeScript with no
// imports, so `node --test` can load it directly (see tests/).

export type DemoImage = { thumbUrl: string; regularUrl: string; alt?: string };

export const INDUSTRIES = [
  'Other / Not Listed', 'Agriculture & Farming', 'Arts & Creative Services', 'Automotive',
  'Beauty & Personal Care', 'Consumer Goods & Retail', 'Contracting & Home Improvement',
  'E-commerce & Online Shops', 'Education', 'Events & Experiences', 'Financial Services',
  'Fitness & Wellness', 'Food & Beverage', 'Healthcare & Pharmaceuticals', 'Home Services',
  'Hospitality & Tourism', 'Legal & Consulting Services', 'Nonprofit & Social Services',
  'Pet Services & Products', 'Real Estate Services',
];

export const DEMO_IMAGE_COUNT = 4;

function photo(id: string, alt: string): DemoImage {
  return {
    thumbUrl: `https://images.unsplash.com/${id}?auto=format&fit=crop&w=500&q=80`,
    regularUrl: `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=85`,
    alt,
  };
}

export const GENERIC_IMAGES: DemoImage[] = [
  photo('photo-1558769673-de478227d1f5', 'A colorful local business scene'),
  photo('photo-1577594955964-d50df414b8ff', 'Everyday objects arranged for a social post'),
  photo('photo-1561651940-e0cc452dab1e', 'Creative small business desk'),
  photo('photo-1677000239996-82b2c12774cb', 'Lifestyle items for a business post'),
];

// Free-licence Unsplash photos, four per industry, used when the image search
// returns fewer than four usable photos (it returns empty slots for some
// industries).
export const INDUSTRY_IMAGES: Record<string, DemoImage[]> = {
  'Other / Not Listed': [
    photo('photo-1531058240690-006c446962d8', 'Small business owner standing beside a table'),
    photo('photo-1753164597612-5e71b83fda91', 'Designer on the phone while working on a laptop'),
    photo('photo-1484863137850-59afcfe05386', 'Woman working at a wooden table'),
    photo('photo-1556740758-90de374c12ad', 'Two women at a shop counter'),
  ],
  'Agriculture & Farming': [
    photo('photo-1507662228758-08d030c4820b', 'Green farm equipment on a brown field'),
    photo('photo-1761839257961-4dce65b72d99', 'Tractor harvesting crops in a field'),
    photo('photo-1632723893457-47e3abc47526', 'Grain being harvested in a field'),
    photo('photo-1635174815475-1c624f86808b', 'Truck on a road beside a wheat field'),
  ],
  'Arts & Creative Services': [
    photo('photo-1459908676235-d5f02a50184b', 'Paint brushes on a wooden table'),
    photo('photo-1501084817091-a4f3d1d19e07', 'Painted wall with painting materials'),
    photo('photo-1784386178066-5ec051949ead', 'Artist workspace filled with art supplies'),
    photo('photo-1758522274945-7f000385a3dd', 'Two people painting in a bright art studio'),
  ],
  'Automotive': [
    photo('photo-1727893119356-1702fe921cf9', 'Mechanics working on cars in a repair shop'),
    photo('photo-1771340742493-52fbd5476ccb', 'Mechanic pouring oil into a car engine'),
    photo('photo-1786489785506-9c527aaf908d', 'Person sanding the panel of a car in a workshop'),
    photo('photo-1487754180451-c456f719a1fc', 'Mechanic refilling motor oil in an engine bay'),
  ],
  'Beauty & Personal Care': [
    photo('photo-1634449571010-02389ed0f9b0', 'Woman getting her hair cut by a stylist'),
    photo('photo-1761839256791-6a93f89fb8b0', 'Stylist preparing a client in a salon'),
    photo('photo-1633681926022-84c23e8cb2d6', 'Modern hair salon with chairs and round mirrors'),
    photo('photo-1629397685944-7073f5589754', 'Hairstylist curling a client\'s hair in a salon'),
  ],
  'Consumer Goods & Retail': [
    photo('photo-1441984904996-e0b6ba687e04', 'Clothing boutique with hanging racks'),
    photo('photo-1774571872279-59580ca46d45', 'Colorful storefront with mannequins'),
    photo('photo-1472851294608-062f824d29cc', 'Open sign in a shop window'),
    photo('photo-1481437156560-3205f6a55735', 'Shopper walking inside a store'),
  ],
  'Contracting & Home Improvement': [
    photo('photo-1517581177682-a085bb7ffb15', 'Worker on a ladder inside a room'),
    photo('photo-1768839725085-829e6ac7ac26', 'Hands applying plaster to a wall'),
    photo('photo-1599619585752-c3edb42a414c', 'Paint roller in a tray of white paint'),
    photo('photo-1618832515490-e181c4794a45', 'Kitchen under renovation'),
  ],
  'E-commerce & Online Shops': [
    photo('photo-1770013413878-2530e2c3d82b', 'Woman checking a package near a laptop and boxes'),
    photo('photo-1648747067192-790595bc6d5e', 'Woman packing a cardboard box on a table'),
    photo('photo-1781617783311-243520abc3fc', 'Workbench with crafting supplies and tools'),
    photo('photo-1594392175511-30eca83d51c8', 'Person holding a printed shipping note'),
  ],
  'Education': [
    photo('photo-1577896851231-70ef18881754', 'Teacher standing in front of children'),
    photo('photo-1580894732444-8ecded7900cd', 'Smiling teacher presenting at a whiteboard'),
    photo('photo-1524178232363-1fb2b075b655', 'Class in a room with a projector screen'),
    photo('photo-1580582932707-520aed937b7b', 'Classroom with desks and a chalkboard'),
  ],
  'Events & Experiences': [
    photo('photo-1492684223066-81342ee5ff30', 'People celebrating with confetti'),
    photo('photo-1517457373958-b7bdd4587205', 'Laughing people at a party'),
    photo('photo-1664917303642-53aee32d3573', 'Group of people raising glasses'),
    photo('photo-1630395822856-19eb43fecba1', 'People on a stage with lights'),
  ],
  'Financial Services': [
    photo('photo-1628348068343-c6a848d2b6dd', 'Advisor in a suit holding a tablet'),
    photo('photo-1454165804606-c3d57bc86b40', 'Person with a pencil reviewing charts near a laptop'),
    photo('photo-1758519289074-9de36003622b', 'Two businessmen discussing charts on a laptop'),
    photo('photo-1714974528703-e5ad41abc259', 'Advisor and client at a table with a laptop'),
  ],
  'Fitness & Wellness': [
    photo('photo-1517836357463-d25dfeac3438', 'Person about to lift a barbell'),
    photo('photo-1758875569612-94d5e0f1a35f', 'Man and woman exercising with battle ropes'),
    photo('photo-1541534741688-6078c6bfb5c5', 'Woman lifting weights'),
    photo('photo-1723117418183-2422c62a5a75', 'Group of people working out in a gym'),
  ],
  'Food & Beverage': [
    photo('photo-1623334044303-241021148842', 'Croissants on a table'),
    photo('photo-1509440159596-0249088772ff', 'Rustic loaves of bread with wheat stalks'),
    photo('photo-1511018556340-d16986a1c194', 'Person inside a bakery shop'),
    photo('photo-1568254183919-78a4f43a2877', 'Breads on a display shelf'),
  ],
  'Healthcare & Pharmaceuticals': [
    photo('photo-1631217868264-e5b90bb7e133', 'Smiling doctor talking to a patient in a clinic'),
    photo('photo-1532938911079-1b06ac7ceec7', 'Doctor holding a stethoscope'),
    photo('photo-1758691462123-8a17ae95d203', 'Doctor checking a patient\'s blood pressure'),
    photo('photo-1576091160550-2173dba999ef', 'Laptop and stethoscope on a desk'),
  ],
  'Home Services': [
    photo('photo-1758273238415-01ec03d9ef27', 'Woman mopping a bright living room floor'),
    photo('photo-1740657254989-42fe9c3b8cce', 'Person in gloves cleaning a floor'),
    photo('photo-1581578731548-c64695cc6952', 'Cleaner standing in a tidy home'),
    photo('photo-1686178827149-6d55c72d81df', 'Woman vacuuming an ottoman'),
  ],
  'Hospitality & Tourism': [
    photo('photo-1621293954908-907159247fc8', 'Modern hotel lobby with designer furniture'),
    photo('photo-1782890790046-2aefb0b503cb', 'Hotel lobby with lounge seating and reception desk'),
    photo('photo-1596436889106-be35e843f974', 'Lounge chairs beside a pool under palm trees'),
    photo('photo-1758448500688-3ababa93fd67', 'Lobby with a marble reception desk and plants'),
  ],
  'Legal & Consulting Services': [
    photo('photo-1517048676732-d65bc937f952', 'Team meeting around a table'),
    photo('photo-1758518731706-be5d5230e5a5', 'Business team collaborating in an office'),
    photo('photo-1542744173-8e7e53415bb0', 'Consultant presenting to people at a table'),
    photo('photo-1686771416282-3888ddaf249b', 'Two people shaking hands in front of a laptop'),
  ],
  'Nonprofit & Social Services': [
    photo('photo-1469571486292-0ba58a3f068b', 'Hands together with a red painted heart'),
    photo('photo-1593113598332-cd288d649433', 'Volunteers loading boxes of food'),
    photo('photo-1628717341663-0007b0ee2597', 'Volunteers packing paper bags'),
    photo('photo-1761250027507-c0be614c0254', 'Community gathered indoors at an event'),
  ],
  'Pet Services & Products': [
    photo('photo-1719464454959-9cf304ef4774', 'Small white dog being groomed with scissors'),
    photo('photo-1727510190155-51abda425a82', 'Dog being groomed with a hair dryer'),
    photo('photo-1561037404-61cd46aa615b', 'Black and white dog'),
    photo('photo-1581888227599-779811939961', 'Dog resting in a dog bed'),
  ],
  'Real Estate Services': [
    photo('photo-1570129477492-45c003edd2be', 'House with a front lawn'),
    photo('photo-1787094497609-5efe6029b950', 'Two-story white house with a front porch'),
    photo('photo-1758158452965-ef267a639880', 'Two-story farmhouse with a wrap-around porch'),
    photo('photo-1598228723793-52759bba239c', 'House near green trees under a blue sky'),
  ],
};

export function isUsableImageUrl(value: unknown): value is string {
  if (typeof value !== 'string' || !value.trim()) return false;
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
}

export function isKnownIndustry(value: string): boolean {
  return INDUSTRIES.includes(value);
}

function curatedFor(industry: string): DemoImage[] {
  return Object.hasOwn(INDUSTRY_IMAGES, industry) ? INDUSTRY_IMAGES[industry] : [];
}

// Keep the usable photos from the search, in order and without repeats, then
// fill the remaining slots with this industry's photos, then generic ones.
// `fromSearch` counts the photos that came from the search.
export function selectDemoImages(industry: string, candidates: unknown): { images: DemoImage[]; fromSearch: number } {
  const picked: DemoImage[] = [];
  const seen = new Set<string>();
  const add = (image: DemoImage) => {
    if (picked.length >= DEMO_IMAGE_COUNT || seen.has(image.regularUrl)) return;
    seen.add(image.regularUrl);
    picked.push(image);
  };

  if (Array.isArray(candidates)) {
    for (const item of candidates) {
      if (!item || typeof item !== 'object') continue;
      const { thumbUrl, regularUrl, alt } = item as Record<string, unknown>;
      if (!isUsableImageUrl(thumbUrl) || !isUsableImageUrl(regularUrl)) continue;
      add({ thumbUrl, regularUrl, alt: typeof alt === 'string' && alt.trim() ? alt.trim().slice(0, 200) : undefined });
    }
  }
  const fromSearch = picked.length;
  for (const image of curatedFor(industry)) add(image);
  for (const image of GENERIC_IMAGES) add(image);
  return { images: picked, fromSearch };
}

export function pickDemoImages(industry: string, candidates: unknown): DemoImage[] {
  return selectDemoImages(industry, candidates).images;
}

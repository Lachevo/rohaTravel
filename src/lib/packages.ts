// src/lib/packages.ts
// Central data store for all Roha Travel package details

export interface DayItinerary {
  day: number;
  title: string;
  description: string;
}

export interface PricingTier {
  label: string;
  price: string;
  currency: string;
  features: string[];
  highlight?: boolean;
}

export interface Package {
  slug: string;
  category: 'international' | 'pilgrimage' | 'ethiopia' | 'medical' | 'adventure';
  title: string;
  tagline: string;
  heroImage: string;
  heroAlt: string;
  duration: string;
  travelers: string;
  style: string;
  rating: string;
  mapRegion: string;
  overview: string;
  highlights: string[];
  itinerary: DayItinerary[];
  included: string[];
  excluded: string[];
  pricing: PricingTier[];
  badge: string;
}

export const packages: Package[] = [
  // ─── ITALY ───────────────────────────────────────────────────────────────
  {
    slug: 'italy',
    category: 'international',
    title: 'Italy & The Amalfi Riviera',
    tagline: 'Rome, Florence & Positano — ancient majesty meets coastal elegance',
    heroImage: '/hero_bg.jpg',
    heroAlt: 'Italy Amalfi Coast',
    duration: '7–12 Days',
    travelers: 'Solo · Couples · Family',
    style: 'Premium Luxury',
    rating: '4.9',
    mapRegion: 'Southern Europe',
    badge: 'Featured Destination',
    overview:
      'From the ancient glory of the Roman Colosseum and the Renaissance art treasures of Florence to the sun-drenched shores of Positano and Capri, this curated Italian journey is the pinnacle of European luxury travel. Roha Travel handles every detail—boutique hotels, skip-the-line access, private guides, and exclusive dining experiences—so you can simply savour la dolce vita.',
    highlights: [
      'Private Vatican Museums & Sistine Chapel access',
      'Guided Colosseum & Roman Forum walk',
      'Sunset Amalfi Coast cruise',
      'Private wine tasting in Tuscany',
      'Florence Uffizi Gallery priority entry',
      '5-Star Boutique hotel accommodation',
      'Personal Amharic & English guide',
      'Schengen Visa assistance & documentation',
    ],
    itinerary: [
      { day: 1, title: 'Arrival in Rome — Welcome to the Eternal City', description: 'VIP airport pickup, check-in at your 5-star boutique hotel near the Spanish Steps, evening orientation walk through Piazza Navona and Trastevere.' },
      { day: 2, title: 'Ancient Rome — Colosseum & Roman Forum', description: 'Skip-the-line Colosseum access with expert guide, explore the Roman Forum and Palatine Hill, leisurely lunch at a traditional trattoria, afternoon at Capitoline Museums.' },
      { day: 3, title: 'Vatican & Sistine Chapel', description: 'Private early-morning Vatican Museums tour before crowds arrive, Sistine Chapel, St. Peter\'s Basilica & Square, afternoon leisure in Prati neighbourhood.' },
      { day: 4, title: 'Florence — Renaissance Capital', description: 'High-speed train to Florence, Uffizi Gallery priority entry, Ponte Vecchio, Piazzale Michelangelo sunset panorama, Florentine steak dinner.' },
      { day: 5, title: 'Tuscany Wine & Countryside', description: 'Private day trip through Chianti vineyards, guided wine tasting at a historic estate, medieval village of San Gimignano, optional cooking class.' },
      { day: 6, title: 'Travel to Amalfi Coast', description: 'Scenic transfer to Positano, check in to clifftop hotel with sea views, sunset boat tour along the coast, fresh seafood dinner.' },
      { day: 7, title: 'Amalfi & Ravello', description: 'Morning in Amalfi town, visit the Cathedral, afternoon in the gardens of Ravello with stunning coastal panoramas, leisure evening in Positano.' },
      { day: 8, title: 'Capri Island Day Trip', description: 'Ferry to Capri, Blue Grotto boat tour, chairlift to Monte Solaro, designer boutiques, return to Positano by evening.' },
      { day: 9, title: 'Return to Rome & Departure', description: 'Transfer to Rome for international departure, optional last-minute shopping at Outlet Village, VIP airport lounge access.' },
    ],
    included: [
      'Return international flights (Addis Ababa – Rome)',
      'All inter-city transfers (train / private car)',
      'Boutique 5-star hotel accommodation (8 nights)',
      'Daily breakfast + 3 special dinners',
      'All museum skip-the-line tickets',
      'Private Amharic & English speaking guide',
      'Schengen Visa invitation letter & support',
      'Travel insurance documentation',
      '24/7 Roha Travel emergency line',
    ],
    excluded: [
      'Italian personal spending money',
      'Optional activities not in itinerary',
      'Visa consulate fees (paid directly)',
      'Alcoholic beverages unless specified',
      'Gratuities for local guides',
    ],
    pricing: [
      { label: 'Standard Executive', price: '3,200', currency: 'USD', features: ['3-star hotel', 'Shared transfers', 'Group guided tours', 'Breakfast only'] },
      { label: 'Premium Luxury', price: '5,800', currency: 'USD', highlight: true, features: ['5-star boutique hotel', 'Private transfers', 'Private guide', 'Breakfast + 3 dinners', 'Skip-the-line access'] },
      { label: 'Custom VIP', price: 'On Request', currency: '', features: ['Villa / palazzo stay', 'Helicopter transfers', 'Fully bespoke itinerary', 'Personal concierge'] },
    ],
  },

  // ─── FRANCE ──────────────────────────────────────────────────────────────
  {
    slug: 'france',
    category: 'international',
    title: 'Paris & French Riviera',
    tagline: 'Champs-Élysées, Versailles and the sun-soaked shores of Nice',
    heroImage: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1600&q=80',
    heroAlt: 'Paris Eiffel Tower',
    duration: '8–14 Days',
    travelers: 'Couples · Families · Groups',
    style: 'Premium Luxury',
    rating: '4.8',
    mapRegion: 'Western Europe',
    badge: 'Classical Luxury',
    overview:
      'Stroll the legendary Champs-Élysées, marvel at Versailles\' Hall of Mirrors, cruise the Seine at sunset, and soak in the Mediterranean glamour of Nice and Cannes. This premium France journey blends Parisian culture and art-de-vivre with the hedonistic beauty of the Côte d\'Azur.',
    highlights: [
      'Eiffel Tower priority access & summit visit',
      'Palace of Versailles guided private tour',
      'Seine River luxury dinner cruise',
      'Louvre Museum skip-the-line access',
      'Nice, Cannes & Monaco day excursion',
      'Express Schengen Visa assistance',
      'Personal shopping guide in Galeries Lafayette',
      'Michelin-recommended restaurant bookings',
    ],
    itinerary: [
      { day: 1, title: 'Arrival in Paris', description: 'VIP transfer to your Haussmann-style boutique hotel, champagne welcome, orientation walk along the Seine.' },
      { day: 2, title: 'Iconic Paris — Eiffel, Louvre & Marais', description: 'Morning Eiffel Tower visit with priority access, Louvre Museum highlights tour, afternoon in Le Marais neighbourhood.' },
      { day: 3, title: 'Versailles & Classical France', description: 'Full-day private tour of Palace of Versailles & gardens, afternoon visit to Saint-Germain-des-Prés.' },
      { day: 4, title: 'Paris at Leisure + Seine Dinner Cruise', description: 'Morning free for Champs-Élysées & luxury shopping, evening Seine River gourmet dinner cruise under illuminated bridges.' },
      { day: 5, title: 'Travel to Nice — French Riviera Begins', description: 'TGV high-speed train to Nice, check-in to Riviera hotel, Promenade des Anglais evening stroll.' },
      { day: 6, title: 'Nice, Eze Village & Monaco', description: 'Morning in Nice Old Town markets, afternoon Eze cliff village, Monaco Grand Casino square & Prince\'s Palace.' },
      { day: 7, title: 'Cannes & Antibes', description: 'Cannes La Croisette promenade, Antibes old town, Picasso Museum, optional yacht charter for sunset.' },
      { day: 8, title: 'Departure from Nice', description: 'Leisure morning, VIP airport transfer, international departure.' },
    ],
    included: [
      'Return international flights',
      'TGV Paris–Nice train tickets',
      'Boutique hotel accommodation (7 nights)',
      'Seine dinner cruise',
      'All museum entry & priority tickets',
      'Private Amharic & English guide (Paris)',
      'Schengen Visa assistance',
      '24/7 Roha Travel support',
    ],
    excluded: [
      'Personal shopping expenses',
      'Visa consulate fees',
      'Optional yacht charter',
      'Gratuities',
    ],
    pricing: [
      { label: 'Standard Executive', price: '3,500', currency: 'USD', features: ['3-star hotel', 'Group tours', 'Breakfast only'] },
      { label: 'Premium Luxury', price: '6,200', currency: 'USD', highlight: true, features: ['5-star Riviera hotel', 'Private transfers', 'Seine dinner cruise included', 'Breakfast + dinners'] },
      { label: 'Custom VIP', price: 'On Request', currency: '', features: ['Château / villa stay', 'Yacht excursion', 'Full bespoke itinerary'] },
    ],
  },

  // ─── GERMANY ─────────────────────────────────────────────────────────────
  {
    slug: 'germany',
    category: 'international',
    title: 'Germany & Bavarian Alps',
    tagline: 'Munich, Neuschwanstein Castle & Berlin — history in the heart of Europe',
    heroImage: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1600&q=80',
    heroAlt: 'Neuschwanstein Castle Bavaria',
    duration: '10–15 Days',
    travelers: 'Solo · Couples · Groups',
    style: 'Premium Luxury',
    rating: '4.7',
    mapRegion: 'Central Europe',
    badge: 'Historic Castles',
    overview:
      'Discover Germany\'s breathtaking contrasts—from fairy-tale Neuschwanstein Castle perched above Alpine meadows to Berlin\'s cutting-edge culture and Munich\'s legendary beer halls. A perfectly balanced journey through medieval history, modern architecture, and natural alpine splendour.',
    highlights: [
      'Neuschwanstein Castle private guided tour',
      'Berlin Wall & Brandenburg Gate walk',
      'Munich Olympiapark & BMW Museum',
      'Scenic Romantic Road drive',
      'Rhine Valley wine cruise',
      'Luxury train & chauffeur transfers',
      'Full multi-city itinerary coverage',
      'Schengen Visa assistance',
    ],
    itinerary: [
      { day: 1, title: 'Arrival in Munich', description: 'Airport transfer, boutique hotel check-in, evening Marienplatz city orientation and traditional Bavarian dinner.' },
      { day: 2, title: 'Munich — Art, Culture & Beer', description: 'Deutsches Museum, English Garden, Nymphenburg Palace, Hofbräuhaus evening experience.' },
      { day: 3, title: 'Neuschwanstein & Alpine Day', description: 'Full day excursion to Neuschwanstein Castle and Hohenschwangau, Alpine meadow walk, Füssen town evening.' },
      { day: 4, title: 'Romantic Road Scenic Drive', description: 'Rothenburg ob der Tauber medieval town, Würzburg Residenz UNESCO palace, en route to Frankfurt.' },
      { day: 5, title: 'Frankfurt & Rhine Valley', description: 'Frankfurt Römer old town, afternoon Rhine River cruise past medieval castles and vineyards, overnight Mainz.' },
      { day: 6, title: 'Travel to Berlin', description: 'High-speed ICE train to Berlin, check-in to boutique hotel in Mitte district, Unter den Linden evening walk.' },
      { day: 7, title: 'Berlin History & Culture', description: 'Berlin Wall memorial, Checkpoint Charlie, Brandenburg Gate, Reichstag dome visit, Museum Island.' },
      { day: 8, title: 'Berlin Modern — East Side Gallery & Kreuzberg', description: 'East Side Gallery murals, Kreuzberg neighbourhood, Tempelhof park, optional Berlin nightlife.' },
      { day: 9, title: 'Potsdam — Prussian Palaces', description: 'Day trip to Potsdam\'s Sanssouci Palace gardens, Dutch Quarter, return to Berlin for farewell dinner.' },
      { day: 10, title: 'Departure from Berlin', description: 'Leisure morning, VIP airport transfer, international departure.' },
    ],
    included: [
      'Return international flights',
      'ICE train Munich–Frankfurt–Berlin',
      'Boutique hotel accommodation (9 nights)',
      'Neuschwanstein guided entry',
      'Rhine Valley cruise ticket',
      'Private Amharic & English guide',
      'Schengen Visa assistance',
      'Chauffeur airport transfers',
    ],
    excluded: [
      'Personal spending money',
      'Visa consulate fees',
      'Optional activities',
      'Gratuities',
    ],
    pricing: [
      { label: 'Standard Executive', price: '3,800', currency: 'USD', features: ['3-star hotels', 'Group transfers', 'Breakfast included'] },
      { label: 'Premium Luxury', price: '6,800', currency: 'USD', highlight: true, features: ['5-star boutique hotels', 'Private chauffeur', 'Multi-city coverage', 'Breakfast + 2 dinners'] },
      { label: 'Custom VIP', price: 'On Request', currency: '', features: ['Schloss / castle hotel stays', 'Helicopter Alps tour', 'Fully bespoke route'] },
    ],
  },

  // ─── JERUSALEM ───────────────────────────────────────────────────────────
  {
    slug: 'jerusalem',
    category: 'pilgrimage',
    title: 'Jerusalem Holy Land Pilgrimage',
    tagline: 'Walk the sacred paths of faith — Old City, Bethlehem & Jordan River',
    heroImage: '/jerusalem.jpg',
    heroAlt: 'Jerusalem Holy City',
    duration: '7–10 Days',
    travelers: 'Solo · Group · Church Delegation',
    style: 'Spiritual & Comfortable',
    rating: '5.0',
    mapRegion: 'Holy Land',
    badge: 'Sacred Spiritual Journey',
    overview:
      'A profound spiritual pilgrimage to the Holy Land — one of humanity\'s most sacred destinations. Roha Travel coordinates every sacred site visit, spiritual ceremony, visa, and accommodation so you can focus entirely on prayer, reflection, and the awe-inspiring experience of walking where prophets walked.',
    highlights: [
      'Church of the Holy Sepulchre service',
      'Via Dolorosa — Stations of the Cross walk',
      'Mount of Olives panoramic pilgrimage',
      'Bethlehem — Church of the Nativity',
      'Jordan River baptism site experience',
      'Dead Sea spiritual experience',
      'Experienced Amharic & English guides',
      'Full group & private arrangements',
    ],
    itinerary: [
      { day: 1, title: 'Arrival in Tel Aviv — Transfer to Jerusalem', description: 'Airport welcome, transfer to Jerusalem pilgrim hotel, group orientation prayer, evening Jaffa Gate orientation walk.' },
      { day: 2, title: 'Old City Jerusalem — Sacred Sites', description: 'Via Dolorosa Stations of the Cross, Church of the Holy Sepulchre, Christian Quarter, guided reflection time.' },
      { day: 3, title: 'Mount of Olives & Gethsemane', description: 'Mount of Olives sunrise, Garden of Gethsemane, Dominus Flevit chapel, Kidron Valley, Western Wall plaza.' },
      { day: 4, title: 'Bethlehem — City of the Nativity', description: 'Manger Square, Church of the Nativity grotto visit, Shepherd\'s Field meditation, Milk Grotto Chapel.' },
      { day: 5, title: 'Jordan River & Baptism Site', description: 'Yardenit baptism site on the Jordan River, optional renewal of baptism vows, Sea of Galilee panorama.' },
      { day: 6, title: 'Dead Sea & Masada', description: 'Masada fortress sunrise cable car, Dead Sea float experience, afternoon reflection time.' },
      { day: 7, title: 'Final Day — Old City & Departure Preparation', description: 'Free time for prayer at chosen sacred site, group thanksgiving service, departure preparation.' },
      { day: 8, title: 'Departure from Tel Aviv', description: 'Transfer to Ben Gurion Airport, international departure with blessings.' },
    ],
    included: [
      'Return international flights (Addis–Tel Aviv)',
      'All in-country pilgrim transportation',
      'Pilgrim hotel accommodation (7 nights)',
      'All sacred site entrance fees',
      'Experienced religious Amharic guide',
      'Group prayer & ceremony facilitation',
      'Visa processing support letters',
      '24/7 Roha Travel pilgrimage coordinator',
    ],
    excluded: [
      'Israeli visa fees (paid at arrival)',
      'Personal devotional items & souvenirs',
      'Optional individual spiritual sessions',
      'Gratuities for local guides',
    ],
    pricing: [
      { label: 'Group Pilgrimage (10+)', price: '2,400', currency: 'USD', features: ['Shared pilgrim hotel', 'Group transportation', 'Group guide included', 'Breakfast + dinners'] },
      { label: 'Small Group (4–9)', price: '3,200', currency: 'USD', highlight: true, features: ['Comfortable hotel', 'Private van transfers', 'Dedicated guide', 'Full board meals', 'All site fees'] },
      { label: 'Private Delegation', price: 'On Request', currency: '', features: ['Church / delegation group', 'Custom ceremony arrangements', 'VIP hotel', 'Fully private guide'] },
    ],
  },

  // ─── LALIBELA ────────────────────────────────────────────────────────────
  {
    slug: 'lalibela',
    category: 'ethiopia',
    title: 'Lalibela Rock-Hewn Churches',
    tagline: 'The 8th Wonder — 11 medieval monolithic churches carved from solid volcanic rock',
    heroImage: '/lalibela.jpg',
    heroAlt: 'Lalibela Rock Churches Ethiopia',
    duration: '3–5 Days',
    travelers: 'Solo · Couples · Groups',
    style: 'Heritage & Cultural',
    rating: '4.9',
    mapRegion: 'Northern Ethiopia',
    badge: 'UNESCO World Heritage',
    overview:
      'Lalibela is one of Africa\'s greatest architectural wonders — 11 monolithic medieval churches carved downward from solid volcanic rock in the 12th century, still actively used for worship today. This is a deeply spiritual and historically staggering destination that defines Ethiopian cultural identity.',
    highlights: [
      'Bet Giyorgis (St. George) Church — most iconic',
      'Bet Medhane Alem — largest rock church',
      'Bet Maryam — "House of Mary" frescoes',
      'Bet Golgotha — said to house Christ\'s tomb',
      'Night ceremony observation (with permission)',
      'White-clad priest & deacon encounters',
      'Lalibela market & local crafts',
      'Expert local heritage guide',
    ],
    itinerary: [
      { day: 1, title: 'Fly to Lalibela — Arrival & Orientation', description: 'Morning flight from Addis Ababa to Lalibela, hotel check-in, afternoon orientation and welcome by local guide, sunset panorama of the town.' },
      { day: 2, title: 'Northern Church Cluster', description: 'Full morning at the northern group of churches: Bet Medhane Alem, Bet Maryam, Bet Meskel, Bet Danaghel. Afternoon Bet Golgotha and Bet Michael cluster.' },
      { day: 3, title: 'Southeastern Cluster & Bet Giyorgis', description: 'Morning Bet Abba Libanos and Bet Gabriel-Rufael (fortress church), dramatic afternoon descent to the legendary Bet Giyorgis — the UNESCO icon. Early morning option for dawn ceremony.' },
      { day: 4, title: 'Nakuto Lab Cave Monastery & Local Culture', description: 'Half-day excursion to Nakuto Lab cave monastery (13th century treasures), afternoon Lalibela market, local tej house experience.' },
      { day: 5, title: 'Departure — Return to Addis Ababa', description: 'Morning flight back to Addis Ababa, optional Addis connecting tours.' },
    ],
    included: [
      'Return flights Addis Ababa – Lalibela',
      'Comfortable hotel accommodation (4 nights)',
      'All church entrance fees',
      'Expert local heritage guide (English & Amharic)',
      'All in-Lalibela transfers',
      'Breakfast daily',
    ],
    excluded: [
      'International flights to Ethiopia',
      'Personal photography permits (some churches)',
      'Lunch & dinners (unless specified)',
      'Gratuities',
    ],
    pricing: [
      { label: 'Standard', price: '850', currency: 'USD', features: ['Comfortable hotel', 'Group transfers', 'Guide included', 'Breakfast'] },
      { label: 'Premium Heritage', price: '1,400', currency: 'USD', highlight: true, features: ['Boutique lodge', 'Private transfers', 'Expert guide', 'Breakfast + 2 dinners', 'Night ceremony access'] },
      { label: 'Custom Group', price: 'On Request', currency: '', features: ['Church delegation / research group', 'Extended access & ceremonies', 'Custom itinerary'] },
    ],
  },

  // ─── SIMIEN ──────────────────────────────────────────────────────────────
  {
    slug: 'simien',
    category: 'ethiopia',
    title: 'Simien Mountains National Park',
    tagline: 'Trek alongside Gelada baboons and Ethiopian wolves across 1,500m escarpments',
    heroImage: '/simien.jpg',
    heroAlt: 'Simien Mountains Ethiopia',
    duration: '4–7 Days',
    travelers: 'Solo · Couples · Small Groups',
    style: 'Adventure & Nature',
    rating: '4.8',
    mapRegion: 'Northern Ethiopia',
    badge: 'Highland Wildlife Trek',
    overview:
      'The Simien Mountains are a UNESCO World Heritage Site and one of Africa\'s most spectacular highland landscapes. Dramatic escarpments drop over 1,500 meters, rare endemic wildlife roams free, and the air is crisp and invigorating. This is trekking in Africa at its most extraordinary.',
    highlights: [
      'Ras Dashen summit (highest point in Ethiopia, 4,550m)',
      'Gelada baboon troops at close range',
      'Ethiopian wolf — Africa\'s rarest canid',
      'Walia ibex on cliff edges',
      'Dramatic escarpment sunrise & sunset views',
      'Overnight camping under African stars',
      'Expert mountain guide & scout',
      'All camping/lodge equipment included',
    ],
    itinerary: [
      { day: 1, title: 'Arrive Gondar — Transfer to Park HQ (Debark)', description: 'Flight to Gondar, brief castle visit, afternoon drive to Debark park headquarters, equipment check, overnight lodge.' },
      { day: 2, title: 'First Trek — Sankaber Camp', description: 'Trek through open highland moorland, first gelada baboon troop encounter, dramatic escarpment views, overnight Sankaber camp.' },
      { day: 3, title: 'Ghenek — Heart of the Simiens', description: 'Trek to Ghenek viewpoint (highest accessible point at 3,636m), Ethiopian wolf sightings likely, walia ibex on cliffs, overnight camp.' },
      { day: 4, title: 'Imet Gogo Viewpoint & Return', description: 'Early morning hike to Imet Gogo (the most dramatic viewpoint), descent back toward Buyit Ras, cultural village visit.' },
      { day: 5, title: 'Return to Gondar & Departure', description: 'Final morning in the park, drive back to Gondar, afternoon Fasil Ghebbi castle tour, departure or overnight Gondar.' },
    ],
    included: [
      'Return flights Addis–Gondar',
      'Park entrance fees & scout fees',
      'Professional mountain guide',
      'All camping equipment & tents',
      'All meals during trek (breakfast, lunch, dinner)',
      'Vehicle support for luggage',
      'Lodge nights in Gondar',
    ],
    excluded: [
      'International flights to Ethiopia',
      'Personal trekking gear (boots, jacket)',
      'Ras Dashen summit extension (add-on)',
      'Gratuities for guide & scout',
    ],
    pricing: [
      { label: 'Standard Trek', price: '1,100', currency: 'USD', features: ['Shared guide', 'Camping accommodation', 'Full meals', 'Park fees'] },
      { label: 'Premium Trek', price: '1,800', currency: 'USD', highlight: true, features: ['Private guide + scout', 'Premium camp setup', 'Full meals', 'Gondar lodge nights', 'Ras Dashen option'] },
      { label: 'Custom Group', price: 'On Request', currency: '', features: ['Research / photography expeditions', 'Extended routes', 'Fully bespoke'] },
    ],
  },

  // ─── INDIA MEDICAL ───────────────────────────────────────────────────────
  {
    slug: 'india-medical',
    category: 'medical',
    title: 'Medical Tourism in India',
    tagline: 'World-class JCI-accredited hospitals — Apollo, Fortis, Max & Manipal',
    heroImage: '/india.jpg',
    heroAlt: 'India Medical Tourism Hospital',
    duration: 'Treatment Duration + 3–5 Days Recovery',
    travelers: 'Patient + Companion',
    style: 'Compassionate Care',
    rating: '4.9',
    mapRegion: 'South Asia — New Delhi · Mumbai · Bangalore',
    badge: 'Global Healthcare Travel',
    overview:
      'Roha Travel provides compassionate, end-to-end medical travel coordination for patients and their families traveling to world-class JCI-accredited hospitals in India. We understand that medical travel is far more than logistics — it requires trust, care, and precision. Our dedicated medical desk handles every detail, from doctor consultations to airport ambulance pickups.',
    highlights: [
      'Apollo, Fortis, Max & Manipal hospital partnerships',
      'Priority appointment with senior consultants',
      'Medical visa invitation letter & processing',
      'Airport ambulance or wheelchair transfer',
      'Patient-friendly hotel near hospital',
      'Dedicated Amharic-speaking coordinator on site',
      '24/7 medical desk emergency line',
      'Post-treatment wellness & recovery support',
    ],
    itinerary: [
      { day: 1, title: 'Pre-Departure Medical Coordination', description: 'Roha Medical Desk prepares your medical reports package, secures hospital appointment confirmation, processes medical visa invitation letter.' },
      { day: 2, title: 'Arrival in India — Airport & Hospital Transfer', description: 'VIP airport reception with Amharic coordinator, ambulance or executive transfer to hospital, check-in and initial medical assessment.' },
      { day: 3, title: 'Consultation & Diagnostic Phase', description: 'Senior consultant review, diagnostic tests, treatment plan confirmation, family briefing by medical team.' },
      { day: 4, title: 'Treatment / Procedure Day', description: 'Procedure or surgery as scheduled, family waiting area support, post-procedure ICU or ward care.' },
      { day: 5, title: 'Recovery & Medical Follow-up', description: 'Daily doctor rounds, physiotherapy if required, Roha coordinator visits daily, patient-friendly meals.' },
      { day: 6, title: 'Pre-Discharge Planning', description: 'Final consultant sign-off, medical report compilation, pharmacy prescription, instructions for home care.' },
      { day: 7, title: 'Departure & Follow-up Arrangement', description: 'Comfortable transfer to airport, Roha coordinates follow-up video consultations with Indian doctors, travel home.' },
    ],
    included: [
      'Return flights (Addis Ababa – India)',
      'Airport & hospital transfers',
      'Patient-friendly hotel accommodation',
      'Medical visa invitation letter',
      'Hospital appointment coordination',
      'Dedicated on-site Amharic coordinator',
      'Daily family liaison with medical team',
      '24/7 medical emergency support line',
    ],
    excluded: [
      'Hospital / treatment / surgery fees',
      'Medications & pharmacy costs',
      'Indian visa consulate fees',
      'Personal expenses',
      'Extended recovery hotel stays beyond plan',
    ],
    pricing: [
      { label: 'Basic Coordination', price: '800', currency: 'USD', features: ['Flights & transfers', 'Hospital appointment', 'Visa letter', '1 coordinator visit/day'] },
      { label: 'Full Concierge', price: '1,600', currency: 'USD', highlight: true, features: ['All above', 'Patient-friendly hotel', 'On-site Amharic coordinator', '24/7 emergency line', 'Post-discharge support'] },
      { label: 'VIP Medical', price: 'On Request', currency: '', features: ['Private hospital suite', 'Private nurse', 'Embassy fast-track visa', 'Full family accommodation'] },
    ],
  },

  // ─── ADVENTURE ───────────────────────────────────────────────────────────
  {
    slug: 'adventure',
    category: 'adventure',
    title: 'Adventure Paragliding & Paramotoring',
    tagline: 'Soar over Ethiopian rift valleys with certified international flight instructors',
    heroImage: '/paragliding.jpg',
    heroAlt: 'Paragliding Adventure Ethiopia',
    duration: '2–5 Days',
    travelers: 'Solo · Couples · Small Groups',
    style: 'Extreme Adventure',
    rating: '4.8',
    mapRegion: 'Ethiopian Rift Valley',
    badge: 'High-Aerial Thrill',
    overview:
      'Roha Travel\'s Adventure Division offers world-class paragliding and paramotoring experiences over Ethiopia\'s spectacular rift valleys, lakeside escarpments, and mountain ranges. All flights are conducted with certified international instructors using top-grade safety equipment. Zero prior experience needed for tandem flights.',
    highlights: [
      'Tandem paragliding — no experience required',
      'Paramotoring over rift valley lakes',
      'Certified international flight instructors',
      'Top-grade safety equipment & harnesses',
      'GoPro flight recording included',
      'Pre-flight safety briefing & training',
      'Stunning Ethiopian highland scenery',
      'Post-flight certificate of achievement',
    ],
    itinerary: [
      { day: 1, title: 'Arrival & Equipment Briefing', description: 'Transfer to launch site, full safety briefing with certified instructor, equipment fitting, ground training exercises, tandem test glide.' },
      { day: 2, title: 'First Tandem Paragliding Flight', description: 'Morning conditions check, tandem paragliding flight over rift valley escarpment (25–45 minutes), GoPro recording, debriefing session.' },
      { day: 3, title: 'Paramotoring Experience', description: 'Introduction to powered paramotoring, tandem flight over lake shore with instructor, aerial photography opportunity.' },
      { day: 4, title: 'Advanced Flight — Thermal Soaring', description: 'For returning flyers: thermal soaring techniques, extended ridge flights, solo flight assessment for experienced pilots.' },
      { day: 5, title: 'Certificate & Departure', description: 'Certificate of achievement presentation, farewell debrief, transfer back to Addis Ababa.' },
    ],
    included: [
      'All flight equipment & safety harnesses',
      'Certified international flight instructors',
      'GoPro flight recording',
      'Pre-flight ground training',
      'Transportation to/from launch sites',
      'Certificate of achievement',
      'Comprehensive flight insurance',
      'Snacks & refreshments at launch site',
    ],
    excluded: [
      'International flights to Ethiopia',
      'Hotel accommodation (can be arranged separately)',
      'Solo pilot certification course fees',
      'Personal accident insurance top-up',
    ],
    pricing: [
      { label: 'Single Tandem Flight', price: '280', currency: 'USD', features: ['1 paragliding flight', 'Instructor', 'Safety equipment', 'GoPro recording'] },
      { label: 'Full Adventure Package', price: '680', currency: 'USD', highlight: true, features: ['Paragliding + Paramotoring', 'Thermal soaring session', 'GoPro all flights', 'Certificate', 'Transfers included'] },
      { label: 'Group Expedition', price: 'On Request', currency: '', features: ['Groups 5+', 'Multi-day camp', 'Photography / film package', 'Custom routes'] },
    ],
  },
];

export function getPackageBySlug(slug: string): Package | undefined {
  return packages.find((p) => p.slug === slug);
}

export function getPackagesByCategory(category: Package['category']): Package[] {
  return packages.filter((p) => p.category === category);
}

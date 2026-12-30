export interface JaipurAttraction {
  id: string;
  name: string;
  area: string;
  category: "Fort" | "Palace" | "Temple" | "Museum" | "Lake" | "Market" | "Culture" | "Landmark";
  timing: string;
  entryFee: string;
  duration: string;
  bestTime: string;
  description: string;
  taxiTip: string;
}

export interface JaipurPackage {
  id: string;
  title: string;
  duration: string;
  category: "day" | "weekend" | "golden-triangle" | "pilgrimage";
  categoryLabel: string;
  badge?: string;
  sedanFare: string;
  suvFare: string;
  crystaFare: string;
  tempoFare?: string;
  route: string;
  description: string;
  highlights: string[];
  waMessage: string;
}

export interface JaipurAirportFare {
  destination: string;
  zone: "City" | "Outstation" | "Pilgrimage";
  distance: string;
  time: string;
  sedan: number;
  ertiga: number;
  crysta: number;
  note?: string;
}

export const jaipurAttractions: JaipurAttraction[] = [
  {
    id: "amer-fort",
    name: "Amer Fort (Amber Fort)",
    area: "Amer, North Jaipur",
    category: "Fort",
    timing: "8:00 AM – 5:30 PM (Light Show: evening)",
    entryFee: "₹100 (Indian) / ₹550 (Foreigner)",
    duration: "2.5 – 3 Hours",
    bestTime: "8:00 AM – 10:30 AM",
    description: "UNESCO-listed hilltop sandstone and marble citadel overlooking Maota Lake. Famous for the glittering Sheesh Mahal (Mirror Palace), Diwan-e-Aam, Ganesh Pol, and underground tunnel to Jaigarh Fort.",
    taxiTip: "Ask your chauffeur to drop you directly at the Suraj Pol upper courtyard parking via the rear road to skip the steep uphill walk."
  },
  {
    id: "hawa-mahal",
    name: "Hawa Mahal (Palace of Winds)",
    area: "Badi Choupad, Old City",
    category: "Palace",
    timing: "9:00 AM – 5:00 PM",
    entryFee: "₹50 (Indian) / ₹200 (Foreigner)",
    duration: "45 – 60 Mins",
    bestTime: "8:30 AM – 10:00 AM (sunrise facade light)",
    description: "Iconic five-storey pink sandstone honeycomb facade featuring 953 delicately latticed jharokha windows designed to keep royal chambers naturally cool in desert summers.",
    taxiTip: "The iconic front photograph is taken from rooftop cafés across Sireh Deori Bazaar; entry into the palace is from the rear gate."
  },
  {
    id: "city-palace",
    name: "City Palace Jaipur",
    area: "Tulsi Marg, Old City",
    category: "Palace",
    timing: "9:30 AM – 5:00 PM (Night Tour: 7:00 – 10:00 PM)",
    entryFee: "₹300 (Indian) / ₹1,000 (Foreigner) basic",
    duration: "2 – 2.5 Hours",
    bestTime: "10:00 AM – 12:30 PM",
    description: "The living royal residence of Jaipur's former Maharaja, blending Rajput, Mughal, and European architecture. Highlights include Pritam Niwas Chowk's four seasonal gates, Mubarak Mahal, and the Textile & Armoury museums.",
    taxiTip: "Covered by the same walled-city parking zone as Jantar Mantar — keep your cab parked once and walk between both monuments."
  },
  {
    id: "jantar-mantar",
    name: "Jantar Mantar Observatory",
    area: "Adjacent to City Palace",
    category: "Museum",
    timing: "9:00 AM – 5:00 PM",
    entryFee: "₹50 (Indian) / ₹200 (Foreigner)",
    duration: "1 – 1.5 Hours",
    bestTime: "11:00 AM – 1:00 PM (clear sun shadows)",
    description: "A UNESCO World Heritage astronomical observatory built in 1734 by Maharaja Sawai Jai Singh II, housing 19 giant stone instruments including the world's largest stone sundial (Samrat Yantra).",
    taxiTip: "Hiring a licensed monument guide at the counter transforms the experience by showing how each instrument measures time and eclipses."
  },
  {
    id: "nahargarh-fort",
    name: "Nahargarh Fort",
    area: "Aravalli Ridge, Above Old City",
    category: "Fort",
    timing: "10:00 AM – 5:30 PM (Sunset cafés open late)",
    entryFee: "₹50 (Indian) / ₹200 (Foreigner)",
    duration: "1.5 – 2 Hours",
    bestTime: "4:30 PM – 6:30 PM (Sunset over Pink City)",
    description: "Perched dramatically on the Aravalli cliffs, offering the most sweeping 180-degree sunset panorama over Jaipur. Explore Madhavendra Bhawan's interconnected queens' suites and stepwells.",
    taxiTip: "Book a cab that stays through sunset — app cabs rarely accept rides down from Nahargarh ridge after dark."
  },
  {
    id: "jaigarh-fort",
    name: "Jaigarh Fort (Victory Fort)",
    area: "Above Amer Fort",
    category: "Fort",
    timing: "9:00 AM – 4:30 PM",
    entryFee: "₹150 (Indian) / ₹300 (Foreigner)",
    duration: "1.5 Hours",
    bestTime: "11:00 AM – 1:00 PM",
    description: "Rugged military fortress connected to Amer Fort via subterranean passages. Home to Jaivana — the world's largest cannon on wheels — ancient water harvesting tanks, and cannon foundry.",
    taxiTip: "Combine Amer Fort, Jaigarh Fort, and Nahargarh Fort on a single ridge drive to save over 1.5 hours of Jaipur city traffic."
  },
  {
    id: "jal-mahal",
    name: "Jal Mahal (Water Palace)",
    area: "Man Sagar Lake, Amer Road",
    category: "Lake",
    timing: "Promenade open 24/7 (viewpoint only)",
    entryFee: "Free",
    duration: "20 – 30 Mins",
    bestTime: "Sunrise or illuminated evening (6:30 – 9:00 PM)",
    description: "An enchanting five-storey red sandstone palace appearing to float serenely in the middle of Man Sagar Lake, backed by the misty Nahargarh hills.",
    taxiTip: "Stop right on the Amer Road promenade on your way back from Amer Fort — ideal for family photos and local kulfi."
  },
  {
    id: "albert-hall",
    name: "Albert Hall Museum",
    area: "Ram Niwas Garden",
    category: "Museum",
    timing: "9:00 AM – 5:00 PM & 7:00 PM – 10:00 PM",
    entryFee: "₹40 (Indian) / ₹300 (Foreigner)",
    duration: "1 – 1.5 Hours",
    bestTime: "Evening 7:00 PM (lit facade) or Morning",
    description: "Rajasthan's oldest museum housed in a breathtaking Indo-Saracenic building. Features an Egyptian mummy, Persian carpets, miniature paintings, royal arms, and musical instruments.",
    taxiTip: "A night drive past the illuminated Albert Hall paired with Masala Chowk street food right next door is a classic Jaipur evening."
  },
  {
    id: "birla-mandir",
    name: "Birla Mandir (Laxmi Narayan Temple)",
    area: "Tilak Nagar, Moti Dungri",
    category: "Temple",
    timing: "6:00 AM – 12:00 PM, 3:00 PM – 9:00 PM",
    entryFee: "Free",
    duration: "45 Mins",
    bestTime: "Evening Aarti (6:30 – 8:00 PM)",
    description: "Pristine white marble temple set at the foot of Moti Dungri hill, glowing warmly under evening floodlights. Adorned with intricate mythological carvings and serene landscaped gardens.",
    taxiTip: "Easy to pair with Moti Dungri Ganesh Temple right next door — drop-off is steps from the entrance."
  },
  {
    id: "patrika-gate",
    name: "Patrika Gate",
    area: "Jawahar Circle, Near Airport",
    category: "Landmark",
    timing: "Open 24/7",
    entryFee: "Free",
    duration: "30 Mins",
    bestTime: "7:00 AM – 9:00 AM (empty corridors for photos)",
    description: "Jaipur's vibrant Ninth Gate showcasing hand-painted frescoes of every region of Rajasthan — from Shekhawati havelis to Mewar palaces and desert motifs.",
    taxiTip: "Located just 10 minutes from Jaipur International Airport (JAI), making it the perfect first or last stop before your flight."
  },
  {
    id: "panna-meena",
    name: "Panna Meena Ka Kund",
    area: "Near Amer Fort",
    category: "Landmark",
    timing: "7:00 AM – 6:00 PM",
    entryFee: "Free",
    duration: "20 – 30 Mins",
    bestTime: "Morning (8:00 – 10:00 AM)",
    description: "A remarkably symmetrical 16th-century stepwell (baori) featuring geometric criss-crossing stairways in ochre plaster right behind Amer Fort.",
    taxiTip: "Just 5 minutes from Amer Fort exit — pair it with Anokhi Museum of Hand Printing and Jagat Shiromani Temple."
  },
  {
    id: "galtaji-temple",
    name: "Galtaji Temple (Monkey Temple)",
    area: "Aravalli Hills, East Jaipur",
    category: "Temple",
    timing: "5:00 AM – 9:00 PM",
    entryFee: "Free",
    duration: "1 – 1.5 Hours",
    bestTime: "Early morning or late afternoon",
    description: "An ancient Hindu pilgrimage complex tucked inside a narrow Aravalli mountain pass with natural freshwater springs filling seven sacred kunds (bathing pools).",
    taxiTip: "Your cab can drive up to the eastern parking side (via Agra Road / Ghat ki Guni) to minimize uphill walking for seniors."
  },
  {
    id: "govind-dev-ji",
    name: "Govind Dev Ji Temple",
    area: "Jai Niwas Garden, City Palace",
    category: "Temple",
    timing: "7 jhanki slots (4:30 AM – 9:30 PM)",
    entryFee: "Free",
    duration: "45 Mins",
    bestTime: "Mangla Aarti (4:30 AM) or Shringar Aarti (9:30 AM)",
    description: "One of Jaipur's most revered Krishna temples located inside the City Palace complex, celebrated for vibrant devotional chants and centuries-old royal heritage.",
    taxiTip: "Check the daily jhanki darshan window before arriving so your driver times your drop smoothly."
  },
  {
    id: "chokhi-dhani",
    name: "Chokhi Dhani Ethnic Village",
    area: "Tonk Road, South Jaipur",
    category: "Culture",
    timing: "5:00 PM – 11:00 PM",
    entryFee: "₹800 – ₹1,400 per adult (includes dinner)",
    duration: "3 – 4 Hours",
    bestTime: "6:00 PM – 9:30 PM",
    description: "Award-winning Rajasthani cultural village offering folk dances (Ghoomar & Kalbeliya), puppet shows, camel rides, henna art, and an authentic unlimited Dal Baati Churma thali.",
    taxiTip: "Pre-arrange return wait time with your cab driver — Tonk Road is ~20 km from the city center and busy around 10 PM."
  },
  {
    id: "bapu-bazaar",
    name: "Johari & Bapu Bazaar",
    area: "Walled Pink City",
    category: "Market",
    timing: "10:30 AM – 8:30 PM",
    entryFee: "Free (shopping extra)",
    duration: "2 – 3 Hours",
    bestTime: "Late afternoon (4:00 – 7:30 PM)",
    description: "Jaipur's legendary shopping corridors — Bapu Bazaar for camel-leather mojaris, Bandhani textiles, and block-print quilts; Johari Bazaar for Kundan, Polki, and Meenakari jewelry.",
    taxiTip: "Bazaars are heavily congested inside the walls. Have your chauffeur drop you at Sanganeri Gate or New Gate and pick you up at a fixed landmark."
  }
];

export const jaipurSightseeingPackages = [
  {
    id: "half-day",
    title: "Half-Day Pink City Express",
    duration: "4 Hours / 40 KM",
    badge: "Best for Transit",
    sedan: "₹1,400",
    ertiga: "₹2,000",
    crysta: "₹2,800",
    tempo: "₹5,500",
    places: ["Hawa Mahal facade & photo stop", "City Palace & Jantar Mantar", "Jal Mahal promenade viewpoint", "Albert Hall Museum (exterior)"],
    note: "Ideal for travelers with a half-day layover before a flight at JAI or train at Jaipur Junction."
  },
  {
    id: "full-day-pink-city",
    title: "Full-Day Jaipur Classic Tour",
    duration: "8 Hours / 80 KM",
    badge: "Most Popular",
    featured: true,
    sedan: "₹2,200",
    ertiga: "₹3,200",
    crysta: "₹4,500",
    tempo: "₹8,000",
    places: ["Amer Fort & Panna Meena Kund", "Jal Mahal & Hawa Mahal", "City Palace & Jantar Mantar", "Albert Hall, Birla Mandir & Patrika Gate"],
    note: "Our flagship sightseeing cab covering all 8 iconic Pink City monuments with doorstep hotel pickup."
  },
  {
    id: "royal-forts-12hr",
    title: "Extended Royal Forts & Chokhi Dhani",
    duration: "12 Hours / 120 KM",
    badge: "Complete Day",
    sedan: "₹3,000",
    ertiga: "₹4,200",
    crysta: "₹5,800",
    tempo: "₹10,500",
    places: ["Amer Fort, Jaigarh Fort & Nahargarh sunset", "City Palace, Hawa Mahal & Jantar Mantar", "Johari / Bapu Bazaar shopping drop", "Chokhi Dhani dinner wait & return drop"],
    note: "No rushing — includes evening sunset at Nahargarh or village dinner drop-and-wait at Chokhi Dhani."
  },
  {
    id: "ajmer-jaipur-sameday",
    title: "Same-Day Ajmer ↔ Jaipur Tour",
    duration: "Full Day Round-Trip (~290 KM)",
    badge: "From Ajmer / Pushkar",
    sedan: "₹3,200",
    ertiga: "₹4,500",
    crysta: "₹6,500",
    tempo: "₹11,500",
    places: ["NH 48 expressway pickup at 7:00 AM", "Amer Fort, Jal Mahal & Hawa Mahal", "City Palace, Jantar Mantar & Birla Mandir", "Same-night return drop in Ajmer"],
    note: "Perfect for Ajmer & Pushkar visitors who want a complete Pink City day trip without booking an overnight hotel."
  }
];

export const jaipurAirportFares: JaipurAirportFare[] = [
  { destination: "Malviya Nagar / Jawahar Circle / Patrika Gate", zone: "City", distance: "5 – 8 km", time: "15 – 20 mins", sedan: 550, ertiga: 850, crysta: 1300 },
  { destination: "Tonk Road / Sitapura / Chokhi Dhani", zone: "City", distance: "10 – 15 km", time: "25 – 35 mins", sedan: 700, ertiga: 1050, crysta: 1600 },
  { destination: "C-Scheme / MI Road / Civil Lines / Jaipur Junction", zone: "City", distance: "12 – 15 km", time: "30 – 40 mins", sedan: 750, ertiga: 1100, crysta: 1650 },
  { destination: "Mansarovar / Vaishali Nagar / Sindhi Camp", zone: "City", distance: "14 – 18 km", time: "35 – 45 mins", sedan: 850, ertiga: 1200, crysta: 1800 },
  { destination: "Old Pink City (Bapu Bazaar / Hawa Mahal / Bani Park)", zone: "City", distance: "14 – 17 km", time: "40 – 50 mins", sedan: 850, ertiga: 1250, crysta: 1850 },
  { destination: "Amer Road / Kukas Luxury Resorts (Fairmont, Leela, Taj)", zone: "City", distance: "25 – 32 km", time: "55 – 70 mins", sedan: 1300, ertiga: 1850, crysta: 2600 },
  { destination: "Kishangarh Marble Dumping Yard / KQH", zone: "Outstation", distance: "110 km", time: "2 Hours", sedan: 1800, ertiga: 2700, crysta: 4000, note: "Direct via NH 48" },
  { destination: "Ajmer City / Ajmer Sharif Dargah / Station", zone: "Pilgrimage", distance: "135 km", time: "2.25 – 2.5 Hours", sedan: 1999, ertiga: 3000, crysta: 4500, note: "Direct Terminal 2 Pickup" },
  { destination: "Pushkar Holy Lake & Brahma Temple", zone: "Pilgrimage", distance: "150 km", time: "2.5 – 3 Hours", sedan: 2400, ertiga: 3400, crysta: 5000, note: "Fixed one-way drop" },
  { destination: "Khatu Shyam Ji Temple", zone: "Pilgrimage", distance: "90 km", time: "2 Hours", sedan: 1800, ertiga: 2600, crysta: 3800, note: "Round-trip darshan available" },
  { destination: "Ranthambore National Park (Sawai Madhopur)", zone: "Outstation", distance: "180 km", time: "3.5 Hours", sedan: 3200, ertiga: 4400, crysta: 6200, note: "Safari lodge doorstep drop" },
  { destination: "Agra (Taj Mahal) via NH 21", zone: "Outstation", distance: "240 km", time: "4.5 Hours", sedan: 3800, ertiga: 5200, crysta: 7200, note: "Optional Fatehpur Sikri stop" },
  { destination: "Delhi / Gurugram / IGI Airport (T1, T2, T3)", zone: "Outstation", distance: "270 km", time: "4.5 – 5 Hours", sedan: 3999, ertiga: 5500, crysta: 7800, note: "Via NH 48 or NE-4 Expressway" }
];

export const jaipurTourPackages: JaipurPackage[] = [
  {
    id: "pkg-pink-city-1d",
    title: "1-Day Pink City Highlights Tour",
    duration: "1 Day (8 Hrs / 80 KM)",
    category: "day",
    categoryLabel: "Day Tour",
    badge: "Bestseller",
    sedanFare: "₹2,200",
    suvFare: "₹3,200",
    crystaFare: "₹4,500",
    tempoFare: "₹8,000",
    route: "Jaipur Hotel → Amer Fort → Jal Mahal → Hawa Mahal → City Palace → Jantar Mantar → Birla Mandir",
    description: "Cover Jaipur's unmissable UNESCO monuments and royal heritage landmarks in one well-paced AC chauffeur-driven day.",
    highlights: ["Doorstep pickup from hotel, JAI Airport, or station", "No rush — flexible photo & lunch breaks", "Local chauffeur with walled-city drop know-how"],
    waMessage: "Hello! I want to book the 1-Day Jaipur Pink City Highlights Tour. Please share cab availability and exact quote."
  },
  {
    id: "pkg-jaipur-ajmer-pushkar-1d",
    title: "Same-Day Jaipur → Ajmer Sharif & Pushkar Trip",
    duration: "1 Day (Full Return ~300 KM)",
    category: "pilgrimage",
    categoryLabel: "Pilgrimage",
    badge: "Top Pilgrim Choice",
    sedanFare: "₹3,400",
    suvFare: "₹4,800",
    crystaFare: "₹6,800",
    tempoFare: "₹12,000",
    route: "Jaipur → Ajmer Sharif Dargah → Pushkar Lake & Brahma Temple → Savitri Ropeway → Jaipur",
    description: "Our signature intercity pilgrimage day trip via the smooth 6-lane NH 48 expressway with optional Kishangarh Dumping Yard stop.",
    highlights: ["Early 7:00 AM Jaipur pickup, back by 8:30 PM", "Ziyarat & Darshan wait time included", "Optional white marble yard photo halt"],
    waMessage: "Hello! I want to book the Same-Day Jaipur to Ajmer Sharif & Pushkar Trip. Please share fare and availability."
  },
  {
    id: "pkg-khatu-salasar-1d",
    title: "Jaipur → Khatu Shyam Ji & Salasar Balaji Darshan",
    duration: "1 Day (Round-Trip ~360 KM)",
    category: "pilgrimage",
    categoryLabel: "Pilgrimage",
    sedanFare: "₹3,800",
    suvFare: "₹5,200",
    crystaFare: "₹7,500",
    tempoFare: "₹13,500",
    route: "Jaipur → Khatu Shyam Ji → Salasar Balaji → Jaipur",
    description: "Dedicated spiritual round-trip cab connecting Jaipur with Rajasthan's two most revered devotional shrines in a single day.",
    highlights: ["Early morning departure to beat temple queues", "Clean AC cab with elder-friendly boarding", "Zero rush darshan waiting window"],
    waMessage: "Hello! I want to book the Jaipur to Khatu Shyam Ji & Salasar Balaji same-day cab tour. Please share rates."
  },
  {
    id: "pkg-jaipur-2d",
    title: "2-Day Complete Jaipur Royal Experience",
    duration: "2 Days / 1 Night",
    category: "weekend",
    categoryLabel: "Weekend",
    badge: "Recommended",
    sedanFare: "₹4,400",
    suvFare: "₹6,200",
    crystaFare: "₹8,800",
    tempoFare: "₹15,500",
    route: "Day 1: Old Pink City & Bazaars • Day 2: Amer, Jaigarh, Nahargarh Sunset & Chokhi Dhani",
    description: "Relaxed two-day pace giving you time for royal forts, museums, authentic Rajasthani food, walled-city shopping, and an evening cultural village dinner.",
    highlights: ["Includes Nahargarh sunset & Chokhi Dhani wait", "Optimized route order to skip rush-hour traffic", "Chauffeur recommendations for authentic dining"],
    waMessage: "Hello! I want to book the 2-Day Complete Jaipur Royal Experience cab package. Please share details."
  },
  {
    id: "pkg-jaipur-ajmer-pushkar-3d",
    title: "3-Day Jaipur + Ajmer + Pushkar Heritage Circuit",
    duration: "3 Days / 2 Nights",
    category: "weekend",
    categoryLabel: "Weekend",
    sedanFare: "₹7,800",
    suvFare: "₹10,800",
    crystaFare: "₹15,000",
    tempoFare: "₹26,000",
    route: "Jaipur (2 Days) → Kishangarh Marble Yard → Ajmer Sharif → Pushkar Lake & Dunes",
    description: "Blend royal Rajput forts with Sufi peace at Ajmer Sharif and sacred sunset ghats in Pushkar across three effortless days.",
    highlights: ["Covers both Pink City heritage & Ajmer-Pushkar", "Experienced highway & local driver throughout", "Flexible pickup/drop at JAI Airport or Ajmer"],
    waMessage: "Hello! I am interested in the 3-Day Jaipur + Ajmer + Pushkar Heritage Circuit cab package."
  },
  {
    id: "pkg-jaipur-ranthambore-3d",
    title: "3-Day Jaipur & Ranthambore Tiger Safari Tour",
    duration: "3 Days / 2 Nights",
    category: "weekend",
    categoryLabel: "Weekend",
    sedanFare: "₹8,500",
    suvFare: "₹11,500",
    crystaFare: "₹16,200",
    route: "Jaipur Forts (1.5 Days) → Sawai Madhopur / Ranthambore Fort & Safari Resort Drop",
    description: "Pair Jaipur's royal palaces with thrilling Bengal tiger safaris and jungle lodges in Ranthambore National Park.",
    highlights: ["Smooth drive via Tonk Highway / NE-4 corridor", "Resort-to-resort transfers with luggage", "Guidance on safari timing & morning buffer"],
    waMessage: "Hello! I want a cab quote for the 3-Day Jaipur & Ranthambore Tiger Safari Tour."
  },
  {
    id: "pkg-golden-triangle-4d",
    title: "4-Day Golden Triangle (Delhi – Agra – Jaipur)",
    duration: "4 Days / 3 Nights",
    category: "golden-triangle",
    categoryLabel: "Golden Triangle",
    badge: "Iconic India",
    sedanFare: "₹13,500",
    suvFare: "₹18,000",
    crystaFare: "₹25,000",
    tempoFare: "₹42,000",
    route: "Delhi / IGI Airport → Agra (Taj Mahal) → Fatehpur Sikri → Abhaneri → Jaipur",
    description: "India's most celebrated tourist circuit with one dedicated AC cab, polite English/Hindi-speaking chauffeur, and zero luggage hassles.",
    highlights: ["All-India Tourist Permit commercial vehicle", "Transparent toll, parking & border tax breakdown", "Start or end in Delhi, Agra, or Jaipur"],
    waMessage: "Hello! Please share a detailed quote for the 4-Day Golden Triangle (Delhi – Agra – Jaipur) cab package."
  },
  {
    id: "pkg-golden-triangle-pushkar-5d",
    title: "5-Day Golden Triangle + Ajmer & Pushkar Grand Tour",
    duration: "5 Days / 4 Nights",
    category: "golden-triangle",
    categoryLabel: "Golden Triangle",
    sedanFare: "₹16,500",
    suvFare: "₹22,000",
    crystaFare: "₹30,500",
    tempoFare: "₹52,000",
    route: "Delhi → Agra → Jaipur → Ajmer Sharif → Pushkar → Return to Jaipur / Delhi",
    description: "Elevate the classic Golden Triangle with a spiritual finale in Ajmer Sharif Dargah and sacred Pushkar — ideal for families and NRI visitors.",
    highlights: ["Seamless 5-city chauffeur itinerary", "Covers Taj Mahal, Amer Fort, Dargah & Brahma Temple", "Dedicated Ajmer-based fleet support 24/7"],
    waMessage: "Hello! Please send itinerary & quote for the 5-Day Golden Triangle + Ajmer & Pushkar Tour."
  }
];

export const jaipurPagesList = [
  { href: "/jaipur-sightseeing-taxi/", title: "Jaipur Sightseeing Taxi", desc: "Half-day, full-day & royal forts cab tours" },
  { href: "/jaipur-airport-taxi/", title: "Jaipur Airport (JAI) Taxi", desc: "24/7 Terminal 1 & 2 pickups & drops" },
  { href: "/jaipur-tour-packages/", title: "Jaipur Tour Packages", desc: "Day trips, Ranthambore & Golden Triangle" },
  { href: "/ajmer-to-jaipur-taxi/", title: "Ajmer to Jaipur Taxi", desc: "Fixed ₹1,999 one-way NH 48 cab" },
  { href: "/jaipur-to-delhi-taxi/", title: "Jaipur to Delhi / IGI Taxi", desc: "Via NH 48 & Delhi–Mumbai Expressway" },
  { href: "/jaipur-to-agra-taxi/", title: "Jaipur to Agra Taxi", desc: "Taj Mahal, Fatehpur Sikri & Abhaneri" }
];

export const jaipurBlogsList = [
  { href: "/blog/places-to-visit-in-jaipur-complete-guide-2026/", title: "Best Places to Visit in Jaipur 2026 — Top 15 Forts & Palaces" },
  { href: "/blog/jaipur-2-day-itinerary-travel-guide-2026/", title: "Perfect 2-Day Jaipur Itinerary & Cab Cost Guide" },
  { href: "/blog/best-food-and-markets-in-jaipur-shopping-guide/", title: "Best Food & Shopping Markets in Jaipur 2026" },
  { href: "/blog/jaipur-to-ajmer-pushkar-same-day-trip-guide/", title: "Jaipur to Ajmer & Pushkar Same-Day Trip Guide" },
  { href: "/blog/best-time-to-visit-jaipur-weather-festivals-2026/", title: "Best Time to Visit Jaipur — Weather & Festivals" },
  { href: "/blog/jaipur-to-ajmer-taxi-guide-highway-nh48/", title: "Jaipur to Ajmer NH 48 Highway & Tolls Guide" }
];

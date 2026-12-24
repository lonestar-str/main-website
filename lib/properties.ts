export interface Property {
  id: string;
  slug: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  bedrooms: number;
  bathrooms: number;
  maxGuests: number;
  propertyType: "house" | "townhome" | "condo";
  description: string;
  amenities: string[];
  images: string[];
  airbnbUrl: string;
  vrboUrl: string;
  bookingUrl: string;
  featured: boolean;
}

export const properties: Property[] = [
  // ── HOUSTON, TX ──────────────────────────────────────────────────────────────
  {
    id: "prop-001",
    slug: "stassen-st-houston",
    name: "Stassen House",
    address: "4425 Stassen St.",
    city: "Houston",
    state: "TX",
    zip: "77051",
    bedrooms: 3,
    bathrooms: 2,
    maxGuests: 8,
    propertyType: "house",
    description:
      "A welcoming single-storey home in a quiet Houston neighborhood, comfortably sleeping up to 8 guests across three spacious bedrooms. The open layout and fully equipped kitchen make it ideal for families or group getaways. Enjoy easy access to Houston's major attractions just minutes from the front door.",
    amenities: ["WiFi", "Kitchen", "Parking", "Washer/Dryer", "Air Conditioning", "Backyard"],
    images: [
      "https://source.unsplash.com/800x600/?house,interior",
      "https://source.unsplash.com/800x600/?house,texas",
      "https://source.unsplash.com/800x600/?house,cozy",
    ],
    airbnbUrl: "#",
    vrboUrl: "#",
    bookingUrl: "#",
    featured: true,
  },
  {
    id: "prop-002",
    slug: "peerless-townhome-c-houston",
    name: "Peerless Townhome C",
    address: "6740 Peerless St., Unit C",
    city: "Houston",
    state: "TX",
    zip: "77021",
    bedrooms: 3,
    bathrooms: 3.5,
    maxGuests: 8,
    propertyType: "townhome",
    description:
      "This stylish multi-floor townhome offers three bedrooms and three and a half bathrooms, giving each guest their own space and privacy. Located in the vibrant 77021 corridor of Houston, you are close to great dining, parks, and the Texas Medical Center. The modern layout across multiple floors provides a true home-away-from-home feel.",
    amenities: ["WiFi", "Kitchen", "Parking", "Washer/Dryer", "Air Conditioning", "Multiple Floors"],
    images: [
      "https://source.unsplash.com/800x600/?townhome,interior",
      "https://source.unsplash.com/800x600/?townhome,modern",
      "https://source.unsplash.com/800x600/?townhome,texas",
    ],
    airbnbUrl: "#",
    vrboUrl: "#",
    bookingUrl: "#",
    featured: true,
  },
  {
    id: "prop-003",
    slug: "peerless-townhome-a-houston",
    name: "Peerless Townhome A",
    address: "6742 Peerless St., Unit A",
    city: "Houston",
    state: "TX",
    zip: "77021",
    bedrooms: 3,
    bathrooms: 3.5,
    maxGuests: 8,
    propertyType: "townhome",
    description:
      "Spacious and thoughtfully designed, this townhome on Peerless St. offers three bedrooms and three and a half bathrooms spread across multiple levels. Perfect for groups of up to 8, it sits in a lively Houston neighborhood within reach of the city's best amenities. The generous layout ensures everyone has room to relax and unwind.",
    amenities: ["WiFi", "Kitchen", "Parking", "Washer/Dryer", "Air Conditioning", "Multiple Floors"],
    images: [
      "https://source.unsplash.com/800x600/?townhome,interior",
      "https://source.unsplash.com/800x600/?townhome,cozy",
      "https://source.unsplash.com/800x600/?townhome,modern",
    ],
    airbnbUrl: "#",
    vrboUrl: "#",
    bookingUrl: "#",
    featured: false,
  },
  {
    id: "prop-004",
    slug: "blodgett-condo-houston",
    name: "Blodgett Condo",
    address: "1508 Blodgett St.",
    city: "Houston",
    state: "TX",
    zip: "77004",
    bedrooms: 1,
    bathrooms: 1,
    maxGuests: 3,
    propertyType: "condo",
    description:
      "A sleek and cozy condo in Houston's Museum District, perfectly suited for solo travelers, couples, or a small group of up to 3. The building offers elevator access and secure parking, putting you steps from world-class museums, Hermann Park, and the Medical Center. Ideal for business stays or a weekend city escape.",
    amenities: ["WiFi", "Kitchen", "Parking", "Air Conditioning", "Elevator Access"],
    images: [
      "https://source.unsplash.com/800x600/?condo,interior",
      "https://source.unsplash.com/800x600/?condo,modern",
      "https://source.unsplash.com/800x600/?condo,houston",
    ],
    airbnbUrl: "#",
    vrboUrl: "#",
    bookingUrl: "#",
    featured: false,
  },
  {
    id: "prop-005",
    slug: "belfort-ave-houston",
    name: "Belfort Avenue House",
    address: "10922 Belfort Ave.",
    city: "Houston",
    state: "TX",
    zip: "77099",
    bedrooms: 4,
    bathrooms: 2,
    maxGuests: 8,
    propertyType: "house",
    description:
      "A generous four-bedroom home on Belfort Avenue that sleeps up to 8 guests with ease. The open-plan living areas and two full bathrooms make it a stress-free choice for families or corporate groups visiting southwest Houston. Ample parking and a private backyard round out this comfortable retreat.",
    amenities: ["WiFi", "Kitchen", "Parking", "Washer/Dryer", "Air Conditioning", "Backyard"],
    images: [
      "https://source.unsplash.com/800x600/?house,interior",
      "https://source.unsplash.com/800x600/?house,modern",
      "https://source.unsplash.com/800x600/?house,backyard",
    ],
    airbnbUrl: "#",
    vrboUrl: "#",
    bookingUrl: "#",
    featured: false,
  },

  // ── KATY, TX ─────────────────────────────────────────────────────────────────
  {
    id: "prop-006",
    slug: "anthony-hay-ln-katy",
    name: "Anthony-Hay Lane House",
    address: "2654 Anthony-Hay Ln.",
    city: "Katy",
    state: "TX",
    zip: "77449",
    bedrooms: 3,
    bathrooms: 2,
    maxGuests: 8,
    propertyType: "house",
    description:
      "Nestled in one of Katy's most sought-after neighborhoods, this three-bedroom home is a perfect base for exploring the Greater Houston area. Up to 8 guests will enjoy the spacious layout, well-equipped kitchen, and private backyard. Katy Mills Mall, top-rated schools, and major highways are all within easy reach.",
    amenities: ["WiFi", "Kitchen", "Parking", "Washer/Dryer", "Air Conditioning", "Backyard"],
    images: [
      "https://source.unsplash.com/800x600/?house,texas",
      "https://source.unsplash.com/800x600/?house,interior",
      "https://source.unsplash.com/800x600/?house,cozy",
    ],
    airbnbUrl: "#",
    vrboUrl: "#",
    bookingUrl: "#",
    featured: false,
  },
  {
    id: "prop-007",
    slug: "sedgecreek-dr-katy",
    name: "Sedgecreek Estate",
    address: "19518 Sedgecreek Dr.",
    city: "Katy",
    state: "TX",
    zip: "77449",
    bedrooms: 6,
    bathrooms: 3.5,
    maxGuests: 18,
    propertyType: "house",
    description:
      "Our largest property, this impressive two-storey house offers six bedrooms and three and a half bathrooms, comfortably hosting groups of up to 18. Set in a premier Katy subdivision, it is the ultimate choice for large family reunions, corporate retreats, or multi-family vacations. The spacious common areas, full kitchen, and backyard make every stay memorable.",
    amenities: ["WiFi", "Kitchen", "Parking", "Washer/Dryer", "Air Conditioning", "Backyard"],
    images: [
      "https://source.unsplash.com/800x600/?house,luxury",
      "https://source.unsplash.com/800x600/?house,texas",
      "https://source.unsplash.com/800x600/?house,modern",
    ],
    airbnbUrl: "#",
    vrboUrl: "#",
    bookingUrl: "#",
    featured: true,
  },
  {
    id: "prop-008",
    slug: "silversmith-ln-katy",
    name: "Silversmith Lane House",
    address: "23922 Silversmith Ln.",
    city: "Katy",
    state: "TX",
    zip: "77493",
    bedrooms: 3,
    bathrooms: 1,
    maxGuests: 6,
    propertyType: "house",
    description:
      "A charming three-bedroom home in west Katy, ideal for smaller groups of up to 6 looking for a comfortable and affordable stay. The bright interior and private parking make it a practical pick for both leisure and business travelers. You will be minutes from shopping, dining, and the LaCenterra at Cinco Ranch.",
    amenities: ["WiFi", "Kitchen", "Parking", "Washer/Dryer", "Air Conditioning", "Backyard"],
    images: [
      "https://source.unsplash.com/800x600/?house,cozy",
      "https://source.unsplash.com/800x600/?house,interior",
      "https://source.unsplash.com/800x600/?house,backyard",
    ],
    airbnbUrl: "#",
    vrboUrl: "#",
    bookingUrl: "#",
    featured: false,
  },
  {
    id: "prop-009",
    slug: "elkana-deane-ln-katy",
    name: "Elkana Deane House",
    address: "22802 Elkana Deane Ln.",
    city: "Katy",
    state: "TX",
    zip: "77449",
    bedrooms: 4,
    bathrooms: 2,
    maxGuests: 10,
    propertyType: "house",
    description:
      "Spacious and move-in ready, this four-bedroom Katy home sleeps up to 10 guests and is built for comfort. The two full bathrooms, fully stocked kitchen, and private backyard make it equally suited to family trips and corporate extended stays. It is positioned in a quiet, well-maintained neighborhood with easy freeway access.",
    amenities: ["WiFi", "Kitchen", "Parking", "Washer/Dryer", "Air Conditioning", "Backyard"],
    images: [
      "https://source.unsplash.com/800x600/?house,modern",
      "https://source.unsplash.com/800x600/?house,texas",
      "https://source.unsplash.com/800x600/?house,interior",
    ],
    airbnbUrl: "#",
    vrboUrl: "#",
    bookingUrl: "#",
    featured: true,
  },

  // ── ROSENBERG, TX ────────────────────────────────────────────────────────────
  {
    id: "prop-010",
    slug: "hawthorne-pasture-rosenberg",
    name: "Hawthorne Pasture House",
    address: "623 Hawthorne Pasture Rd.",
    city: "Rosenberg",
    state: "TX",
    zip: "77471",
    bedrooms: 3,
    bathrooms: 2.5,
    maxGuests: 10,
    propertyType: "house",
    description:
      "A well-appointed three-bedroom home in Rosenberg with two and a half bathrooms and room for up to 10 guests. The generous living space and private backyard are great for gatherings, while the Fort Bend County location keeps you connected to both Sugar Land and the Houston metro. A solid, comfortable choice for any group.",
    amenities: ["WiFi", "Kitchen", "Parking", "Washer/Dryer", "Air Conditioning", "Backyard"],
    images: [
      "https://source.unsplash.com/800x600/?house,texas",
      "https://source.unsplash.com/800x600/?house,cozy",
      "https://source.unsplash.com/800x600/?house,interior",
    ],
    airbnbUrl: "#",
    vrboUrl: "#",
    bookingUrl: "#",
    featured: false,
  },
  {
    id: "prop-011",
    slug: "rainflower-springs-rosenberg",
    name: "Rainflower Springs House",
    address: "3334 Rainflower Springs Ln.",
    city: "Rosenberg",
    state: "TX",
    zip: "77471",
    bedrooms: 3,
    bathrooms: 2.5,
    maxGuests: 10,
    propertyType: "house",
    description:
      "Set in a peaceful Rosenberg community, this three-bedroom home features two and a half bathrooms and sleeps up to 10 comfortably. The bright, well-designed interior gives guests everything they need for a relaxing stay, from a fully equipped kitchen to a private backyard. It is a great match for families or project teams on extended assignments.",
    amenities: ["WiFi", "Kitchen", "Parking", "Washer/Dryer", "Air Conditioning", "Backyard"],
    images: [
      "https://source.unsplash.com/800x600/?house,interior",
      "https://source.unsplash.com/800x600/?house,modern",
      "https://source.unsplash.com/800x600/?house,cozy",
    ],
    airbnbUrl: "#",
    vrboUrl: "#",
    bookingUrl: "#",
    featured: false,
  },

  // ── SUGAR LAND, TX ───────────────────────────────────────────────────────────
  {
    id: "prop-012",
    slug: "dawncrest-way-sugar-land",
    name: "Dawncrest House",
    address: "16318 Dawncrest Way",
    city: "Sugar Land",
    state: "TX",
    zip: "77498",
    bedrooms: 4,
    bathrooms: 2,
    maxGuests: 10,
    propertyType: "house",
    description:
      "A beautiful four-bedroom home in one of Texas's top-ranked cities, Sugar Land, accommodating up to 10 guests. The neighborhood is known for its safety, excellent schools, and proximity to First Colony Mall and the Houston metro. Guests enjoy a spacious layout, two full bathrooms, and a private backyard perfect for evening relaxation.",
    amenities: ["WiFi", "Kitchen", "Parking", "Washer/Dryer", "Air Conditioning", "Backyard"],
    images: [
      "https://source.unsplash.com/800x600/?house,luxury",
      "https://source.unsplash.com/800x600/?house,modern",
      "https://source.unsplash.com/800x600/?house,texas",
    ],
    airbnbUrl: "#",
    vrboUrl: "#",
    bookingUrl: "#",
    featured: true,
  },

  // ── FULSHEAR, TX ─────────────────────────────────────────────────────────────
  {
    id: "prop-013",
    slug: "silver-thistle-fulshear",
    name: "Silver Thistle House",
    address: "6022 Silver Thistle Ln.",
    city: "Fulshear",
    state: "TX",
    zip: "77441",
    bedrooms: 4,
    bathrooms: 3,
    maxGuests: 10,
    propertyType: "house",
    description:
      "Experience the charm of Fulshear, one of the fastest-growing communities in the Houston area, in this stunning four-bedroom, three-bathroom home. Up to 10 guests can spread out across thoughtfully designed spaces, from the open kitchen and living room to the private backyard retreat. It is the perfect blend of suburban tranquility and modern comfort.",
    amenities: ["WiFi", "Kitchen", "Parking", "Washer/Dryer", "Air Conditioning", "Backyard"],
    images: [
      "https://source.unsplash.com/800x600/?house,modern",
      "https://source.unsplash.com/800x600/?house,luxury",
      "https://source.unsplash.com/800x600/?house,interior",
    ],
    airbnbUrl: "#",
    vrboUrl: "#",
    bookingUrl: "#",
    featured: true,
  },
];

// ── Helper functions ──────────────────────────────────────────────────────────

export function getPropertyBySlug(slug: string): Property | undefined {
  return properties.find((p) => p.slug === slug);
}

export function getFeaturedProperties(): Property[] {
  return properties.filter((p) => p.featured);
}

export function getPropertiesByCity(city: string): Property[] {
  return properties.filter((p) => p.city.toLowerCase() === city.toLowerCase());
}

export const CITIES = ["Houston", "Katy", "Rosenberg", "Sugar Land", "Fulshear"] as const;

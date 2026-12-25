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
  photoCategories?: {
    exterior?: string[];
    kitchen?: string[];
    living?: string[];
    dining?: string[];
    bedrooms?: string[];
    bathrooms?: string[];
    outdoor?: string[];
    other?: string[];
  };
  airbnbUrl?: string;
  vrboUrl?: string;
  featured: boolean;
}

export const properties: Property[] = [
  // ── HOUSTON, TX ──────────────────────────────────────────────────────────────
  {
    id: "prop-001",
    slug: "stassen-st-houston",
    name: "Stassen House",
    address: "Near Bricker Park",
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
      "/properties/stassenl5.jpg",
      "/properties/stassenk.jpg",
      "/properties/stassene2.jpg",
      "/properties/stassenr1.jpg",
      "/properties/stassend.jpg",
    ],
    photoCategories: {
      exterior: [
        "/properties/stassene2.jpg",
        "/properties/stassene3.jpg",
        "/properties/stassene4.jpg",
        "/properties/stassene.jpg",
        "/properties/stassene1.webp",
      ],
      kitchen: [
        "/properties/stassenk.jpg",
      ],
      living: [
        "/properties/stassenl1.jpg",
        "/properties/stassenl.jpg",
        "/properties/stassenl2.jpg",
        "/properties/stassenl3.jpg",
        "/properties/stassenl4.jpg",
        "/properties/stassenl5.jpg",
        "/properties/stassenl6.jpg",
      ],
      dining: [
        "/properties/stassend1.jpg",
        "/properties/stassend.jpg",
        "/properties/stassend2.jpg",
        "/properties/stassend3.webp",
      ],
      bedrooms: [
        "/properties/stassenr1.jpg",
        "/properties/stassenr.jpg",
        "/properties/stassenr2.jpg",
        "/properties/stassenr3.jpg",
        "/properties/stassenr4.jpg",
      ],
      bathrooms: [
        "/properties/stassenb1.jpg",
        "/properties/stassenb.jpg",
      ],
      other: [
        "/properties/stasseno3.jpg",
        "/properties/stasseno4.jpg",
        "/properties/stasseno.jpg",
        "/properties/stasseno1.jpg",
        "/properties/stasseno2.jpg",
      ],
    },
    airbnbUrl: "https://airbnb.com/h/stassen",
    vrboUrl: "https://www.vrbo.com/4034088?dateless=true",
    featured: true,
  },
  {
    id: "prop-002",
    slug: "peerless-townhome-c-houston",
    name: "Peerless Townhome C",
    address: "Near Calloway Park",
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
      "/properties/pl1.jpg",
      "/properties/pk1.jpg",
      "/properties/pe1.jpg",
    ],
    photoCategories: {
      exterior: [
        "/properties/pe1.jpg",
        "/properties/pe2.jpg",
        "/properties/pe3.jpg",
        "/properties/pe4.jpg",
      ],
      kitchen: [
        "/properties/pk1.jpg",
        "/properties/pk2.jpg",
        "/properties/pk3.jpg",
        "/properties/pk4.jpg",
      ],
      living: [
        "/properties/pl1.jpg",
        "/properties/pl2.jpg",
        "/properties/pl3.jpg",
      ],
      bedrooms: [
        "/properties/pr1.jpg",
        "/properties/pr2.jpg",
        "/properties/pr3.jpg",
        "/properties/pr4.jpg",
        "/properties/pr5.jpg",
        "/properties/pr6.jpg",
        "/properties/pr7.jpg",
        "/properties/pr8.jpg",
      ],
      bathrooms: [
        "/properties/pb1.jpg",
        "/properties/pb2.jpg",
        "/properties/pb3.jpg",
        "/properties/pb4.jpg",
        "/properties/pb5.jpg",
        "/properties/pb6.jpg",
      ],
      other: [
        "/properties/pf1.jpg",
        "/properties/pf2.jpg",
        "/properties/pi1.jpg",
        "/properties/pi2.jpg",
        "/properties/pi3.jpg",
        "/properties/pi4.jpg",
        "/properties/pi5.jpg",
        "/properties/pi6.jpg",
        "/properties/pi7.jpg",
        "/properties/pi8.jpg",
        "/properties/pi9.jpg",
        "/properties/po1.jpg",
        "/properties/po2.jpg",
        "/properties/po3.jpg",
        "/properties/po4.jpg",
        "/properties/po5.jpg",
      ],
    },
    airbnbUrl: "https://airbnb.com/h/peerlessc",
    vrboUrl: "https://www.vrbo.com/4989700?dateless=true",
    featured: true,
  },
  {
    id: "prop-003",
    slug: "peerless-townhome-a-houston",
    name: "Peerless Townhome A",
    address: "Near Calloway Park",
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
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
    ],
    airbnbUrl: "#",
    vrboUrl: "https://www.vrbo.com/4993257?dateless=true",
    featured: false,
  },
  {
    id: "prop-004",
    slug: "blodgett-condo-houston",
    name: "Blodgett Condo",
    address: "Museum District, Houston",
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
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&h=600&fit=crop",
    ],
    airbnbUrl: "https://airbnb.com/h/blogett",
    vrboUrl: "https://www.vrbo.com/11982881ha?dateless=true",
    featured: false,
  },
  {
    id: "prop-005",
    slug: "belfort-ave-houston",
    name: "Belfort Avenue House",
    address: "Southwest Houston",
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
      "https://images.unsplash.com/photo-1576941089067-2de3c901e126?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&h=600&fit=crop",
    ],
    airbnbUrl: "https://airbnb.com/h/westbellfort",
    vrboUrl: "https://www.vrbo.com/5562928?dateless=true",
    featured: false,
  },

  // ── KATY, TX ─────────────────────────────────────────────────────────────────
  {
    id: "prop-006",
    slug: "anthony-hay-ln-katy",
    name: "Anthony-Hay Lane House",
    address: "Katy, TX",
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
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&h=600&fit=crop",
    ],
    airbnbUrl: "https://airbnb.com/h/anthonyhays",
    vrboUrl: "#",
    featured: false,
  },
  {
    id: "prop-007",
    slug: "sedgecreek-dr-katy",
    name: "Sedgecreek Estate",
    address: "Near Willow Fork Country Club",
    city: "Katy",
    state: "TX",
    zip: "77449",
    bedrooms: 6,
    bathrooms: 3.5,
    maxGuests: 18,
    propertyType: "house",
    description:
      "Our largest property, this impressive two-storey house offers six bedrooms and three and a half bathrooms, comfortably hosting groups of up to 18. Set in a premier Katy subdivision, it is the ultimate choice for large family reunions, corporate retreats, or multi-family vacations. The spacious common areas, full kitchen, and backyard make every stay memorable.",
    amenities: ["WiFi", "Kitchen", "Parking", "Washer/Dryer", "Air Conditioning", "Backyard", "Multiple Floors"],
    images: [
      "/properties/sl1.jpg",
      "/properties/se1.jpg",
      "/properties/sb1.jpg",
    ],
    photoCategories: {
      exterior: ["/properties/se1.jpg", "/properties/se2.jpg", "/properties/se3.jpg"],
      kitchen: ["/properties/sk1.jpg", "/properties/sk2.jpg"],
      living: ["/properties/sl1.jpg", "/properties/sl2.jpg"],
      dining: ["/properties/sd1.jpg"],
      bathrooms: ["/properties/sb1.jpg", "/properties/sb2.jpg", "/properties/sb3.jpg", "/properties/sb4.jpg", "/properties/sb5.jpg", "/properties/sb6.jpg"],
      other: ["/properties/si1.jpg", "/properties/si2.jpg", "/properties/si3.jpg", "/properties/si4.jpg", "/properties/si5.jpg", "/properties/si6.jpg"],
    },
    airbnbUrl: "https://airbnb.com/h/sedgecreek",
    vrboUrl: "https://www.vrbo.com/5193189?dateless=true",
    featured: true,
  },
  {
    id: "prop-008",
    slug: "silversmith-ln-katy",
    name: "Silversmith Lane House",
    address: "West Katy, TX",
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
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=600&fit=crop",
    ],
    airbnbUrl: "https://airbnb.com/h/silversmith23922",
    vrboUrl: "https://www.vrbo.com/2500513?dateless=true",
    featured: false,
  },
  {
    id: "prop-009",
    slug: "elkana-deane-ln-katy",
    name: "Elkana Deane House",
    address: "Elkana, Katy",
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
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1576941089067-2de3c901e126?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
    ],
    airbnbUrl: "https://airbnb.com/h/elkana",
    vrboUrl: "https://www.vrbo.com/2630601?dateless=true",
    featured: true,
  },

  // ── ROSENBERG, TX ────────────────────────────────────────────────────────────
  {
    id: "prop-010",
    slug: "hawthorne-pasture-rosenberg",
    name: "Hawthorne Pasture House",
    address: "Hawthorne, Rosenberg",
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
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&h=600&fit=crop",
    ],
    airbnbUrl: "https://airbnb.com/h/aaa110lofts",
    vrboUrl: "https://www.vrbo.com/3274355?dateless=true",
    featured: false,
  },
  {
    id: "prop-011",
    slug: "rainflower-springs-rosenberg",
    name: "Rainflower Springs House",
    address: "Near Smart Financial Centre",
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
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1576941089067-2de3c901e126?w=800&h=600&fit=crop",
    ],
    airbnbUrl: "https://airbnb.com/h/rainflower",
    vrboUrl: "https://www.vrbo.com/3936730?dateless=true",
    featured: false,
  },

  // ── SUGAR LAND, TX ───────────────────────────────────────────────────────────
  {
    id: "prop-012",
    slug: "dawncrest-way-sugar-land",
    name: "Dawncrest House",
    address: "Dawncrest, Sugar Land",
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
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=600&fit=crop",
    ],
    airbnbUrl: "https://airbnb.com/h/sue110",
    vrboUrl: "https://www.vrbo.com/5541726?dateless=true",
    featured: true,
  },

  // ── FULSHEAR, TX ─────────────────────────────────────────────────────────────
  {
    id: "prop-013",
    slug: "silver-thistle-fulshear",
    name: "Silver Thistle House",
    address: "Fulshear, TX",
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
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop",
    ],
    airbnbUrl: "#",
    vrboUrl: "#",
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

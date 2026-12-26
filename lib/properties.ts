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
  locationHighlight: string;
  rentalType?: "student" | "room-only" | "full";
  amenities: string[];
  images: string[];
  photoCategories?: {
    exterior?: string[];
    kitchen?: string[];
    living?: string[];
    dining?: string[];
    bedrooms?: string[];
    bathrooms?: string[];
    interior?: string[];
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
    locationHighlight: "15 mins from FIFA World Cup 2026 Stadium · Near Bricker Park",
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
    locationHighlight: "3 mins from Hermann Park · 5 mins from NRG Stadium · Near Calloway Park",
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
        "/properties/po1.jpg",
        "/properties/po2.jpg",
        "/properties/po3.jpg",
        "/properties/po4.jpg",
        "/properties/po5.jpg",
      ],
      interior: [
        "/properties/pi1.jpg",
        "/properties/pi2.jpg",
        "/properties/pi3.jpg",
        "/properties/pi4.jpg",
        "/properties/pi5.jpg",
        "/properties/pi6.jpg",
        "/properties/pi7.jpg",
        "/properties/pi8.jpg",
        "/properties/pi9.jpg",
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
    locationHighlight: "3 mins from Hermann Park · 5 mins from NRG Stadium · Near Calloway Park",
    amenities: ["WiFi", "Kitchen", "Parking", "Washer/Dryer", "Air Conditioning", "Multiple Floors"],
    images: [
      "/properties/peerl1.jpg",
      "/properties/peerk1.jpg",
      "/properties/peere1.jpg",
    ],
    photoCategories: {
      exterior: [
        "/properties/peere1.jpg",
        "/properties/peere2.jpg",
        "/properties/peere3.jpg",
      ],
      kitchen: [
        "/properties/peerk1.jpg",
        "/properties/peerk2.jpg",
        "/properties/peerk3.jpg",
        "/properties/peerk4.jpg",
      ],
      living: [
        "/properties/peerl1.jpg",
        "/properties/peerl2.jpg",
        "/properties/peerl3.jpg",
        "/properties/peerl4.jpg",
      ],
      bedrooms: [
        "/properties/peerr1.jpg",
        "/properties/peerr2.jpg",
        "/properties/peerr3.jpg",
        "/properties/peerr4.jpg",
        "/properties/peerr5.jpg",
        "/properties/peerr6.jpg",
        "/properties/peerr7.jpg",
        "/properties/peerr8.jpg",
        "/properties/peerr9.jpg",
      ],
      bathrooms: [
        "/properties/peerb1.jpg",
        "/properties/peerb2.jpg",
        "/properties/peerb3.jpg",
        "/properties/peerb4.jpg",
        "/properties/peerb5.jpg",
        "/properties/peerb6.jpg",
      ],
      other: [
        "/properties/peero1.jpg",
        "/properties/peero2.jpg",
        "/properties/peero3.jpg",
        "/properties/peero4.jpg",
        "/properties/peero5.jpg",
      ],
      interior: [
        "/properties/peeri1.jpg",
        "/properties/peeri2.jpg",
        "/properties/peeri3.jpg",
        "/properties/peeri4.jpg",
        "/properties/peeri5.jpg",
        "/properties/peeri6.jpg",
        "/properties/peeri7.jpg",
        "/properties/peeri8.jpg",
        "/properties/peeri9.jpg",
      ],
    },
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
    locationHighlight: "Walking distance to Houston Museum District · Near Peggy Park & Station Museum",
    amenities: ["WiFi", "Kitchen", "Parking", "Air Conditioning", "Elevator Access"],
    images: [
      "/properties/bl1.jpg",
      "/properties/bk1.jpg",
      "/properties/be1.jpg",
    ],
    photoCategories: {
      exterior: [
        "/properties/be1.jpg",
      ],
      kitchen: [
        "/properties/bk1.jpg",
      ],
      living: [
        "/properties/bl1.jpg",
        "/properties/bl2.jpg",
        "/properties/bl3.jpg",
      ],
      bedrooms: [
        "/properties/br1.jpg",
        "/properties/br2.jpg",
      ],
      bathrooms: [
        "/properties/bb1.jpg",
        "/properties/bb2.jpg",
      ],
      interior: [
        "/properties/bi1.jpg",
      ],
      other: [
        "/properties/bo1.jpg",
        "/properties/bo2.jpg",
      ],
    },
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
    locationHighlight: "8 mins from Sugar Land Town Square · Near Parkglen Civic Center",
    amenities: ["WiFi", "Kitchen", "Parking", "Washer/Dryer", "Air Conditioning", "Backyard"],
    images: [
      "/properties/bell1.jpg",
      "/properties/belk1.jpg",
      "/properties/belr1.jpg",
    ],
    photoCategories: {
      kitchen: [
        "/properties/belk1.jpg",
        "/properties/belk2.jpg",
      ],
      living: [
        "/properties/bell1.jpg",
        "/properties/bell2.jpg",
      ],
      dining: [
        "/properties/beld1.jpg",
      ],
      bedrooms: [
        "/properties/belr1.jpg",
        "/properties/belr2.jpg",
        "/properties/belr3.jpg",
        "/properties/belr4.jpg",
        "/properties/belr5.jpg",
        "/properties/belr6.jpg",
        "/properties/belr7.jpg",
        "/properties/belr8.jpg",
        "/properties/belr9.jpg",
        "/properties/belr10.jpg",
      ],
      bathrooms: [
        "/properties/belb1.jpg",
        "/properties/belb2.jpg",
        "/properties/belb3.jpg",
      ],
      interior: [
        "/properties/beli1.jpg",
        "/properties/beli2.jpg",
        "/properties/beli3.jpg",
      ],
    },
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
    locationHighlight: "In Katy's residential setting · 5 mins from Katy Mills Mall · Free parking",
    amenities: ["WiFi", "Kitchen", "Parking", "Washer/Dryer", "Air Conditioning", "Backyard"],
    images: [
      "/properties/al1.jpeg",
      "/properties/ak1.jpg",
      "/properties/ae1.jpeg",
    ],
    photoCategories: {
      exterior: [
        "/properties/ae1.jpeg",
        "/properties/ae2.jpeg",
      ],
      kitchen: [
        "/properties/ak1.jpg",
        "/properties/ak2.jpg",
        "/properties/ak3.jpg",
      ],
      living: [
        "/properties/al1.jpeg",
        "/properties/al2.jpg",
        "/properties/al3.jpeg",
        "/properties/al4.jpg",
      ],
      dining: [
        "/properties/ad1.jpg",
        "/properties/ad2.jpg",
      ],
      bedrooms: [
        "/properties/ar1.jpeg",
        "/properties/ar2.jpg",
        "/properties/ar3.jpg",
        "/properties/ar4.jpeg",
        "/properties/ar5.jpeg",
        "/properties/ar6.jpeg",
        "/properties/ar7.jpeg",
      ],
      bathrooms: [
        "/properties/ab1.jpg",
        "/properties/ab2.jpg",
        "/properties/ab3.jpg",
        "/properties/ab4.jpeg",
      ],
      interior: [
        "/properties/ai1.jpg",
        "/properties/ai2.jpg",
      ],
    },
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
    locationHighlight: "Near Pine Forest Country Club · 20 mins from Katy Mills Mall · Heart of Katy's Westfield",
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
      other: [],
      interior: ["/properties/si1.jpg", "/properties/si2.jpg", "/properties/si3.jpg", "/properties/si4.jpg", "/properties/si5.jpg", "/properties/si6.jpg"],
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
    locationHighlight: "2 mins from Katy Grand · 3 mins from Andretti Karting & Games · Around Katy",
    amenities: ["WiFi", "Kitchen", "Parking", "Washer/Dryer", "Air Conditioning", "Backyard"],
    images: [
      "/properties/ssl1.jpg",
      "/properties/ssk1.jpg",
      "/properties/sse1.jpg",
    ],
    photoCategories: {
      exterior: [
        "/properties/sse1.jpg",
        "/properties/sse2.jpg",
        "/properties/sse3.jpg",
        "/properties/sse4.jpg",
        "/properties/sse5.jpg",
        "/properties/sse6.jpg",
        "/properties/sse7.jpg",
        "/properties/sse8.jpg",
        "/properties/sse9.jpg",
      ],
      kitchen: [
        "/properties/ssk1.jpg",
        "/properties/ssk2.jpg",
        "/properties/ssk3.jpg",
        "/properties/ssk4.jpg",
        "/properties/ssk5.jpg",
      ],
      living: [
        "/properties/ssl1.jpg",
      ],
      dining: [
        "/properties/ssd1.jpg",
      ],
      bedrooms: [
        "/properties/ssr1.jpg",
        "/properties/ssr2.jpg",
        "/properties/ssr3.jpg",
        "/properties/ssr4.jpg",
        "/properties/ssr5.jpg",
      ],
      bathrooms: [
        "/properties/ssb1.jpg",
        "/properties/ssb2.jpg",
        "/properties/ssb3.jpg",
      ],
      interior: [
        "/properties/ssi1.jpg",
        "/properties/ssi2.jpg",
        "/properties/ssi3.jpg",
        "/properties/ssi4.jpg",
        "/properties/ssi5.jpg",
      ],
      other: [
        "/properties/sso1.jpg",
        "/properties/sso2.jpg",
        "/properties/sso3.jpg",
        "/properties/sso4.jpg",
        "/properties/sso5.jpg",
        "/properties/sso6.jpg",
      ],
    },
    airbnbUrl: "https://airbnb.com/h/silversmith23922",
    vrboUrl: "https://www.vrbo.com/2500513?dateless=true",
    featured: false,
  },
  {
    id: "prop-009",
    slug: "elkana-deane-ln-katy",
    name: "Elkana Deane House",
    address: "Elkana Area",
    city: "Katy",
    state: "TX",
    zip: "77449",
    bedrooms: 4,
    bathrooms: 2,
    maxGuests: 10,
    propertyType: "house",
    description:
      "Spacious and move-in ready, this four-bedroom Katy home sleeps up to 10 guests and is built for comfort. The two full bathrooms, fully stocked kitchen, and private backyard make it equally suited to family trips and corporate extended stays. It is positioned in a quiet, well-maintained neighborhood with easy freeway access.",
    locationHighlight: "Near a neighborhood park · 8 mins from Katy Grand · Katy Mills & Katy Asian Town nearby",
    amenities: ["WiFi", "Kitchen", "Parking", "Washer/Dryer", "Air Conditioning", "Backyard"],
    images: [
      "/properties/ell1.jpg",
      "/properties/elk1.jpg",
      "/properties/ele1.jpg",
    ],
    photoCategories: {
      exterior: [
        "/properties/ele1.jpg",
        "/properties/ele2.jpg",
        "/properties/ele3.jpg",
        "/properties/ele4.jpg",
        "/properties/ele5.jpg",
      ],
      kitchen: [
        "/properties/elk1.jpg",
        "/properties/elk2.jpg",
        "/properties/elk3.jpg",
      ],
      living: [
        "/properties/ell1.jpg",
        "/properties/ell2.jpg",
        "/properties/ell3.jpg",
      ],
      dining: [
        "/properties/eld1.jpg",
        "/properties/eld2.jpg",
        "/properties/eld3.jpg",
      ],
      bedrooms: [
        "/properties/elr1.jpg",
        "/properties/elr2.jpg",
        "/properties/elr3.jpg",
        "/properties/elr4.jpg",
        "/properties/elr5.jpg",
      ],
      bathrooms: [
        "/properties/elb1.jpg",
        "/properties/elb2.jpg",
        "/properties/elb3.jpg",
      ],
      interior: [
        "/properties/eli1.jpg",
        "/properties/eli2.jpg",
      ],
      other: [
        "/properties/elo1.jpg",
        "/properties/elo2.jpg",
      ],
    },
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
    locationHighlight: "2 mins from Fort Bend County Fairgrounds · Near a neighborhood park",
    amenities: ["WiFi", "Kitchen", "Parking", "Washer/Dryer", "Air Conditioning", "Backyard"],
    images: [
      "/properties/hl1.jpg",
      "/properties/hk1.jpg",
      "/properties/he1.jpg",
    ],
    photoCategories: {
      exterior: [
        "/properties/he1.jpg",
        "/properties/he2.jpg",
      ],
      kitchen: [
        "/properties/hk1.jpg",
        "/properties/hk2.jpg",
        "/properties/hk3.jpg",
      ],
      living: [
        "/properties/hl1.jpg",
        "/properties/hl2.jpg",
        "/properties/hl3.jpg",
        "/properties/hl4.jpg",
        "/properties/hl5.jpg",
      ],
      dining: [
        "/properties/hd1.jpg",
        "/properties/hd2.jpg",
      ],
      bedrooms: [
        "/properties/hr1.jpg",
        "/properties/hr2.jpg",
        "/properties/hr3.jpg",
        "/properties/hr4.jpg",
      ],
      bathrooms: [
        "/properties/hb1.jpg",
        "/properties/hb2.jpg",
        "/properties/hb3.jpg",
        "/properties/hb4.jpg",
      ],
      interior: [
        "/properties/hi1.jpg",
        "/properties/hi2.jpg",
        "/properties/hi3.jpg",
        "/properties/hi4.jpg",
        "/properties/hi5.jpg",
        "/properties/hi6.jpg",
        "/properties/hi7.jpg",
        "/properties/hi8.jpg",
      ],
      other: [
        "/properties/ho1.jpg",
        "/properties/ho2.jpg",
        "/properties/ho3.jpg",
        "/properties/ho4.jpg",
      ],
    },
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
    locationHighlight: "Near Smart Financial Centre · 11 mins from Constellation Field",
    amenities: ["WiFi", "Kitchen", "Parking", "Washer/Dryer", "Air Conditioning", "Backyard"],
    images: [
      "/properties/rfl1.jpg",
      "/properties/rfk1.jpg",
      "/properties/rfe1.jpg",
    ],
    photoCategories: {
      exterior: [
        "/properties/rfe1.jpg",
      ],
      kitchen: [
        "/properties/rfk1.jpg",
        "/properties/rfk2.jpg",
        "/properties/rfk3.jpg",
        "/properties/rfk4.jpg",
        "/properties/rfk5.jpg",
        "/properties/rfk6.jpg",
        "/properties/rfk7.jpg",
      ],
      living: [
        "/properties/rfl1.jpg",
        "/properties/rfl2.jpg",
        "/properties/rfl3.jpg",
        "/properties/rfl4.jpg",
        "/properties/rfl5.jpg",
        "/properties/rfl6.jpg",
      ],
      dining: [
        "/properties/rfd1.jpg",
        "/properties/rfd2.jpg",
      ],
      bedrooms: [
        "/properties/rfr1.jpg",
        "/properties/rfr2.jpg",
        "/properties/rfr3.jpg",
        "/properties/rfr4.jpg",
        "/properties/rfr5.jpg",
        "/properties/rfr6.jpg",
        "/properties/rfr7.jpg",
        "/properties/rfr8.jpg",
        "/properties/rfr9.jpg",
        "/properties/rfr10.jpg",
        "/properties/rfr11.jpg",
        "/properties/rfr12.jpg",
        "/properties/rfr13.jpg",
        "/properties/rfr14.jpg",
      ],
      bathrooms: [
        "/properties/rfb1.jpg",
        "/properties/rfb2.jpg",
        "/properties/rfb3.jpg",
      ],
      interior: [
        "/properties/rfi1.jpg",
        "/properties/rfi2.jpg",
        "/properties/rfi3.jpg",
      ],
      other: [
        "/properties/rfo1.jpg",
        "/properties/rfo2.jpg",
      ],
    },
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
    locationHighlight: "6 mins from Cullinan Park · Near Duhacsek Village Green Park · Sugar Land",
    amenities: ["WiFi", "Kitchen", "Parking", "Washer/Dryer", "Air Conditioning", "Backyard"],
    images: [
      "/properties/dcl1.jpg",
      "/properties/dck1.jpg",
      "/properties/dce1.jpg",
    ],
    photoCategories: {
      exterior: [
        "/properties/dce1.jpg",
        "/properties/dce2.jpg",
        "/properties/dce3.jpg",
        "/properties/dce4.jpg",
      ],
      kitchen: [
        "/properties/dck1.jpg",
      ],
      living: [
        "/properties/dcl1.jpg",
        "/properties/dcl2.jpg",
      ],
      dining: [
        "/properties/dcd1.jpg",
      ],
      bedrooms: [
        "/properties/dcr1.jpg",
        "/properties/dcr2.jpg",
        "/properties/dcr3.jpg",
        "/properties/dcr4.jpg",
        "/properties/dcr5.jpg",
        "/properties/dcr6.jpg",
        "/properties/dcr7.jpg",
        "/properties/dcr8.jpg",
        "/properties/dcr9.jpg",
      ],
      bathrooms: [
        "/properties/dcb1.jpg",
        "/properties/dcb2.jpg",
      ],
    },
    airbnbUrl: "https://airbnb.com/h/sue110",
    vrboUrl: "https://www.vrbo.com/5541726?dateless=true",
    featured: true,
  },

  // ── FULSHEAR, TX ─────────────────────────────────────────────────────────────
  {
    id: "prop-013",
    slug: "higgins-st-houston",
    name: "Higgins House",
    address: "Near University of Houston",
    city: "Houston",
    state: "TX",
    zip: "77033",
    bedrooms: 3,
    bathrooms: 2,
    maxGuests: 3,
    propertyType: "house",
    description:
      "A comfortable home steps from the University of Houston, offering private rooms with attached bathrooms for students and young professionals. All utilities are included — WiFi, electricity, water, and gas — making budgeting simple with one flat monthly payment. Quick access to Downtown Houston, I-45, and TX-288 makes this an ideal base for anyone studying or working in the area.",
    locationHighlight: "Minutes from University of Houston · Quick access to Downtown via I-45 & TX-288",
    amenities: ["WiFi", "Kitchen", "Parking", "All Utilities Included", "Air Conditioning", "Private Bathrooms"],
    rentalType: "student",
    images: [
      "/properties/hgi.jpg",
      "/properties/hgk.jpg",
      "/properties/hgb.jpg",
    ],
    photoCategories: {
      kitchen: [
        "/properties/hgk.jpg",
      ],
      bathrooms: [
        "/properties/hgb.jpg",
      ],
      interior: [
        "/properties/hgi.jpg",
        "/properties/hgi2.jpg",
        "/properties/hgi3.jpg",
      ],
    },
    featured: false,
  },

  // ── HOUSTON, TX (Additional) ─────────────────────────────────────────────────
  {
    id: "prop-014",
    slug: "yellowstone-houston",
    name: "Yellowstone House",
    address: "Near Texas Medical Center",
    city: "Houston",
    state: "TX",
    zip: "77051",
    bedrooms: 4,
    bathrooms: 3,
    maxGuests: 4,
    propertyType: "house",
    description:
      "A beautiful modern home just minutes from the Texas Medical Center and Downtown Houston. This spacious 4-bedroom property features private bathrooms for extra privacy and convenience, modern touches throughout, and a fully equipped kitchen. With convenient Metro bus access and proximity to major universities, it is an ideal choice for professionals, families, or anyone looking for comfortable Houston living.",
    locationHighlight: "Minutes from Texas Medical Center · Near Metro bus stops & Downtown Houston",
    rentalType: "room-only",
    amenities: ["WiFi", "Kitchen", "Parking", "Washer/Dryer", "Air Conditioning", "Dishwasher", "Private Bathrooms"],
    images: [
      "/properties/yl1.webp",
      "/properties/yk1.webp",
      "/properties/ye1.webp",
    ],
    photoCategories: {
      exterior: [
        "/properties/ye1.webp",
      ],
      kitchen: [
        "/properties/yk1.webp",
        "/properties/yk2.webp",
        "/properties/yk3.webp",
      ],
      living: [
        "/properties/yl1.webp",
        "/properties/yl2.webp",
      ],
      bedrooms: [
        "/properties/yr1.webp",
        "/properties/yr2.webp",
        "/properties/yr2-1.webp",
        "/properties/yr3.webp",
        "/properties/yr3-1.webp",
        "/properties/yr4.webp",
        "/properties/yr4-1.webp",
        "/properties/yr5.webp",
      ],
      bathrooms: [
        "/properties/yb1.webp",
        "/properties/yb1-1.webp",
        "/properties/yb2.webp",
        "/properties/yb3.webp",
        "/properties/yb4.webp",
        "/properties/yb5.webp",
        "/properties/yb6.webp",
      ],
      interior: [
        "/properties/yi1.webp",
      ],
      other: [
        "/properties/yo1.webp",
        "/properties/yo2.webp",
        "/properties/yo3.webp",
        "/properties/yo4.webp",
        "/properties/yo5.webp",
        "/properties/yo6.webp",
        "/properties/yo7.webp",
        "/properties/yo8.webp",
      ],
    },
    featured: false,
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

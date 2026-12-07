export const heroData = {
  image: "/assets/images/home/hero/bg.jpg",
  imageAlt: "Engineers inspecting industrial equipment",
  titleLineOne: "Enabling industries",
  titleLineTwo: "across the Middle East.",
  buttons: [
    { label: "Explore Industries", href: "#", variant: "secondary" },
    { label: "Talk to an Expert", href: "#", variant: "outline" },
  ] as const,
};

// ---------- Regional scale: the map network ----------
// pixel coords on region.jpg (1843×1022); re-fit if image changes

type RegionMarket = {
  id: string;
  name: string;
  // platform centre
  site: [number, number];
  // pill dot; lines and rings connect here
  pin: [number, number];
  // which side of the dot the label opens on
  side: "left" | "right";
  // capability dots follow a front edge of the platform
  dots: { front: [number, number]; toward: [number, number] };
  // country-level counts
  facilities: {
    asu: number;
    asuUpcoming: number;
    co2: number;
    co2Upcoming: number;
    atc: number;
    plant: number;
    sites: number;
  };
};

type RegionLayer = {
  // map highlight: production | distribution | people | innovation
  id: "production" | "distribution" | "people" | "innovation";
  title: string;
  heading: string;
  body: string;
  lead: { value: string; unit?: string; label?: string; labelBold: string };
  // still: show value as written, no count-up
  facts: { value?: string; label: string; still?: boolean }[];
  buttons: { label: string; href: string }[];
};

const regionMarkets: RegionMarket[] = [
  {
    id: "tr",
    name: "Turkey",
    site: [466, 193],
    pin: [475, 56],
    side: "right",
    dots: { front: [451, 230], toward: [546, 190.5] },
    facilities: { asu: 0, asuUpcoming: 0, co2: 0, co2Upcoming: 0, atc: 0, plant: 0, sites: 4 },
  },
  {
    id: "iq",
    name: "Iraq",
    site: [872, 288],
    pin: [879, 186],
    side: "right",
    dots: { front: [871, 311], toward: [927, 287] },
    facilities: { asu: 1, asuUpcoming: 0, co2: 0, co2Upcoming: 0, atc: 0, plant: 0, sites: 3 },
  },
  {
    id: "jo",
    name: "Jordan",
    site: [662, 396],
    pin: [671, 273],
    side: "right",
    dots: { front: [657, 424], toward: [723, 396.5] },
    facilities: { asu: 1, asuUpcoming: 0, co2: 0, co2Upcoming: 0, atc: 0, plant: 0, sites: 3 },
  },
  {
    id: "kw",
    name: "Kuwait",
    site: [1024, 462],
    pin: [1037, 346],
    side: "right",
    dots: { front: [1025, 492], toward: [963, 459.5] },
    facilities: { asu: 2, asuUpcoming: 0, co2: 1, co2Upcoming: 0, atc: 0, plant: 0, sites: 4 },
  },
  {
    id: "eg",
    name: "Egypt",
    site: [254, 580],
    pin: [276, 453],
    side: "right",
    dots: { front: [249, 618], toward: [330, 580.5] },
    facilities: { asu: 0, asuUpcoming: 1, co2: 0, co2Upcoming: 0, atc: 0, plant: 0, sites: 4 },
  },
  {
    id: "sa",
    name: "KSA",
    site: [871, 677],
    pin: [891, 544],
    side: "right",
    dots: { front: [872, 714], toward: [799, 675] },
    facilities: { asu: 0, asuUpcoming: 1, co2: 1, co2Upcoming: 1, atc: 1, plant: 1, sites: 7 },
  },
  {
    id: "bh",
    name: "Bahrain",
    site: [1324, 630],
    pin: [1318, 540],
    side: "left",
    dots: { front: [1328, 654], toward: [1371.5, 634] },
    facilities: { asu: 0, asuUpcoming: 1, co2: 0, co2Upcoming: 0, atc: 0, plant: 0, sites: 2 },
  },
  {
    id: "qa",
    name: "Qatar",
    site: [1459, 650],
    pin: [1460, 563],
    side: "right",
    dots: { front: [1460, 669], toward: [1418.5, 649] },
    facilities: { asu: 0, asuUpcoming: 0, co2: 0, co2Upcoming: 0, atc: 0, plant: 0, sites: 2 },
  },
  {
    id: "ae",
    name: "UAE",
    site: [1623, 678],
    pin: [1634, 591],
    side: "right",
    dots: { front: [1624, 698], toward: [1665, 679.5] },
    facilities: { asu: 2, asuUpcoming: 1, co2: 1, co2Upcoming: 1, atc: 0, plant: 0, sites: 6 },
  },
  {
    id: "om",
    name: "Oman",
    site: [1605, 798],
    pin: [1545, 731],
    side: "left",
    dots: { front: [1600, 831], toward: [1540, 797] },
    facilities: { asu: 0, asuUpcoming: 0, co2: 0, co2Upcoming: 0, atc: 0, plant: 0, sites: 2 },
  },
];

const regionLayers: RegionLayer[] = [
  {
    id: "production",
    title: "Local Production & Regional Capacity",
    heading: "Production close to demand. Capacity across the region.",
    body: "Strengthening product availability and proximity through localized production, with regional capacity providing additional depth and backup.",
    lead: { value: "35+", label: "Manufacturing and", labelBold: "filling sites" },
    facts: [
      { value: "10", label: "ASUs" },
      { value: "30+", label: "Molecules" },
      { value: "XX CO₂", label: "decarbonization plants" },
    ],
    buttons: [{ label: "See the network", href: "#" }],
  },
  {
    id: "distribution",
    title: "Cross-Border Supply & Distribution",
    heading: "Multi-source supply. Built for resilience.",
    body: "Enabling greater agility, faster response and stronger supply resilience as requirements change across markets.",
    lead: { value: "1,300+", label: "Rolling", labelBold: "assets" },
    facts: [
      { value: "XX", label: "Cylinders" },
      { value: "XX", label: "Pipelines & on-site supply" },
    ],
    buttons: [{ label: "Discuss supply", href: "#" }],
  },
  {
    id: "people",
    title: "Local Teams & Technical Expertise",
    heading: "Local knowledge. Regional depth.",
    body: "Providing closer access to expertise, stronger local responsiveness and support aligned to customer and operating requirements.",
    lead: { value: "1,700+", labelBold: "People" },
    facts: [
      { value: "XX", label: "Technical & applications specialists" },
      { value: "XX", label: "Nationalities" },
    ],
    buttons: [{ label: "Find your local team", href: "#" }],
  },
  {
    id: "innovation",
    title: "Energy Transition & Applied Innovation",
    heading: "From testing to industrial deployment.",
    body: "Advancing practical decarbonization and applied technologies that strengthen technology readiness and long-term industrial competitiveness.",
    lead: { value: "500,000", unit: "MT", label: "Recovery of CO₂", labelBold: "emissions annually" },
    facts: [
      { value: "2014", label: "CO₂ recovery started", still: true },
      { value: "2024", label: "ATC established in KSA", still: true },
      { value: "5", label: "CO₂ recovery plants" },
      { value: "H₂ + CCU", label: "+ applied technologies", still: true },
    ],
    buttons: [
      { label: "Energy transition", href: "#" },
      { label: "The ATC", href: "#" },
    ],
  },
];

export const capabilityData = {
  titleOne: "Regional scale.",
  titleTwo: "Integrated capability.",
  description:
    "Across 10 countries and more than 70 years of operating experience, Gulf Cryo brings together production, multiple supply sources, storage and distribution, technical and applications expertise, CO₂ recovery, hydrogen and applied innovation.",
  network: {
    image: "/assets/images/home/region/region.jpg",
    imageAlt: "3D map of the Middle East and Turkey with Gulf Cryo facilities in ten countries",
    width: 1843,
    height: 1022,
    markets: regionMarkets,
    // conceptual links, not pipelines
    // bend: 0 straight, sign picks side
    links: [
      { from: "kw", to: "iq", bend: 0.42 },
      { from: "kw", to: "sa", bend: 0.42 },
      { from: "sa", to: "bh", bend: 0.12 },
      { from: "sa", to: "qa", bend: -0.2 },
      { from: "sa", to: "ae", bend: 0.2 },
      { from: "sa", to: "om", bend: 0.42 },
      { from: "sa", to: "jo", bend: -0.42 },
      { from: "sa", to: "iq", bend: -0.36 },
      { from: "ae", to: "om", bend: 0.42 },
      { from: "jo", to: "iq", bend: 0.42 },
      { from: "iq", to: "tr", bend: 0.42 },
      { from: "jo", to: "eg", bend: 0.42 },
    ],
    // shared expertise (people chapter only)
    chords: [
      { from: "tr", to: "ae", bend: -0.42 },
      { from: "iq", to: "qa", bend: -0.42 },
      { from: "jo", to: "kw", bend: 0.42 },
      { from: "eg", to: "om", bend: 0.42 },
      { from: "sa", to: "bh", bend: 0.42 },
    ],
    legend: [
      { kind: "asu", label: "Air separation unit" },
      { kind: "co2", label: "CO₂ recovery plant" },
      { kind: "atc", label: "Applications & Technology Center" },
      { kind: "site", label: "Filling & distribution site" },
      { kind: "upcoming", label: "Upcoming" },
      { kind: "plant", label: "Production Plant" },
    ] as const,
    layers: regionLayers,
  },
};

type Partner = {
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
  // shown on the active card
  stats: { value: string; label: string }[];
  footer?: string;
};

const partners: Partner[] = [
  {
    name: "Ma’aden",
    description: "Region’s largest merchant-market carbon project",
    image: "/assets/images/home/delivery/1.jpg",
    imageAlt: "Gulf Cryo and Ma’aden agreement signing",
    href: "#",
    stats: [
      { value: "300,000", label: "MT CO₂ per year" },
      { value: "20", label: "Year agreement" },
    ],
    footer: "Commissioning 2026 · KSA",
  },
  {
    name: "Emsteel",
    description: "Integrated carbon business model across steel operations",
    image: "/assets/images/home/delivery/22.jpg",
    imageAlt: "Emsteel stand at Make it in the Emirates",
    href: "#",
    stats: [
      { value: "2026", label: "MoU signed at Make it in the Emirates" },
      { value: "3.5M", label: "MT steel per year at Emsteel" },
    ],
    footer: "Signed May 2026 · Abu Dhabi",
  },
  // removed at client request (no RAK Ceramics on any page)
  // {
  //   name: "RAK CERAMICS",
  //   description: "UAE's first high-purity CCUS plant",
  //   image: "/assets/images/home/delivery/33.jpg",
  //   imageAlt: "Gulf Cryo and Fraunhofer UMSICHT agreement signing",
  //   href: "#",
  //   stats: [
  //     { value: "18,250", label: "MT CO₂ captured per year" },
  //     { value: "99.99%", label: "Pure, food-grade CO₂" },
  //   ],
  //   footer: "CCUS plant · Ras Al Khaimah",
  // },
  {
    name: "Equate",
    description: "Region’s first CCUS project",
    image: "/assets/images/home/delivery/4.jpg",
    imageAlt: "Gulf Cryo and Equate partners at the CCUS project event in Kuwait",
    href: "#",
    stats: [
      { value: "2014", label: "CCUS operations began at Equate" },
      { value: "1st", label: "CCUS project in the Middle East" },
    ],
    footer: "Energy · Kuwait",
  },
  {
    name: "Petro Rabigh",
    description: "CO₂ recovery unit at Petro Rabigh",
    image: "/assets/images/home/delivery/5.jpg",
    imageAlt: "Gulf Cryo CO₂ recovery unit at Petro Rabigh",
    href: "#",
    stats: [
      { value: "109,500", label: "MT CO₂ captured per year" },
      { value: "On-site", label: "Reuse, with excess to merchant market" },
    ],
    footer: "Refining · KSA",
  },
  {
    name: "CO2 Minx",
    description: "CO₂ mineralization in concrete",
    image: "/assets/images/home/delivery/6.jpg",
    imageAlt: "Concrete core sample showing CO₂ mineralization",
    href: "#",
    stats: [
      { value: "CO₂", label: "Mineralized into concrete" },
      { value: "New", label: "Utilization route for captured CO₂" },
    ],
    footer: "Construction materials · KSA",
  },
];

export const deliveryData = {
  titleOne: "Working in partnership.",
  titleTwo: "Delivering at scale.",
  partners: partners,
};

export const statsData = {
  stats: [
    { value: "1,295", label: "MT/day total CO₂", labelBold: "recovery" },
    { value: "500K+", label: "MT CO₂ annually", labelBold: "by 2026A" },
    { value: "1.2M", label: "MT CO₂ target", labelBold: "by 2030" },
    { value: "US$500M+", label: "Invested in", labelBold: "infrastructure" },
  ],
  button: {
    label: "Discuss a partnership with Gulf Cryo",
    href: "#",
  },
};

type Sector = {
  name: string;
  icon: string;
  image: string;
  tags: { label: string; href: string }[];
  gases: string;
};


// order matters: tabs fill column one, then two
const sectors: Sector[] = [
  {
    name: "Healthcare & Pharma",
    icon: "/assets/images/home/sectors/icons/healthcare_pharma.svg",
    image: "/assets/images/home/sectors/healthcare.jpg",
    tags: [
      { label: "Medical oxygen (ICU, surgical)", href: "#" },
      { label: "Gas pipeline systems", href: "#" },
      { label: "Nitrous oxide", href: "#" },
      { label: "Cryogenic storage", href: "#" },
      { label: "Emergency supply", href: "#" },
      { label: "Pharma cold chain", href: "#" },
    ],
    gases: "O₂ · N₂O · N₂ · CO₂",
  },
  {
    name: "Energy",
    icon: "/assets/images/home/sectors/icons/energy.svg",
    image: "/assets/images/home/sectors/energy.jpg",
    tags: [
      { label: "Inerting & blanketing", href: "#" },
      { label: "EOR nitrogen injection", href: "#" },
      { label: "Turbine purging", href: "#" },
      { label: "Off-grid H₂ power", href: "#" },
      { label: "Combustion support", href: "#" },
      { label: "Shutdown supply", href: "#" },
    ],
    gases: "O₂ · N₂ · CO₂ · H₂ · He",
  },
  {
    name: "Utilities",
    icon: "/assets/images/home/sectors/icons/utilities.svg",
    image: "/assets/images/home/sectors/utilities.jpg",
    tags: [
      { label: "Oxygenation", href: "#" },
      { label: "pH control", href: "#" },
      { label: "Wastewater treatment", href: "#" },
      { label: "CO₂ remineralization", href: "#" },
      { label: "Desalination", href: "#" },
      { label: "Sludge treatment", href: "#" },
    ],
    gases: "O₂ · CO₂ · N₂",
  },
  {
    name: "Mobility",
    icon: "/assets/images/home/sectors/icons/mobility.svg",
    image: "/assets/images/home/sectors/mobility.jpg",
    tags: [
      { label: "H₂ refueling stations", href: "#" },
      { label: "700-bar dispensing", href: "#" },
      { label: "Fuel-cell vehicle supply", href: "#" },
      { label: "Hydrogen-as-a-Service", href: "#" },
      { label: "Clean mobility infrastructure", href: "#" },
    ],
    gases: "H₂ · N₂",
  },
  {
    name: "Food & Beverage",
    icon: "/assets/images/home/sectors/icons/food_beverage.svg",
    image: "/assets/images/home/sectors/food-beverage.jpg",
    tags: [
      { label: "Cryogenic freezing", href: "#" },
      { label: "Carbonation", href: "#" },
      { label: "Modified atmosphere packaging", href: "#" },
      { label: "Food-grade CO₂", href: "#" },
      { label: "Dry ice", href: "#" },
      { label: "Temperature control", href: "#" },
    ],
    gases: "CO₂ · N₂ · O₂ · Dry ice",
  },
  {
    name: "Chemicals & Petrochemicals",
    icon: "/assets/images/home/sectors/icons/chemicals_petrochemicals.svg",
    image: "/assets/images/home/sectors/chemicals-petrochemicals.jpg",
    tags: [
      { label: "Process gases", href: "#" },
      { label: "Blanketing", href: "#" },
      { label: "Catalyst regeneration", href: "#" },
      { label: "Oxygen enrichment", href: "#" },
      { label: "Hydrogen feedstock", href: "#" },
      { label: "CCU-linked streams", href: "#" },
    ],
    gases: "N₂ · H₂ · O₂ · CO₂ · Ar",
  },
  {
    name: "Metallurgy",
    icon: "/assets/images/home/sectors/icons/metallurgy.svg",
    image: "/assets/images/home/sectors/metallurgy.jpg",
    tags: [
      { label: "Oxygen enrichment", href: "#" },
      { label: "Heat treatment", href: "#" },
      { label: "Furnace applications", href: "#" },
      { label: "Smelting & refining", href: "#" },
      { label: "Inerting", href: "#" },
    ],
    gases: "O₂ · Ar · N₂ · CO₂",
  },
  {
    name: "Metal Fabrication",
    icon: "/assets/images/home/sectors/icons/metal_fabrication.svg",
    image: "/assets/images/home/sectors/metal-fabrication.jpg",
    tags: [
      { label: "Welding & cutting", href: "#" },
      { label: "Shielding gases", href: "#" },
      { label: "Laser cutting", href: "#" },
      { label: "Plasma cutting", href: "#" },
      { label: "Brazing", href: "#" },
    ],
    gases: "O₂ · Ar · CO₂ · Acetylene",
  },
  {
    name: "Building Materials",
    icon: "/assets/images/home/sectors/icons/building_materials.svg",
    image: "/assets/images/home/sectors/building-materials.jpg",
    tags: [
      { label: "Concrete CO₂ curing", href: "#" },
      { label: "Concrete cooling", href: "#" },
      { label: "Glass production", href: "#" },
      { label: "Ceramics", href: "#" },
      { label: "Cement applications", href: "#" },
    ],
    gases: "O₂ · CO₂ · Ar · N₂",
  },
  {
    name: "Hospitality & Entertainment",
    icon: "/assets/images/home/sectors/icons/hospitality_entertainment.svg",
    image: "/assets/images/home/sectors/hospitality-entertainment.jpg",
    tags: [
      { label: "Draft & beverage systems", href: "#" },
      { label: "Catering CO₂", href: "#" },
      { label: "Balloon & entertainment helium", href: "#" },
      { label: "Fog & special effects", href: "#" },
    ],
    gases: "CO₂ · He · N₂",
  },
];

export const sectorsData = {
  titleOne: "Critical sectors.",
  titleTwo: "Measurable support.",
  buttons: [
    { label: "Find your industry", href: "#", variant: "outline" },
    { label: "Request a quote", href: "#", variant: "outline" },
  ] as const,
  sectors,
};

export const energyData = {
  titleOne: "Energy transition",
  titleTwo: "in action",
  description:
    "Gulf Cryo delivers carbon management and hydrogen solutions that help industries reduce emissions, recover valuable resources, and build more resilient, lower-carbon operations.",
  before: {
    image: "/assets/images/home/energy/bf.jpg",
    alt: "Industrial smoke stacks polluting the sky",
  },
  after: {
    image: "/assets/images/home/energy/af.jpg",
    alt: "Healthy green forest in morning light",
  },
  buttons: [
    { label: "Explore energy transition", href: "#" },
    { label: "Talk to our team", href: "#" },
  ],
};

export const atcData = {
  titleOne: "Applications &",
  titleTwo: "Technology Center",
  description:
    "Located at SPARK, Saudi Arabia, and spanning 90,000 m², the ATC integrates applied research and real-world industrial development. The region's first applied gas technology commercialization hub.",
  // Research is the real ATC canopy; the other steps use placeholder stock photos for now
  steps: [
    { label: "Research", image: "/assets/images/home/atc/research.jpg", alt: "Applications & Technology Center canopy at SPARK, Saudi Arabia" },
    { label: "Test", image: "/assets/images/home/atc/test.jpg", alt: "Testing at the Applications & Technology Center" },
    { label: "Validate", image: "/assets/images/home/atc/validate.jpg", alt: "Validation at the Applications & Technology Center" },
    { label: "Scale", image: "/assets/images/home/atc/scale.jpg", alt: "Scaling up at the Applications & Technology Center" },
    { label: "Deploy", image: "/assets/images/home/atc/deploy.jpg", alt: "Deployment from the Applications & Technology Center" },
  ],
  buttons: [
    { label: "Explore the ATC", href: "#" },
    { label: "Propose a pilot project", href: "#" },
  ],
};

export const ctaData = {
  titleOne: "Discuss your requirement",
  titleTwo: "with Gulf Cryo",
  description: "Supply, application engineering, energy transition, or technology development.",
  image: "/assets/images/home/cta/cta-bg.jpg",
  shape: "/assets/images/home/cta/bg-svg.svg",
  buttons: [
    { label: "Request a quote", href: "#" },
    { label: "Talk an engineer", href: "#" },
  ],
};

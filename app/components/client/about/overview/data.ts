export const legacyData = {
  titleOne: "The legacy in numbers",
  // "\n" breaks the line
  titleTwo: "Built on scale.\nDriven by purpose.",
  description:
    "Gulf Cryo is a pioneering force in the industrial and medical gas industry across the Middle East, with a legacy spanning over 70 years. Established in Kuwait as the region’s first gas trading business, the company has evolved into a leading manufacturer and distributor of a wide range of gases — from oxygen and nitrogen to specialty and sustainable gases like hydrogen and CO₂. Operating across 10 countries with a team of over 1,200 professionals, Gulf Cryo is committed to innovation, quality, and sustainability, playing a key role in advancing the region’s decarbonization efforts.",
  image: "/assets/images/about/overview/right-bg.jpg",
  imageAlt: "Gulf Cryo storage tanks and tanker at a production site",
  stats: [
    {
      value: "70+",
      title: "Years of Gas Excellence",
      text: "A legacy built since 1953, Gulf Cryo has been at the forefront of industrial and medical gas innovation in the region.",
    },
    {
      value: "10",
      title: "Countries in operation",
      text: "With operations spanning the Middle East and beyond, we deliver reliable gas solutions across diverse industries and markets.",
    },
  ],
};

const keyValuePath = "/assets/images/about/key-value";

export const keyValueData = {
  label: "Key value statistics",
  titleOne: "Where numbers reflect",
  titleTwo: "Purpose and progress.",
  description:
    "At Gulf Cryo, every number tells a story — of growth, innovation, and impact. These key figures represent not just our scale, but the values that drive us: operational excellence, regional leadership, and a steadfast commitment to sustainability. Here’s a snapshot of the milestones that define who we are and where we’re headed.",
  image: `${keyValuePath}/left-bg.jpg`,
  imageAlt: "Gulf Cryo engineers walking towards storage tanks",
  highlight: {
    value: "1st & largest",
    text: "Solutions provider of clean CO₂ for the merchant market.",
  },
  // still: shown as written, no count-up
  cards: [
    {
      value: "1100+",
      title: "People\nRegionally",
      text: "A diverse and skilled team driving innovation, safety, and excellence across all operations.",
      image: `${keyValuePath}/cards/1.jpg`,
      icon: `${keyValuePath}/cards/icons/1.svg`,
    },
    {
      value: "490+",
      title: "Rolling\nAssets",
      text: "A fleet of cryogenic tankers and service vehicles ensuring safe, reliable gas delivery.",
      image: `${keyValuePath}/cards/2.jpg`,
      icon: `${keyValuePath}/cards/icons/2.svg`,
    },
    {
      value: "400K+",
      title: "Tonnes\nCapacity",
      text: "Extensive liquid storage and supply capabilities across our regional and industrial network.",
      image: `${keyValuePath}/cards/3.jpg`,
      icon: `${keyValuePath}/cards/icons/3.svg`,
    },
    {
      value: "H2",
      still: true,
      title: "Production &\nSolution",
      text: "Advancing hydrogen generation and applications to support clean energy transitions.",
      image: `${keyValuePath}/cards/4.jpg`,
      icon: `${keyValuePath}/cards/icons/4.svg`,
    },
  ] as { value: string; still?: boolean; title: string; text: string; image: string; icon: string }[],
};

const purposePath = "/assets/images/about/purpose";

export const purposeData = {
  title: "Built on purpose",
  description:
    "Our mission, vision, and values shape every decision we make — from pioneering sustainable gas solutions to building lasting partnerships across the region.",
  tabs: [
    {
      number: "01",
      title: "Our mission",
      icon: `${purposePath}/icons/1.svg`,
      image: `${purposePath}/1.jpg`,
      imageAlt: "Gulf Cryo team reviewing plans together",
      text: "To grow as a sustainable industrial & medical gases leader — driven by trusted relationships, built on integrity, and focused on delivering value through innovation & excellence.",
    },
    {
      number: "02",
      title: "Our vision",
      icon: `${purposePath}/icons/2.svg`,
      // TODO: placeholder copy. Image: CC0 (rawpixel via Openverse)
      image: `${purposePath}/2.jpg`,
      imageAlt: "Wind turbines over a field at sunrise",
      text: "To lead the region’s transition to cleaner industry — making sustainable gases and low-carbon solutions the standard across every market we serve.",
    },
    {
      number: "03",
      title: "Our values",
      icon: `${purposePath}/icons/3.svg`,
      // TODO: placeholder copy. Image: CC0 (rawpixel via Openverse)
      image: `${purposePath}/3.jpg`,
      imageAlt: "Team members stacking their hands together",
      text: "Safety first, integrity always, and a commitment to excellence — working as one team with our customers and partners to deliver lasting value.",
    },
  ],
};

const journeyPath = "/assets/images/about/journey";

export const journeyData = {
  titleOne: "Our journey",
  titleTwo: "Fueling growth, built on vision.",
  quote: "“You can never cross the ocean unless you have the courage to lose sight of the shore.” — Christopher Columbus",
  slides: [
    {
      title: "A Legacy That Began in Kuwait",
      text: "Gulf Cryo began as the first gas manufacturer in Kuwait, supplying industrial gases like oxygen and nitrogen to support the petroleum sector. In the 1970s, the vision expanded to the UAE with the founding of Arabian Industrial Gases Company in Sharjah — laying the groundwork for a successful group with a regional footprint.",
      image: `${journeyPath}/1.jpg`,
    },
    {
      // TODO: the design repeats slide 1's copy here; replace with this chapter's title and text
      title: "A Legacy That Began in Kuwait",
      text: "Gulf Cryo began as the first gas manufacturer in Kuwait, supplying industrial gases like oxygen and nitrogen to support the petroleum sector. In the 1970s, the vision expanded to the UAE with the founding of Arabian Industrial Gases Company in Sharjah — laying the groundwork for a successful group with a regional footprint.",
      image: `${journeyPath}/2.jpg`,
    },
  ],
};

const sinceYearsPath = "/assets/images/about/since-years";

export const sinceYearsData = {
  titleOne: "The rise of Gulf Cryo",
  titleTwo: "Since 1953",
  shape: `${sinceYearsPath}/bg.svg`,
  milestones: [
    {
      year: "1953",
      title: "Salim Huniedi",
      text: "establishes Kuwait Oxygen & Acetylene Company for industrial gases.",
      image: `${sinceYearsPath}/1953.jpg`,
      imageAlt: "Industrial gas storage silos seen from below",
    },
    {
      year: "1977",
      // TODO: placeholder copy and image, replace with the 1977 milestone
      title: "Expansion to the UAE",
      text: "Milestone details to follow.",
      image: `${sinceYearsPath}/1953.jpg`,
      imageAlt: "Industrial gas storage silos seen from below",
    },
    {
      year: "1993",
      // TODO: placeholder copy and image, replace with the 1993 milestone
      title: "Regional growth",
      text: "Milestone details to follow.",
      image: `${sinceYearsPath}/1953.jpg`,
      imageAlt: "Industrial gas storage silos seen from below",
    },
  ],
};


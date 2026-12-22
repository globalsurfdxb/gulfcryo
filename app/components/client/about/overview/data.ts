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


import type { HeroData, IntroData, PresenceData, PlantsData, StatsData, NetworkData, QuoteData } from "./types";

export const heroData: HeroData = {
  titleOne: "Regional Operations",
  image: "/assets/images/regional-operations/banner.jpg",
  imageAlt: "Gulf Cryo air separation plant with storage tanks under a cloudy sky",
};

export const introData: IntroData = {
  titleOne: "Powering Industries",
  titleTwo: "Across the Region",
  description:
    "With a strong presence across the Middle East, Gulf Cryo delivers reliable, sustainable, and innovative gas solutions that drive industries forward. Backed by robust infrastructure and an extensive production and distribution network, we continue to set benchmarks in operational excellence.",
  button: { label: "About Us", href: "/about/overview" },
};

export const presenceData: PresenceData = {
  titleOne: "Our Regional",
  titleTwo: "Presence",
  description:
    "For over four decades, Gulf Cryo has built a footprint that spans the region, ensuring uninterrupted supply of industrial, medical, and specialty gases. Our integrated network of plants and distribution hubs enables us to serve diverse industries with efficiency, reliability, and scale.",
  map: "/assets/images/regional-operations/map.svg",
  stats: [
    { value: 3, label: "State-of-the-Art Plants" },
    { value: 10, suffix: "+", label: "Extensive Distribution Hubs" },
    { value: 10, suffix: "+", label: "Serving Industries in Multiple Countries" },
  ],
};

export const plantsData: PlantsData = {
  titleOne: "Our",
  titleTwo: "Plants",
  description: "Gulf Cryo operates some of the region’s most advanced gas plants, with more to come as we expand our footprint.",
  tabsLabel: "Gulf Cryo plants",
  defaultIndex: 1,
  items: [
    {
      title: "Petro Rabigh Plant",
      region: "Saudi Arabia",
      tabRegion: "Saudi Arabia",
      description: "A large-scale production site supplying industrial gases\nto the petrochemical sector on the Red Sea coast.",
      image: "/assets/images/regional-operations/plants/1.jpg",
    },
    {
      title: "Dubai Plant",
      region: "United Arab Emirates",
      tabRegion: "UAE",
      description: "A flagship carbon capture facility, integrating\nsustainability into core operations.",
      image: "/assets/images/regional-operations/plants/2.jpg",
    },
    {
      title: "Kuwait Plant",
      region: "Kuwait",
      tabRegion: "Kuwait",
      description: "Serving Kuwait’s oil, gas, and healthcare sectors\nwith dependable local production and supply.",
      image: "/assets/images/regional-operations/plants/3.jpg",
    },
    {
      title: "Upcoming Plant",
      region: "Location TBD",
      tabRegion: "Location TBD",
      description: "A new facility in development to extend our capacity\nand reach across the region.",
      image: "/assets/images/regional-operations/plants/4.jpg",
    },
  ],
};

export const statsData: StatsData = {
  stats: [
    { value: 1100, suffix: "+", label: "Experts Regionally" },
    { value: 20, suffix: "+", label: "Operating Sites" },
    { value: 400, suffix: "K+", label: "Liquid Capacity" },
    { value: 490, suffix: "+", label: "Rolling Assets" },
  ],
};

export const networkData: NetworkData = {
  titleOne: "Extensive Network &",
  titleTwo: "Robust Infrastructure",
  description: "Our operations are designed for resilience and efficiency, making us a trusted partner across industries that depend on consistency and reliability.",
  intro:
    "Gulf Cryo’s success is anchored in a strong foundation of infrastructure. With strategically located production facilities and distribution centers, we ensure uninterrupted supply to our customers, from large-scale industrial clients to critical healthcare providers.",
  images: [
    { src: "/assets/images/regional-operations/network/1.jpg", alt: "Insulated process piping and vessels inside a Gulf Cryo plant" },
    { src: "/assets/images/regional-operations/network/2.jpg", alt: "Pipeline running through an industrial facility under a clear sky" },
    { src: "/assets/images/regional-operations/network/3.jpg", alt: "Gulf Cryo cylinder filling station with gas cylinders lined up" },
    { src: "/assets/images/regional-operations/network/4.jpg", alt: "Workers loading gas cylinders onto a Gulf Cryo delivery truck" },
    { src: "/assets/images/regional-operations/network/5.jpg", alt: "Gas cylinder valves and regulators with Gulf Cryo labels" },
  ],
};

export const quoteData: QuoteData = {
  quote:
    "As Gulf Cryo expands, we remain committed to delivering innovative gas solutions, investing in sustainable growth, and empowering industries for a cleaner tomorrow.",
};

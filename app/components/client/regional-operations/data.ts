import type { HeroData, IntroData, PresenceData } from "./types";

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

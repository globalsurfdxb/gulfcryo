import type { HeroData, CareData, CommitmentData } from "./types";

export const heroData: HeroData = {
  titleOne: "SHEQ – Safety, Health, Environment & Quality",
  image: "/assets/images/hse/banner.jpg",
  imageAlt: "Engineers in hard hats reviewing a laptop on a manufacturing floor",
};

export const careData: CareData = {
  titleOne: "Responsible",
  titleTwo: "Care",
  description:
    "Gulf Cryo L.L.C. is committed to a safe and healthy environment for all in our operations. We uphold the highest standards of health and safety across the gas industry.",
  items: [
    {
      title: "Sustainability",
      description: "Driving resource efficiency and reducing environmental impact for a safer, better future.",
      icon: "/assets/images/hse/care/icons/1.svg",
    },
    {
      title: "Community Responsibility",
      description: "Fostering community ties, supporting capacity, and creating impact through responsible actions.",
      icon: "/assets/images/hse/care/icons/2.svg",
    },
    {
      title: "Transparency",
      description: "Building trust through openness, clear communication, and accountable actions.",
      icon: "/assets/images/hse/care/icons/3.svg",
    },
    {
      title: "Continuous Improvement",
      description: "Advancing efficiency, enhancing capacity, and driving progress through innovation.",
      icon: "/assets/images/hse/care/icons/4.svg",
    },
  ],
};

export const commitmentData: CommitmentData = {
  quote: "We are one of the first in the region to commit to Responsible Care, ensuring our operations exceed international benchmarks.",
};
